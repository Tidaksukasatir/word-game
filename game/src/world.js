// The mine: one game of WORDMINE, from the first vein to the last tally.
//
// A game is ROUNDS_PER_GAME rounds. Each round hands the player one vein's
// seven letters and ROUND_SECONDS seconds; the player mines words from those
// letters, each letter at most once per word. A mined word scores its length
// squared, doubled when it uses the round's spark letter, plus a combo bonus
// for mining word after word without a miss. The vein's own 7-letter word is
// the motherlode: finding it pays MOTHERLODE_BONUS and ends the hunt for that
// round's big prize.
//
// Every submitWord call returns what happened, so the renderer can say it in
// plain words; the world never touches the DOM.
import {
  COMBO_CAP,
  COMBO_STEP,
  MIN_WORD_LENGTH,
  MOTHERLODE_BONUS,
  ROUND_SECONDS,
  ROUNDS_PER_GAME,
  SPARK_MULTIPLIER,
  STEP,
} from './config.js';
import { DICTIONARY, VEINS, wordsForVein } from './words.js';
import { pickOne } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_ROUND_END = 'roundEnd';
export const SCREEN_OVER = 'over';

export const EVENT_NONE = 0;
export const EVENT_ROUND_END = 1;
export const EVENT_GAME_OVER = 2;

/** Why a word was refused, in the player's own words. */
export function refusalReason(word, veinLetters, found) {
  if (word.length < MIN_WORD_LENGTH) return `too short — words need ${MIN_WORD_LENGTH} letters or more`;
  const counts = {};
  for (const letter of veinLetters) counts[letter] = (counts[letter] ?? 0) + 1;
  const used = {};
  for (const letter of word) {
    used[letter] = (used[letter] ?? 0) + 1;
    if (used[letter] > (counts[letter] ?? 0)) return `no ${letter.toUpperCase()} left in this vein`;
  }
  if (found.has(word)) return `${word.toUpperCase()} is already mined`;
  if (!DICTIONARY.has(word)) return `${word.toUpperCase()} is not in the mine's book`;
  return null;
}

/** Points for a mined word: length squared, doubled on the spark letter, plus combo. */
export function scoreWord(word, spark, combo) {
  const base = word.length * word.length;
  const sparkBonus = word.includes(spark) ? base * (SPARK_MULTIPLIER - 1) : 0;
  const comboBonus = Math.min(COMBO_CAP, COMBO_STEP * Math.max(0, combo - 1));
  return { base, sparkBonus, comboBonus, total: base + sparkBonus + comboBonus };
}

export function createWorld(random) {
  const state = {
    screen: SCREEN_TITLE,
    round: 0,
    vein: VEINS[0],
    spark: 'a',
    timeLeft: ROUND_SECONDS,
    score: 0,
    roundScore: 0,
    found: new Map(),
    combo: 0,
    bestCombo: 0,
    message: '',
    messageKind: 'info',
    motherlodeFound: false,
    rounds: [],
    totalWords: 0,
    motherlodes: 0,
    bestWord: '',
    bestWordPoints: 0,
    lastMined: '',
    elapsed: 0,
  };

  function pickVein() {
    let vein = pickOne(random, VEINS);
    while (VEINS.length > 1 && vein.word === state.vein.word) vein = pickOne(random, VEINS);
    return vein;
  }

  function startRound(round) {
    state.round = round;
    state.vein = pickVein();
    state.spark = pickOne(random, state.vein.letters.split(''));
    state.timeLeft = ROUND_SECONDS;
    state.roundScore = 0;
    state.found = new Map();
    state.combo = 0;
    state.motherlodeFound = false;
    state.lastMined = '';
    state.message = `Round ${round}: mine words from ${state.vein.word.toUpperCase()}'s letters — the gold ${state.spark.toUpperCase()} pays double.`;
    state.messageKind = 'info';
    state.screen = SCREEN_PLAY;
  }

  function startGame() {
    state.score = 0;
    state.rounds = [];
    state.totalWords = 0;
    state.motherlodes = 0;
    state.bestWord = '';
    state.bestWordPoints = 0;
    state.bestCombo = 0;
    state.elapsed = 0;
    startRound(1);
  }

  /** Mine one word. Returns { ok, points, reason } and updates the state. */
  function submitWord(raw) {
    const word = raw.trim().toLowerCase();
    const reason = refusalReason(word, state.vein.letters, state.found);
    if (reason !== null) {
      state.combo = 0;
      state.message = reason;
      state.messageKind = 'bad';
      return { ok: false, points: 0, reason };
    }
    const isMotherlode = word === state.vein.word;
    const combo = state.combo + 1;
    const scored = scoreWord(word, state.spark, combo);
    const points = isMotherlode ? scored.total + MOTHERLODE_BONUS : scored.total;
    state.combo = combo;
    state.bestCombo = Math.max(state.bestCombo, combo);
    state.found.set(word, points);
    state.roundScore += points;
    state.score += points;
    state.totalWords += 1;
    state.lastMined = word;
    if (points > state.bestWordPoints) {
      state.bestWordPoints = points;
      state.bestWord = word;
    }
    if (isMotherlode) {
      state.motherlodes += 1;
      state.motherlodeFound = true;
      state.message = `MOTHERLODE! ${word.toUpperCase()} uses every letter — +${MOTHERLODE_BONUS} bonus!`;
      state.messageKind = 'gold';
    } else if (word.includes(state.spark)) {
      state.message = `+${points} — ${word.toUpperCase()} mined on the gold ${state.spark.toUpperCase()}! Combo x${combo}.`;
      state.messageKind = 'good';
    } else {
      state.message = `+${points} — ${word.toUpperCase()} mined. Combo x${combo}.`;
      state.messageKind = 'good';
    }
    return { ok: true, points, reason: null };
  }

  function endRound() {
    state.rounds.push({
      vein: state.vein.word,
      score: state.roundScore,
      words: state.found.size,
      motherlode: state.motherlodeFound,
    });
    if (state.round >= ROUNDS_PER_GAME) {
      state.screen = SCREEN_OVER;
      return EVENT_GAME_OVER;
    }
    state.screen = SCREEN_ROUND_END;
    return EVENT_ROUND_END;
  }

  function nextRound() {
    startRound(state.round + 1);
  }

  function step(dt) {
    if (state.screen !== SCREEN_PLAY) return EVENT_NONE;
    state.elapsed += dt;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.message = 'Time! The vein is played out.';
      state.messageKind = 'info';
      return endRound();
    }
    return EVENT_NONE;
  }

  /** The vein's words, longest first — what the autopilot mines from. */
  function veinWords() {
    return wordsForVein(state.vein.letters);
  }

  return {
    state,
    startGame,
    startRound,
    submitWord,
    nextRound,
    endRound,
    step,
    veinWords,
  };
}
