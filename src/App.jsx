import { useState, useEffect, useMemo } from 'react';
import {
  Flame,
  BookOpen,
  RotateCcw,
  AlertTriangle,
  Settings,
  Lock,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Download,
  Upload,
  Trash2,
  Layers,
} from 'lucide-react';
import { KANJI_DATA, JLPT_LEVELS } from './data/kanjiData.js';
import {
  createInitialProgress,
  getSets,
  completeGateTest,
  getDueReviews,
  recordReviewResult,
  markKanjiLearned,
  generateQuestions,
  getLevelProgress,
  SETS_PER_BLOCK,
} from './lib/engine.js';

const STORAGE_KEY = 'kanjiblaze_n5_n2_progress_v1';

export default function App() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : createInitialProgress();
    } catch {
      return createInitialProgress();
    }
  });

  const [tab, setTab] = useState('learn'); // 'learn' | 'rv' | 'weak' | 'settings'
  const [selectedLevel, setSelectedLevel] = useState('N5');
  const [activeSet, setActiveSet] = useState(null); // set object for Learn Mode
  const [learnCardIdx, setLearnCardIdx] = useState(0);

  // Quiz state: { type: 'set'|'block'|'cycle'|'rv'|'weak', index?: number, questions: [], currentIdx: 0, missedIds: [], selected: null, finished: false }
  const [quiz, setQuiz] = useState(null);
  // Flashcard state: { cards: [], currentIdx: 0, flipped: false }
  const [flashcards, setFlashcards] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const sets = useMemo(() => getSets(), []);
  const levelStats = useMemo(() => getLevelProgress(progress), [progress]);
  const dueReviews = useMemo(() => getDueReviews(progress), [progress]);
  const learnedCards = useMemo(() => {
    const ids = new Set([...(progress.learnedIds || []), ...Object.keys(progress.srs)]);
    return KANJI_DATA.filter((c) => ids.has(c.id));
  }, [progress.learnedIds, progress.srs]);

  useEffect(() => {
    if (activeSet && activeSet.cards[learnCardIdx]) {
      setProgress((prev) => markKanjiLearned(prev, activeSet.cards[learnCardIdx].id));
    }
  }, [activeSet, learnCardIdx]);
  const weakCards = useMemo(
    () => KANJI_DATA.filter((c) => progress.weakList.includes(c.id)),
    [progress.weakList]
  );

  const startQuiz = (type, cards, index = 0) => {
    const questions = generateQuestions(cards);
    setQuiz({
      type,
      index,
      cards,
      questions,
      currentIdx: 0,
      missedIds: [],
      selected: null,
      finished: false,
    });
  };

  const handleAnswer = (option) => {
    if (!quiz || quiz.selected !== null) return;
    const q = quiz.questions[quiz.currentIdx];
    const isCorrect = option === q.answer;
    const nextMissed = isCorrect ? quiz.missedIds : [...new Set([...quiz.missedIds, q.kanjiId])];

    if (quiz.type === 'rv' || quiz.type === 'weak') {
      setProgress((prev) => recordReviewResult(prev, q.kanjiId, isCorrect));
    }

    setQuiz((prev) => ({
      ...prev,
      selected: option,
      missedIds: nextMissed,
    }));

    setTimeout(() => {
      setQuiz((prev) => {
        if (!prev) return null;
        const nextIdx = prev.currentIdx + 1;
        if (nextIdx >= prev.questions.length) {
          const score = (prev.questions.length - prev.missedIds.length) / prev.questions.length;
          if (prev.type === 'set' || prev.type === 'block' || prev.type === 'cycle') {
            setProgress((p) => completeGateTest(p, prev.type, prev.index, score));
          }
          return { ...prev, finished: true };
        }
        return { ...prev, currentIdx: nextIdx, selected: null };
      });
    }, 550);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kanjiblaze-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (typeof parsed.unlockedSetIndex === 'number') {
          setProgress(parsed);
          alert('Progress imported!');
        }
      } catch {
        alert('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  // ================= FLASHCARD VIEW =================
  if (flashcards) {
    const card = flashcards.cards[flashcards.currentIdx];
    const pct = ((flashcards.currentIdx + 1) / flashcards.cards.length) * 100;

    const handleFlashcardRate = (isCorrect) => {
      setProgress((prev) => recordReviewResult(prev, card.id, isCorrect));
      if (flashcards.currentIdx + 1 >= flashcards.cards.length) {
        setFlashcards(null);
      } else {
        setFlashcards((prev) => ({
          ...prev,
          currentIdx: prev.currentIdx + 1,
          flipped: false,
        }));
      }
    };

    return (
      <div className="main-content" style={{ display: 'flex', flexDirection: 'column', paddingBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <button
            onClick={() => setFlashcards(null)}
            style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '0.9rem' }}
          >
            ✕ Exit Flashcards
          </button>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>
            {flashcards.currentIdx + 1} / {flashcards.cards.length}
          </span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        <div
          className="card"
          onClick={() => setFlashcards((prev) => ({ ...prev, flipped: !prev.flipped }))}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            textAlign: 'center',
            minHeight: 280,
          }}
        >
          {!flashcards.flipped ? (
            <>
              <div className="kanji-hero">{card.kanji}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: 12 }}>
                {card.words.map((w) => w.word).join('  ・  ')}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent)', marginTop: 8 }}>
                Tap card to flip
              </div>
            </>
          ) : (
            <div style={{ width: '100%' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: 4 }}>{card.kanji}</div>
              <h2 style={{ margin: '0 0 6px' }}>{card.meaning}</h2>
              <div style={{ color: 'var(--accent)', fontSize: '0.9rem', marginBottom: 12 }}>
                {card.kunyomi} / {card.onyomi}
              </div>
              <div style={{ background: 'var(--surface-2)', padding: 10, borderRadius: 10, fontSize: '0.85rem', marginBottom: 12, textAlign: 'left' }}>
                {card.story}
              </div>
              {card.words.map((w, i) => (
                <div key={i} className="word-row" style={{ fontSize: '0.9rem' }}>
                  <span><strong>{w.word}</strong> ({w.reading})</span>
                  <span style={{ color: 'var(--muted)' }}>{w.meaning}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {flashcards.flipped ? (
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => handleFlashcardRate(false)}>
              Again (Weak)
            </button>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => handleFlashcardRate(true)}>
              Got It
            </button>
          </div>
        ) : (
          <button
            className="btn btn-secondary"
            style={{ marginTop: 12 }}
            onClick={() => setFlashcards((prev) => ({ ...prev, flipped: true }))}
          >
            Show Answer
          </button>
        )}
      </div>
    );
  }

  // ================= QUIZ VIEW =================
  if (quiz) {
    if (quiz.finished) {
      const total = quiz.questions.length;
      const correct = total - quiz.missedIds.length;
      const passed = quiz.missedIds.length === 0;
      const missedCards = KANJI_DATA.filter((c) => quiz.missedIds.includes(c.id));

      return (
        <div className="main-content" style={{ display: 'flex', flexDirection: 'column', paddingBottom: 24 }}>
          <div className="card" style={{ textAlign: 'center', marginTop: 16 }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{passed ? '🎉' : '💪'}</div>
            <h2 style={{ margin: '0 0 6px' }}>{passed ? '100% Passed!' : 'Almost There'}</h2>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              Score: {correct} / {total}
            </p>
          </div>

          {!passed && missedCards.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: '0.95rem', color: 'var(--muted)', marginBottom: 8 }}>
                Review Missed Kanji:
              </h3>
              {missedCards.map((c) => (
                <div key={c.id} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', minWidth: 48, textAlign: 'center' }}>
                    {c.kanji}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{c.meaning}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                      {c.kunyomi} / {c.onyomi}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {!passed && (
              <button
                className="btn btn-primary"
                onClick={() => startQuiz(quiz.type, quiz.cards, quiz.index)}
              >
                <RotateCcw size={18} /> Retake Full Test
              </button>
            )}
            <button
              className="btn btn-secondary"
              onClick={() => {
                setQuiz(null);
                setActiveSet(null);
              }}
            >
              Back to Map
            </button>
          </div>
        </div>
      );
    }

    const q = quiz.questions[quiz.currentIdx];
    const pct = ((quiz.currentIdx + 1) / quiz.questions.length) * 100;

    return (
      <div className="main-content" style={{ display: 'flex', flexDirection: 'column', paddingBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <button
            onClick={() => setQuiz(null)}
            style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '0.9rem' }}
          >
            ✕ Exit
          </button>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>
            {quiz.currentIdx + 1} / {quiz.questions.length}
          </span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '28px 16px', marginTop: 12 }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 700, marginBottom: 8 }}>
            {q.subPrompt}
          </div>
          <div
            style={{
              fontFamily: q.mode === 'meaning-to-kanji' ? 'var(--font-sans)' : 'var(--font-serif)',
              fontSize: q.mode === 'sentence-blank' ? '1.45rem' : '2.2rem',
              fontWeight: 700,
              lineHeight: 1.4,
            }}
          >
            {q.prompt}
          </div>
        </div>

        <div className="quiz-options">
          {q.options.map((opt) => {
            let cls = 'option-btn';
            if (quiz.selected !== null) {
              if (opt === q.answer) cls += ' correct';
              else if (opt === quiz.selected) cls += ' wrong';
            }
            return (
              <button key={opt} className={cls} onClick={() => handleAnswer(opt)}>
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ================= LEARN SET VIEW =================
  if (activeSet) {
    const card = activeSet.cards[learnCardIdx];
    const isLast = learnCardIdx === activeSet.cards.length - 1;

    return (
      <div className="main-content" style={{ display: 'flex', flexDirection: 'column', paddingBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <button
            onClick={() => setActiveSet(null)}
            style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
          >
            <ChevronLeft size={18} /> {activeSet.label}
          </button>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
            {learnCardIdx + 1} / {activeSet.cards.length}
          </span>
        </div>

        <div className="card">
          <div className="kanji-hero">{card.kanji}</div>
          <h2 style={{ textAlign: 'center', margin: '0 0 6px', fontSize: '1.35rem' }}>{card.meaning}</h2>
          <div style={{ textAlign: 'center', color: 'var(--accent)', fontSize: '0.9rem', marginBottom: 14 }}>
            Kun: {card.kunyomi} &nbsp;|&nbsp; On: {card.onyomi}
          </div>

          <div style={{ background: 'var(--surface-2)', padding: 12, borderRadius: 12, fontSize: '0.9rem', marginBottom: 14 }}>
            <strong style={{ color: 'var(--muted)' }}>Story: </strong>
            {card.story}
          </div>

          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 700, marginBottom: 6 }}>
              COMMON WORDS
            </div>
            {card.words.map((w, i) => (
              <div key={i} className="word-row">
                <div>
                  <span style={{ fontWeight: 700, fontSize: '1.05rem', marginRight: 8 }}>{w.word}</span>
                  <span style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>{w.reading}</span>
                </div>
                <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{w.meaning}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', gap: 10 }}>
          {learnCardIdx > 0 && (
            <button
              className="btn btn-secondary"
              style={{ flex: 1 }}
              onClick={() => setLearnCardIdx((i) => i - 1)}
            >
              Prev
            </button>
          )}
          {!isLast ? (
            <button
              className="btn btn-primary"
              style={{ flex: 2 }}
              onClick={() => setLearnCardIdx((i) => i + 1)}
            >
              Next Kanji <ChevronRight size={18} />
            </button>
          ) : (
            <button
              className="btn btn-primary"
              style={{ flex: 2 }}
              onClick={() => startQuiz('set', activeSet.cards, activeSet.setIndex)}
            >
              Take Set Test (10)
            </button>
          )}
        </div>
      </div>
    );
  }

  // ================= MAIN TABS =================
  const filteredSets = sets.filter((s) => s.level === selectedLevel);

  return (
    <>
      <header className="app-header">
        <div className="brand">
          <Flame size={20} color="#f97316" />
          <span>KanjiBlaze</span>
          <span className="brand-badge">N5 → N2</span>
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>
          {learnedCards.length} / {KANJI_DATA.length} Kanji
        </div>
      </header>

      <main className="main-content">
        {tab === 'learn' && (
          <>
            {progress.pendingGate && (
              <div className="gate-banner">
                <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>
                  🔥 {progress.pendingGate.type === 'block' ? 'Block Test (15 Kanji)' : 'Cycle Test (60 Kanji)'} Unlocked!
                </div>
                <p style={{ margin: '0 0 12px', fontSize: '0.88rem', color: 'var(--muted)' }}>
                  Pass with 100% to unlock the next sets.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    const g = progress.pendingGate;
                    const gateCards =
                      g.type === 'block'
                        ? sets
                            .filter((s) => s.blockIndex === g.index)
                            .flatMap((s) => s.cards)
                        : sets
                            .filter((s) => s.cycleIndex === g.index)
                            .flatMap((s) => s.cards);
                    startQuiz(g.type, gateCards, g.index);
                  }}
                >
                  Start {progress.pendingGate.type === 'block' ? 'Block' : 'Cycle'} Test
                </button>
              </div>
            )}

            <div className="level-pills">
              {levelStats.map((st) => (
                <button
                  key={st.level}
                  className={`level-pill ${selectedLevel === st.level ? 'active' : ''}`}
                  onClick={() => setSelectedLevel(st.level)}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{st.level}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{st.percent}%</div>
                </button>
              ))}
            </div>

            <div className="set-grid">
              {filteredSets.map((s) => {
                const isPassed = progress.passedSets.includes(s.setIndex);
                const isUnlocked = s.setIndex <= progress.unlockedSetIndex && !progress.pendingGate;
                const isCurrent = s.setIndex === progress.unlockedSetIndex && !progress.pendingGate;

                let cls = 'set-tile';
                if (isPassed) cls += ' passed';
                else if (isCurrent) cls += ' current';
                else if (!isUnlocked) cls += ' locked';

                return (
                  <button
                    key={s.setIndex}
                    className={cls}
                    disabled={!isUnlocked && !isPassed}
                    onClick={() => {
                      setActiveSet(s);
                      setLearnCardIdx(0);
                    }}
                  >
                    {isPassed ? (
                      <CheckCircle2 size={18} color="#22c55e" />
                    ) : isUnlocked ? (
                      <BookOpen size={18} color="#f97316" />
                    ) : (
                      <Lock size={18} />
                    )}
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Set {s.setIndex + 1}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
                      {isUnlocked || isPassed ? s.cards.map((c) => c.kanji).join('') : 'Locked'}
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {tab === 'rv' && (
          <div className="card" style={{ textAlign: 'center', padding: '28px 16px' }}>
            <RotateCcw size={36} color="#f97316" style={{ marginBottom: 10 }} />
            <h2 style={{ margin: '0 0 6px' }}>Daily Review (RV)</h2>
            <p style={{ color: 'var(--muted)', margin: '0 0 20px' }}>
              {dueReviews.length > 0
                ? `${dueReviews.length} kanji due for spaced repetition.`
                : 'No reviews due right now!'}
            </p>
            {dueReviews.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button className="btn btn-primary" onClick={() => startQuiz('rv', dueReviews.slice(0, 20))}>
                  Start RV Quiz ({Math.min(dueReviews.length, 20)} Kanji)
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setFlashcards({ cards: dueReviews.slice(0, 20), currentIdx: 0, flipped: false })}
                >
                  Flashcard Review ({Math.min(dueReviews.length, 20)})
                </button>
              </div>
            ) : (
              Object.keys(progress.srs).length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      const learned = KANJI_DATA.filter((c) => progress.srs[c.id]);
                      startQuiz('rv', learned.slice(0, 10));
                    }}
                  >
                    Quick Quiz (10 Learned)
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      const learned = KANJI_DATA.filter((c) => progress.srs[c.id]);
                      setFlashcards({ cards: learned, currentIdx: 0, flipped: false });
                    }}
                  >
                    Flashcards ({Object.keys(progress.srs).length} Learned)
                  </button>
                </div>
              )
            )}
          </div>
        )}

        {tab === 'cards' && (
          <>
            <div className="card" style={{ textAlign: 'center', padding: '24px 16px' }}>
              <Layers size={36} color="#f97316" style={{ marginBottom: 10 }} />
              <h2 style={{ margin: '0 0 6px' }}>Flashcards</h2>
              <p style={{ color: 'var(--muted)', margin: '0 0 18px' }}>
                {learnedCards.length > 0
                  ? `Revise your ${learnedCards.length} learned kanji anytime.`
                  : 'Open N5 Set 1 to start learning your first kanji!'}
              </p>
              {learnedCards.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => setFlashcards({ cards: learnedCards, currentIdx: 0, flipped: false })}
                  >
                    Start Flashcards ({learnedCards.length})
                  </button>
                  {weakCards.length > 0 && (
                    <button
                      className="btn btn-secondary"
                      onClick={() => setFlashcards({ cards: weakCards, currentIdx: 0, flipped: false })}
                    >
                      Weak Kanji Flashcards ({weakCards.length})
                    </button>
                  )}
                </div>
              )}
            </div>

            {learnedCards.length > 0 && (
              <div className="set-grid">
                {learnedCards.map((c) => (
                  <button
                    key={c.id}
                    className="set-tile"
                    onClick={() => setFlashcards({ cards: [c], currentIdx: 0, flipped: false })}
                  >
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem' }}>{c.kanji}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{c.meaning}</div>
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'weak' && (
          <>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 4px' }}>Weak Kanji ({weakCards.length})</h3>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                  Get 2 correct in a row to clear
                </div>
              </div>
              {weakCards.length > 0 && (
                <button
                  className="btn btn-primary"
                  style={{ width: 'auto', padding: '10px 14px', fontSize: '0.9rem' }}
                  onClick={() => startQuiz('weak', weakCards)}
                >
                  Drill All
                </button>
              )}
            </div>

            {weakCards.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', color: 'var(--muted)', padding: 28 }}>
                No weak kanji right now. Keep it up!
              </div>
            ) : (
              weakCards.map((c) => (
                <div key={c.id} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', minWidth: 44, textAlign: 'center' }}>
                    {c.kanji}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{c.meaning}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                      {c.kunyomi} / {c.onyomi}
                    </div>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {tab === 'settings' && (
          <>
            <div className="card">
              <h3 style={{ margin: '0 0 12px' }}>Stats</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ background: 'var(--surface-2)', padding: 12, borderRadius: 12 }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Total Reviews</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700 }}>{progress.stats.totalReviews}</div>
                </div>
                <div style={{ background: 'var(--surface-2)', padding: 12, borderRadius: 12 }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Accuracy</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                    {progress.stats.totalReviews
                      ? Math.round((progress.stats.correctReviews / progress.stats.totalReviews) * 100)
                      : 0}
                    %
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h3 style={{ margin: '0 0 4px' }}>Backup & Sync</h3>
              <button className="btn btn-secondary" onClick={handleExport}>
                <Download size={18} /> Export Progress (JSON)
              </button>
              <label className="btn btn-secondary" style={{ cursor: 'pointer' }}>
                <Upload size={18} /> Import Progress (JSON)
                <input type="file" accept="application/json" onChange={handleImport} style={{ display: 'none' }} />
              </label>
            </div>

            <button
              className="btn btn-danger"
              onClick={() => {
                if (confirm('Reset all progress back to N5 Set 1?')) {
                  setProgress(createInitialProgress());
                }
              }}
            >
              <Trash2 size={18} /> Reset Progress
            </button>
          </>
        )}
      </main>

      <nav className="bottom-nav">
        <button className={`nav-btn ${tab === 'learn' ? 'active' : ''}`} onClick={() => setTab('learn')}>
          <BookOpen size={20} />
          <span>Learn</span>
        </button>
        <button className={`nav-btn ${tab === 'rv' ? 'active' : ''}`} onClick={() => setTab('rv')}>
          <RotateCcw size={20} />
          <span>RV</span>
          {dueReviews.length > 0 && <span className="nav-badge">{dueReviews.length}</span>}
        </button>
        <button className={`nav-btn ${tab === 'cards' ? 'active' : ''}`} onClick={() => setTab('cards')}>
          <Layers size={20} />
          <span>Cards</span>
        </button>
        <button className={`nav-btn ${tab === 'weak' ? 'active' : ''}`} onClick={() => setTab('weak')}>
          <AlertTriangle size={20} />
          <span>Weak</span>
          {weakCards.length > 0 && <span className="nav-badge">{weakCards.length}</span>}
        </button>
        <button className={`nav-btn ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </nav>
    </>
  );
}
