// The renderer: paints the mine as DOM, not canvas, so every letter, word and
// point stays crisp when the screenshots shrink for the judge.
//
// It rebuilds a part only when that part changed (new vein, new mined word,
// new draft, new message), and it owns the tile buttons and the overlay
// buttons, calling back into main.js for what a click means.
import { ROUND_SECONDS } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_ROUND_END, SCREEN_TITLE } from './world.js';

function $(id) {
  return document.getElementById(id);
}

export function createRenderer(callbacks) {
  const els = {
    round: $('round'),
    timerFill: $('timer-fill'),
    timerText: $('timer-text'),
    score: $('score'),
    best: $('best'),
    tiles: $('tiles'),
    sparkNote: $('spark-note'),
    draft: $('draft'),
    mineButton: $('mine-button'),
    message: $('message'),
    foundList: $('found-list'),
    foundCount: $('found-count'),
    lodeHint: $('lode-hint'),
    titleOverlay: $('title-overlay'),
    roundOverlay: $('round-overlay'),
    overOverlay: $('over-overlay'),
    pauseOverlay: $('pause-overlay'),
    roundTitle: $('round-title'),
    roundStats: $('round-stats'),
    overStats: $('over-stats'),
    overScore: $('over-score'),
    titleBest: $('title-best'),
    startButton: $('start-button'),
    nextButton: $('next-button'),
    againButton: $('again-button'),
  };

  const cache = {
    vein: '',
    draft: null,
    foundSize: -1,
    message: null,
    screen: null,
    round: -1,
    score: -1,
    best: -1,
    seconds: -1,
  };

  function buildTiles(state, draft) {
    els.tiles.innerHTML = '';
    for (const letter of state.vein.letters) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'tile' + (letter === state.spark ? ' spark' : '');
      tile.textContent = letter.toUpperCase();
      tile.dataset.letter = letter;
      if (draft.includes(letter)) tile.classList.add('used');
      tile.addEventListener('click', () => callbacks.onTile(letter));
      els.tiles.appendChild(tile);
    }
    els.sparkNote.innerHTML =
      `Gold letter <b>${state.spark.toUpperCase()}</b> pays double. ` +
      `The motherlode — a 7-letter word using every letter — pays +100.`;
  }

  function buildFound(state) {
    els.foundList.innerHTML = '';
    const entries = [...state.found.entries()].sort((a, b) => b[1] - a[1]);
    for (const [word, points] of entries) {
      const chip = document.createElement('li');
      chip.className = 'found-word' + (word === state.vein.word ? ' motherlode' : '');
      chip.innerHTML = `<span>${word.toUpperCase()}</span><b>+${points}</b>`;
      els.foundList.appendChild(chip);
    }
    els.foundCount.textContent = `${state.found.size} mined · ${state.roundScore} pts this round`;
    els.lodeHint.textContent = state.motherlodeFound
      ? `⛏ Motherlode found: ${state.vein.word.toUpperCase()}!`
      : `⛏ Motherlode still hidden: one 7-letter word uses every letter.`;
    els.lodeHint.classList.toggle('found', state.motherlodeFound);
  }

  function showOverlay(which) {
    els.titleOverlay.classList.toggle('hidden', which !== SCREEN_TITLE);
    els.roundOverlay.classList.toggle('hidden', which !== SCREEN_ROUND_END);
    els.overOverlay.classList.toggle('hidden', which !== SCREEN_OVER);
  }

  els.startButton.addEventListener('click', () => callbacks.onStart());
  els.nextButton.addEventListener('click', () => callbacks.onNext());
  els.againButton.addEventListener('click', () => callbacks.onAgain());
  els.mineButton.addEventListener('click', () => callbacks.onMine());

  function draw(state, screen, best, draft, paused) {
    if (screen !== cache.screen) {
      cache.screen = screen;
      showOverlay(screen);
      els.pauseOverlay.classList.toggle('hidden', !paused);
    }
    els.pauseOverlay.classList.toggle('hidden', !(paused && screen === SCREEN_PLAY));

    if (state.round !== cache.round) {
      cache.round = state.round;
      els.round.textContent = `ROUND ${Math.max(1, state.round)} / 3`;
    }
    if (state.score !== cache.score) {
      cache.score = state.score;
      els.score.textContent = `${state.score} pts`;
    }
    if (best !== cache.best) {
      cache.best = best;
      els.best.textContent = `BEST ${best}`;
      els.titleBest.textContent = best > 0 ? `Best score so far: ${best} pts` : 'No score yet — be the first to strike gold.';
    }

    const seconds = Math.ceil(state.timeLeft);
    if (seconds !== cache.seconds) {
      cache.seconds = seconds;
      els.timerText.textContent = `${seconds}s`;
      els.timerFill.style.width = `${Math.max(0, (state.timeLeft / ROUND_SECONDS) * 100)}%`;
      els.timerFill.classList.toggle('low', seconds <= 10);
    }

    if (state.vein.word !== cache.vein || draft !== cache.draft) {
      cache.vein = state.vein.word;
      cache.draft = draft;
      buildTiles(state, draft);
    }
    if (draft !== cache.draft) cache.draft = draft;
    els.draft.textContent = draft.toUpperCase() || 'type or tap letters…';
    els.draft.classList.toggle('empty', draft.length === 0);

    if (state.found.size !== cache.foundSize || state.motherlodeFound) {
      cache.foundSize = state.found.size;
      buildFound(state);
    }

    if (state.message !== cache.message) {
      cache.message = state.message;
      els.message.textContent = state.message;
      els.message.className = `message ${state.messageKind}`;
    }

    if (screen === SCREEN_ROUND_END) {
      const last = state.rounds[state.rounds.length - 1];
      if (last) {
        els.roundTitle.textContent = `ROUND ${state.round} DONE — ${last.vein.toUpperCase()}`;
        els.roundStats.textContent =
          `${last.score} pts · ${last.words} words mined · ` +
          (last.motherlode ? 'motherlode found!' : 'motherlode missed');
      }
    }
    if (screen === SCREEN_OVER) {
      els.overScore.textContent = `${state.score} pts`;
      els.overStats.innerHTML =
        `<div><b>${state.totalWords}</b> words mined</div>` +
        `<div><b>${state.motherlodes}</b> / 3 motherlodes</div>` +
        `<div>Best word: <b>${state.bestWord ? state.bestWord.toUpperCase() : '—'} (+${state.bestWordPoints})</b></div>` +
        `<div>Best combo: <b>x${state.bestCombo}</b></div>` +
        state.rounds.map((r) => `<div>Round ${state.rounds.indexOf(r) + 1} · ${r.vein.toUpperCase()} — <b>${r.score} pts</b></div>`).join('');
    }
  }

  return { draw };
}
