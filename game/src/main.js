// Boot and the one loop: input is read every frame, the world advances in
// fixed 1/60 s steps (several in a slow frame, none in a fast one), and the
// renderer paints what is there. The game moves between four screens: title,
// play, round end and game over, plus pause.
//
// ?seed=N fixes the veins and spark letters. ?shot=start|play|lode|end (with
// &seed=N) stages that scene instead of running the loop, paints it twice and
// sets window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_GAME_OVER, EVENT_ROUND_END, SCREEN_OVER, SCREEN_PLAY, SCREEN_ROUND_END, SCREEN_TITLE } from './world.js';
import { ACTION_CONFIRM, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const status = document.getElementById('status');
const world = createWorld(createRandom(seed));

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  const renderer = createRenderer({
    onTile: () => {},
    onStart: () => {},
    onNext: () => {},
    onAgain: () => {},
    onMine: () => {},
  });
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, scene.best, '');
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let screen = SCREEN_TITLE;
  let paused = false;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  const input = createInput({
    onMine: (word) => world.submitWord(word),
    onDraftChange: () => {},
  });
  const renderer = createRenderer({
    onTile: (letter) => input.appendLetter(letter),
    onStart: () => startGame(),
    onNext: () => nextRound(),
    onAgain: () => startGame(),
    onMine: () => input.mine(),
  });

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.startGame();
    screen = SCREEN_PLAY;
    paused = false;
    input.setEnabled(true);
    announce(`Round 1. Mine words from the vein's letters.`);
  }

  function nextRound() {
    world.nextRound();
    screen = SCREEN_PLAY;
    paused = false;
    input.setEnabled(true);
    announce(`Round ${world.state.round}. New vein.`);
  }

  function endGame() {
    screen = SCREEN_OVER;
    input.setEnabled(false);
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    announce(`Game over. ${world.state.score} points. Best ${best}.`);
  }

  function endRound() {
    screen = SCREEN_ROUND_END;
    input.setEnabled(false);
    announce(`Round ${world.state.round} done. ${world.state.roundScore} points.`);
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_CONFIRM) {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
      else if (screen === SCREEN_ROUND_END) nextRound();
      else if (paused) {
        paused = false;
        announce('Playing.');
      }
    }
    if (actions & ACTION_PAUSE) {
      if (screen === SCREEN_PLAY) {
        paused = !paused;
        announce(paused ? 'Paused.' : 'Playing.');
      }
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_PLAY && !paused) {
      while (accumulator >= STEP && screen === SCREEN_PLAY && !paused) {
        const event = world.step(STEP);
        accumulator -= STEP;
        if (event === EVENT_ROUND_END) endRound();
        else if (event === EVENT_GAME_OVER) endGame();
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(world.state, screen, best, input.draft, paused);
  }

  // Leaving the tab pauses a running game rather than letting the vein run out unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY && !paused) {
      paused = true;
      announce('Paused.');
    }
  });

  announce('Wordmine. Press Space or click Start Mining to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
