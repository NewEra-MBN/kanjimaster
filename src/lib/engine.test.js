import { describe, it, expect } from 'vitest';
import {
  createInitialProgress,
  completeGateTest,
  recordReviewResult,
  getDueReviews,
  generateQuestions,
  getSets,
} from './engine.js';

describe('Kanji N5-N2 Gate & SRS Engine', () => {
  it('starts strictly at N5 Set 1 (index 0)', () => {
    const p = createInitialProgress();
    expect(p.unlockedSetIndex).toBe(0);
    expect(p.pendingGate).toBeNull();
  });

  it('requires 100% pass score to unlock next set', () => {
    const p = createInitialProgress();
    const failed = completeGateTest(p, 'set', 0, 0.8);
    expect(failed.unlockedSetIndex).toBe(0);

    const passed = completeGateTest(p, 'set', 0, 1.0);
    expect(passed.unlockedSetIndex).toBe(1);
    expect(passed.passedSets).toContain(0);
  });

  it('triggers Block Test after 3rd set of a block', () => {
    let p = createInitialProgress();
    p = completeGateTest(p, 'set', 0, 1.0);
    p = completeGateTest(p, 'set', 1, 1.0);
    p = completeGateTest(p, 'set', 2, 1.0);
    expect(p.pendingGate).toEqual({ type: 'block', index: 0 });

    p = completeGateTest(p, 'block', 0, 1.0);
    expect(p.pendingGate).toBeNull();
    expect(p.unlockedSetIndex).toBe(3);
  });

  it('adds missed kanji to weakList and clears after 2 consecutive correct reviews', () => {
    let p = createInitialProgress();
    const now = 1000000;
    p = recordReviewResult(p, 'n5-1', false, now);
    expect(p.weakList).toContain('n5-1');

    p = recordReviewResult(p, 'n5-1', true, now + 1000);
    expect(p.weakList).toContain('n5-1');

    p = recordReviewResult(p, 'n5-1', true, now + 2000);
    expect(p.weakList).not.toContain('n5-1');
  });

  it('returns due reviews based on nextDue timestamp', () => {
    let p = createInitialProgress();
    const now = 1000000;
    p = completeGateTest(p, 'set', 0, 1.0, now);
    expect(getDueReviews(p, now).length).toBe(0);
    expect(getDueReviews(p, now + 86400000 * 2).length).toBe(5);
  });

  it('generates 10 questions (2 per kanji) for a 5-kanji set', () => {
    const sets = getSets();
    const qs = generateQuestions(sets[0].cards);
    expect(qs.length).toBe(10);
    for (const q of qs) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.options).toContain(q.answer);
      expect(new Set(q.options).size).toBe(q.options.length);
    }
  });

  it('triggers Cycle Test after 4th block and unlocks next cycle on 100% pass', () => {
    let p = createInitialProgress();
    for (let b = 0; b < 4; b++) {
      for (let s = 0; s < 3; s++) {
        p = completeGateTest(p, 'set', b * 3 + s, 1.0);
      }
      if (b < 3) {
        p = completeGateTest(p, 'block', b, 1.0);
      }
    }
    expect(p.pendingGate).toEqual({ type: 'block', index: 3 });

    // Failing block test keeps pendingGate
    const failedBlock = completeGateTest(p, 'block', 3, 0.9);
    expect(failedBlock.pendingGate).toEqual({ type: 'block', index: 3 });

    // Passing 4th block triggers cycle test
    p = completeGateTest(p, 'block', 3, 1.0);
    expect(p.pendingGate).toEqual({ type: 'cycle', index: 0 });

    // Failing cycle test keeps pendingGate
    const failedCycle = completeGateTest(p, 'cycle', 0, 0.95);
    expect(failedCycle.pendingGate).toEqual({ type: 'cycle', index: 0 });

    // Passing cycle test unlocks set 12
    p = completeGateTest(p, 'cycle', 0, 1.0);
    expect(p.pendingGate).toBeNull();
    expect(p.unlockedSetIndex).toBe(12);
    expect(p.passedCycles).toContain(0);
  });

  it('does not duplicate passedSets on repeated passes and caps SRS level', () => {
    let p = createInitialProgress();
    p = completeGateTest(p, 'set', 0, 1.0);
    p = completeGateTest(p, 'set', 0, 1.0);
    expect(p.passedSets.filter((x) => x === 0).length).toBe(1);

    const now = 1000000;
    for (let i = 0; i < 10; i++) {
      p = recordReviewResult(p, 'n5-1', true, now + i * 1000);
    }
    expect(p.srs['n5-1'].level).toBe(4); // capped at max interval index
    expect(p.stats.totalReviews).toBe(10);
    expect(p.stats.correctReviews).toBe(10);
  });

  it('falls back to meaning-to-kanji when a card has no words', () => {
    const qs = generateQuestions([
      { id: 'custom-1', kanji: '漢', meaning: 'Chinese', lookAlikes: ['難'], words: [] },
    ]);
    expect(qs[0].mode).toBe('meaning-to-kanji');
    expect(qs[0].answer).toBe('漢');
    expect(qs[0].options).toContain('漢');
  });
});
