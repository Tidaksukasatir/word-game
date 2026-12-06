// The screenshot scenes behind ?shot=start|play|lode|end. Each one plays the
// real rules forward from a fresh world — mining real words from the book,
// against the real timer — so the frame is what a short game really looks
// like and the same seed always gives the same frame.
import { ROUND_SECONDS, STEP } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_ROUND_END, SCREEN_TITLE } from './world.js';

const PLAY_SECONDS = 30;
const LODE_SECONDS = 20;
const MINE_EVERY_SECONDS = 3;
const PLAY_WORDS = 8;
const LODE_WORDS = 3;

/** Step the world forward `seconds`, mining one word every MINE_EVERY_SECONDS. */
function playForward(world, seconds, words) {
  let wordIndex = 0;
  let sinceMine = 0;
  const steps = Math.round(seconds / STEP);
  for (let index = 0; index < steps; index += 1) {
    if (world.state.screen !== SCREEN_PLAY) break;
    sinceMine += STEP;
    if (sinceMine >= MINE_EVERY_SECONDS && wordIndex < words.length) {
      world.submitWord(words[wordIndex]);
      wordIndex += 1;
      sinceMine = 0;
    }
    world.step(STEP);
  }
  return wordIndex;
}

/** Play one whole round to its end, mining words along the way. */
function playRound(world, mineMotherlode) {
  const words = world.veinWords().filter((word) => word.length < 7 || mineMotherlode);
  let wordIndex = 0;
  let sinceMine = 0;
  // A round lasts ROUND_SECONDS; the guard gives it that long plus a margin.
  let guard = 0;
  const guardLimit = Math.round((ROUND_SECONDS + 5) / STEP);
  while (world.state.screen === SCREEN_PLAY && guard < guardLimit) {
    sinceMine += STEP;
    if (sinceMine >= MINE_EVERY_SECONDS && wordIndex < words.length) {
      world.submitWord(words[wordIndex]);
      wordIndex += 1;
      sinceMine = 0;
    }
    world.step(STEP);
    guard += 1;
  }
}

/**
 * Set `world` to the named scene (start, play, lode or end; any other name is
 * start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  if (name !== 'play' && name !== 'lode' && name !== 'end') {
    // Title screen over the untouched world: vein CAPTURE, gold letter A.
    return { screen: SCREEN_TITLE, best: 0 };
  }
  world.startGame();
  if (name === 'play') {
    const words = world.veinWords().filter((word) => word.length < 7).slice(0, PLAY_WORDS);
    playForward(world, PLAY_SECONDS, words);
    return { screen: SCREEN_PLAY, best: 0 };
  }
  if (name === 'lode') {
    const words = world.veinWords().filter((word) => word.length < 7).slice(0, LODE_WORDS);
    playForward(world, LODE_SECONDS, words);
    world.submitWord(world.state.vein.word);
    return { screen: SCREEN_PLAY, best: 0 };
  }
  // end: play all three rounds out, motherlode in round one.
  playRound(world, true);
  while (world.state.screen === SCREEN_ROUND_END) {
    world.nextRound();
    playRound(world, false);
  }
  const over = world.state.screen === SCREEN_OVER;
  return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
}
