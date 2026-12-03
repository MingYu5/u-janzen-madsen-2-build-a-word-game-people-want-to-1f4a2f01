// The rules of Skeleton Chain: one small, complete word game.
// A round shows the consonant "bones" of a hidden word and a category hint; the
// player types the whole word. A correct guess scores 10 points per letter plus
// a streak bonus, and the next word's bones must start with the last consonant
// of the word just solved, chaining the words together. A wrong guess or a
// timeout costs one of three bones. Ten rounds make a game.
import { WORDS, chainCandidates, lastConsonant, skeletonOf } from './words.js';
import { mulberry32, pickRandom } from './random.js';

export const ROUNDS_PER_GAME = 10;
export const SECONDS_PER_WORD = 30;
export const MAX_BONES = 3;
export const HINTS_PER_GAME = 3;
export const HINT_COST = 15;
export const POINTS_PER_LETTER = 10;
export const STREAK_BONUS = 10;

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

const VOWELS = 'AEIOU';

/** Wordle-style feedback for a guess against the answer: green = right letter in
 *  the right place, amber = right letter in the wrong place, grey = not in the word. */
export function feedbackFor(guess, answer) {
  const marks = Array(guess.length).fill('grey');
  const remaining = {};
  for (let i = 0; i < answer.length; i += 1) {
    if (guess[i] === answer[i]) marks[i] = 'green';
    else remaining[answer[i]] = (remaining[answer[i]] ?? 0) + 1;
  }
  for (let i = 0; i < guess.length; i += 1) {
    if (marks[i] === 'green') continue;
    const ch = guess[i];
    if (remaining[ch] > 0) {
      marks[i] = 'amber';
      remaining[ch] -= 1;
    }
  }
  return marks;
}

export class SkeletonChainGame {
  constructor() {
    this.screen = SCREEN_TITLE;
    this.rand = mulberry32(1);
    this.round = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.bones = MAX_BONES;
    this.hintsLeft = HINTS_PER_GAME;
    this.timeLeft = SECONDS_PER_WORD;
    this.word = null;
    this.chainFrom = null;
    this.chainBroken = false;
    this.revealed = new Set();
    this.guesses = [];
    this.solved = [];
    this.used = new Set();
    this.message = '';
    this.messageKind = '';
    this.overReason = '';
  }

  start(seed) {
    this.rand = mulberry32(seed >>> 0);
    this.round = 1;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.bones = MAX_BONES;
    this.hintsLeft = HINTS_PER_GAME;
    this.solved = [];
    this.used = new Set();
    this.chainFrom = null;
    this.chainBroken = false;
    this.screen = SCREEN_PLAY;
    this.dealWord();
    this.message = 'Guess the word from its bones!';
    this.messageKind = 'info';
    this.overReason = '';
  }

  /** Deal the next word: chained to the last consonant of the solved word when a
   *  word starts with it, otherwise any unused word (the chain breaks). */
  dealWord() {
    let entry = null;
    let broken = false;
    if (this.chainFrom !== null) {
      entry = pickRandom(this.rand, chainCandidates(this.chainFrom, this.used));
      if (entry === null) {
        broken = true;
        entry = pickRandom(this.rand, WORDS.filter((e) => !this.used.has(e.w)));
      }
    } else {
      entry = pickRandom(this.rand, WORDS.filter((e) => !this.used.has(e.w)));
    }
    this.word = entry;
    this.used.add(entry.w);
    this.chainBroken = broken;
    this.revealed = new Set();
    this.guesses = [];
    this.timeLeft = SECONDS_PER_WORD;
  }

  /** The skeleton as the player sees it: consonants shown, vowels as blank slots,
   *  with any hint-revealed vowels filled in. */
  skeletonTiles() {
    return [...this.word.w].map((ch, i) => {
      if (VOWELS.includes(ch)) return this.revealed.has(i) ? { ch, kind: 'hint' } : { ch: '', kind: 'blank' };
      return { ch, kind: 'bone' };
    });
  }

  submitGuess(raw) {
    if (this.screen !== SCREEN_PLAY || this.word === null) return null;
    const guess = raw.trim().toUpperCase();
    if (guess.length !== this.word.w.length) {
      this.message = `That word has ${this.word.w.length} letters — try again.`;
      this.messageKind = 'warn';
      return { ok: false, reason: 'length' };
    }
    if (!/^[A-Z]+$/.test(guess)) {
      this.message = 'Letters only, please.';
      this.messageKind = 'warn';
      return { ok: false, reason: 'letters' };
    }
    const marks = feedbackFor(guess, this.word.w);
    this.guesses.push({ guess, marks });
    if (guess === this.word.w) {
      const gained = POINTS_PER_LETTER * this.word.w.length + STREAK_BONUS * this.streak;
      this.score += gained;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      this.solved.push({ word: this.word.w, category: this.word.c, gained });
      this.chainFrom = lastConsonant(this.word.w);
      this.message = `+${gained} — ${this.word.w} solved! Next bones start with ${this.chainFrom}.`;
      this.messageKind = 'good';
      this.advance();
      return { ok: true, correct: true, gained };
    }
    this.streak = 0;
    this.bones -= 1;
    if (this.bones <= 0) {
      this.message = `No bones left — the word was ${this.word.w}.`;
      this.messageKind = 'bad';
      this.endGame('Out of bones');
      return { ok: true, correct: false, over: true };
    }
    this.message = `Not quite — ${this.bones} ${this.bones === 1 ? 'bone' : 'bones'} left.`;
    this.messageKind = 'bad';
    return { ok: true, correct: false, marks };
  }

  useHint() {
    if (this.screen !== SCREEN_PLAY || this.word === null) return false;
    if (this.hintsLeft <= 0) {
      this.message = 'No hints left this game.';
      this.messageKind = 'warn';
      return false;
    }
    const hidden = [...this.word.w]
      .map((ch, i) => ({ ch, i }))
      .filter(({ ch, i }) => VOWELS.includes(ch) && !this.revealed.has(i));
    if (hidden.length === 0) {
      this.message = 'Every vowel is already showing.';
      this.messageKind = 'warn';
      return false;
    }
    const pick = pickRandom(this.rand, hidden);
    this.revealed.add(pick.i);
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - HINT_COST);
    this.message = `Hint: the word holds an ${pick.ch} (−${HINT_COST} points).`;
    this.messageKind = 'info';
    return true;
  }

  tick(seconds) {
    if (this.screen !== SCREEN_PLAY) return;
    this.timeLeft = Math.max(0, this.timeLeft - seconds);
    if (this.timeLeft <= 0) {
      this.bones -= 1;
      this.streak = 0;
      if (this.bones <= 0) {
        this.message = `Time ran out — the word was ${this.word.w}.`;
        this.messageKind = 'bad';
        this.endGame('Out of bones');
      } else {
        this.message = `Time ran out — the word was ${this.word.w}. ${this.bones} ${this.bones === 1 ? 'bone' : 'bones'} left.`;
        this.messageKind = 'bad';
        this.advance();
      }
    }
  }

  advance() {
    if (this.round >= ROUNDS_PER_GAME) {
      this.endGame('All ten rounds played');
      return;
    }
    this.round += 1;
    this.dealWord();
  }

  endGame(reason) {
    this.screen = SCREEN_OVER;
    this.overReason = reason;
  }

  /** A one-line summary for the end screen. */
  summary() {
    return {
      score: this.score,
      solved: this.solved.length,
      rounds: ROUNDS_PER_GAME,
      bestStreak: this.bestStreak,
      reason: this.overReason,
    };
  }

  skeletonText() {
    return skeletonOf(this.word.w).join(' ');
  }
}
