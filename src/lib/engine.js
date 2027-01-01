import { KANJI_DATA, JLPT_LEVELS } from '../data/kanjiData.js';

export const SET_SIZE = 5;
export const SETS_PER_BLOCK = 3; // 15 kanji
export const BLOCKS_PER_CYCLE = 4; // 60 kanji
export const PASS_SCORE = 1.0; // 100% pass rule
export const SRS_INTERVALS_DAYS = [1, 3, 7, 14, 30];

export function createInitialProgress() {
  return {
    unlockedSetIndex: 0, // Strictly starts at N5 Set 1 (index 0)
    passedSets: [],      // array of set indices
    passedBlocks: [],    // array of block indices
    passedCycles: [],    // array of cycle indices
    pendingGate: null,   // null | { type: 'block' | 'cycle', index: number }
    learnedIds: [],      // array of kanjiId viewed/studied in Learn Mode
    srs: {},             // { [kanjiId]: { level: number, nextDue: number, streak: number } }
    weakList: [],        // array of kanjiId
    stats: {
      totalReviews: 0,
      correctReviews: 0,
      streakDays: 1,
      lastStudyDate: new Date().toISOString().slice(0, 10),
    },
  };
}

export function getSets() {
  const sets = [];
  for (let i = 0; i < KANJI_DATA.length; i += SET_SIZE) {
    const cards = KANJI_DATA.slice(i, i + SET_SIZE);
    const setIndex = Math.floor(i / SET_SIZE);
    const blockIndex = Math.floor(setIndex / SETS_PER_BLOCK);
    const cycleIndex = Math.floor(blockIndex / BLOCKS_PER_CYCLE);
    sets.push({
      setIndex,
      blockIndex,
      cycleIndex,
      level: cards[0].level,
      cards,
      label: `${cards[0].level} Set ${setIndex + 1}`,
    });
  }
  return sets;
}

export function markKanjiLearned(progress, kanjiId) {
  const existing = progress.learnedIds || [];
  if (existing.includes(kanjiId)) return progress;
  return {
    ...progress,
    learnedIds: [...existing, kanjiId],
  };
}

export function getGateStatus(progress) {
  return {
    unlockedSetIndex: progress.unlockedSetIndex,
    pendingGate: progress.pendingGate,
  };
}

export function completeGateTest(progress, gateType, gateIndex, score, now = Date.now()) {
  if (score < PASS_SCORE) {
    return progress;
  }

  const next = {
    ...progress,
    passedSets: [...progress.passedSets],
    passedBlocks: [...progress.passedBlocks],
    passedCycles: [...progress.passedCycles],
    srs: { ...progress.srs },
  };

  if (gateType === 'set') {
    if (!next.passedSets.includes(gateIndex)) {
      next.passedSets.push(gateIndex);
    }
    const sets = getSets();
    const setObj = sets[gateIndex];
    if (setObj) {
      // Initialize SRS for newly mastered kanji
      for (const card of setObj.cards) {
        if (!next.srs[card.id]) {
          next.srs[card.id] = {
            level: 0,
            nextDue: now + SRS_INTERVALS_DAYS[0] * 86400000,
            streak: 0,
          };
        }
      }
    }

    const isThirdSetOfBlock = (gateIndex + 1) % SETS_PER_BLOCK === 0;
    const blockIndex = Math.floor(gateIndex / SETS_PER_BLOCK);
    if (isThirdSetOfBlock && !next.passedBlocks.includes(blockIndex)) {
      next.pendingGate = { type: 'block', index: blockIndex };
    } else {
      next.unlockedSetIndex = Math.max(next.unlockedSetIndex, gateIndex + 1);
      next.pendingGate = null;
    }
  } else if (gateType === 'block') {
    if (!next.passedBlocks.includes(gateIndex)) {
      next.passedBlocks.push(gateIndex);
    }
    const isFourthBlockOfCycle = (gateIndex + 1) % BLOCKS_PER_CYCLE === 0;
    const cycleIndex = Math.floor(gateIndex / BLOCKS_PER_CYCLE);
    if (isFourthBlockOfCycle && !next.passedCycles.includes(cycleIndex)) {
      next.pendingGate = { type: 'cycle', index: cycleIndex };
    } else {
      const nextSet = (gateIndex + 1) * SETS_PER_BLOCK;
      next.unlockedSetIndex = Math.max(next.unlockedSetIndex, nextSet);
      next.pendingGate = null;
    }
  } else if (gateType === 'cycle') {
    if (!next.passedCycles.includes(gateIndex)) {
      next.passedCycles.push(gateIndex);
    }
    const nextSet = (gateIndex + 1) * SETS_PER_BLOCK * BLOCKS_PER_CYCLE;
    next.unlockedSetIndex = Math.max(next.unlockedSetIndex, nextSet);
    next.pendingGate = null;
  }

  return next;
}

export function getDueReviews(progress, now = Date.now()) {
  const dueIds = Object.entries(progress.srs)
    .filter(([, data]) => data.nextDue <= now)
    .map(([id]) => id);
  return KANJI_DATA.filter((c) => dueIds.includes(c.id));
}

export function recordReviewResult(progress, kanjiId, isCorrect, now = Date.now()) {
  const next = {
    ...progress,
    srs: { ...progress.srs },
    weakList: [...progress.weakList],
    stats: {
      ...progress.stats,
      totalReviews: progress.stats.totalReviews + 1,
      correctReviews: progress.stats.correctReviews + (isCorrect ? 1 : 0),
    },
  };

  const current = next.srs[kanjiId] || { level: 0, nextDue: now, streak: 0 };

  if (isCorrect) {
    const newLevel = Math.min(current.level + 1, SRS_INTERVALS_DAYS.length - 1);
    const newStreak = current.streak + 1;
    next.srs[kanjiId] = {
      level: newLevel,
      nextDue: now + SRS_INTERVALS_DAYS[newLevel] * 86400000,
      streak: newStreak,
    };
    // Clear from weakList after 2 consecutive correct answers
    if (newStreak >= 2) {
      next.weakList = next.weakList.filter((id) => id !== kanjiId);
    }
  } else {
    next.srs[kanjiId] = {
      level: 0,
      nextDue: now + SRS_INTERVALS_DAYS[0] * 86400000,
      streak: 0,
    };
    if (!next.weakList.includes(kanjiId)) {
      next.weakList.push(kanjiId);
    }
  }

  return next;
}

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateQuestions(cards, questionsPerCard = 2) {
  const allQuestions = [];
  const modes = ['meaning-to-kanji', 'word-to-reading', 'sentence-blank'];

  cards.forEach((card, cardIdx) => {
    for (let qNum = 0; qNum < questionsPerCard; qNum++) {
      const mode = card.words?.length
        ? modes[(cardIdx + qNum) % modes.length]
        : 'meaning-to-kanji';

      const lookAlikeCards = KANJI_DATA.filter(
        (c) => card.lookAlikes?.includes(c.kanji) && c.id !== card.id
      );
      const otherCards = shuffle(
        KANJI_DATA.filter((c) => c.id !== card.id && !lookAlikeCards.includes(c))
      );
      const distractors = [...lookAlikeCards, ...otherCards].slice(0, 3);

      if (mode === 'word-to-reading' && card.words[0]) {
        const targetWord = card.words[qNum % card.words.length] || card.words[0];
        const options = shuffle([
          targetWord.reading,
          ...distractors.map((d) => d.words?.[0]?.reading || d.kunyomi.split('/')[0].trim()),
        ]);
        allQuestions.push({
          id: `${card.id}-${qNum}`,
          kanjiId: card.id,
          card,
          mode,
          prompt: targetWord.word,
          subPrompt: `Reading for "${targetWord.meaning}"`,
          answer: targetWord.reading,
          options: Array.from(new Set(options)).slice(0, 4),
        });
      } else if (mode === 'sentence-blank' && card.words[0]?.sentence) {
        const targetWord = card.words[qNum % card.words.length] || card.words[0];
        const blanked = targetWord.sentence.replace(targetWord.word, '＿＿');
        const options = shuffle([
          targetWord.word,
          ...distractors.map((d) => d.words?.[0]?.word || d.kanji),
        ]);
        allQuestions.push({
          id: `${card.id}-${qNum}`,
          kanjiId: card.id,
          card,
          mode,
          prompt: blanked,
          subPrompt: `Word match: "${targetWord.meaning}"`,
          answer: targetWord.word,
          options: Array.from(new Set(options)).slice(0, 4),
        });
      } else {
        const options = shuffle([card.kanji, ...distractors.map((d) => d.kanji)]);
        allQuestions.push({
          id: `${card.id}-${qNum}`,
          kanjiId: card.id,
          card,
          mode: 'meaning-to-kanji',
          prompt: card.meaning,
          subPrompt: 'Select the matching kanji',
          answer: card.kanji,
          options: Array.from(new Set(options)).slice(0, 4),
        });
      }
    }
  });

  return shuffle(allQuestions);
}

export function getLevelProgress(progress) {
  const sets = getSets();
  return JLPT_LEVELS.map((level) => {
    const levelSets = sets.filter((s) => s.level === level);
    const passed = levelSets.filter((s) => progress.passedSets.includes(s.setIndex)).length;
    return {
      level,
      totalSets: levelSets.length,
      passedSets: passed,
      percent: levelSets.length ? Math.round((passed / levelSets.length) * 100) : 0,
    };
  });
}
