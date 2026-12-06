// Keyboard and letter-tile input: one draft word, built by typing or by
// clicking the vein's tiles, mined with Enter or the MINE button.
//
// The draft lives here; the renderer only shows it. `enabled` gates typing to
// the play screen, so a stray keypress on the title screen never types a word.
import { MIN_WORD_LENGTH } from './config.js';

export const ACTION_NONE = 0;
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;

export function createInput(handlers) {
  let draft = '';
  let enabled = false;
  let actions = ACTION_NONE;

  function changed() {
    if (handlers.onDraftChange) handlers.onDraftChange(draft);
  }

  function appendLetter(letter) {
    if (!enabled) return;
    const lower = letter.toLowerCase();
    if (!/^[a-z]$/.test(lower) || draft.length >= 7) return;
    draft += lower;
    changed();
  }

  function backspace() {
    if (!enabled || draft.length === 0) return;
    draft = draft.slice(0, -1);
    changed();
  }

  function clearDraft() {
    draft = '';
    changed();
  }

  function mine() {
    if (!enabled) return;
    const word = draft;
    // A refused word stays in the draft, so the player can fix it; a mined
    // word clears it for the next one.
    const result = handlers.onMine ? handlers.onMine(word) : null;
    if (!result || result.ok) clearDraft();
  }

  function onKeyDown(event) {
    if (event.key === 'Enter') {
      if (enabled) mine();
      else actions |= ACTION_CONFIRM;
      event.preventDefault();
      return;
    }
    if (event.key === ' ' && !enabled) {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
      return;
    }
    if (event.key === 'Escape' || event.key === 'p' || event.key === 'P') {
      actions |= ACTION_PAUSE;
      return;
    }
    if (!enabled) return;
    if (event.key === 'Backspace') {
      backspace();
      event.preventDefault();
      return;
    }
    if (/^[a-zA-Z]$/.test(event.key)) appendLetter(event.key);
  }

  window.addEventListener('keydown', onKeyDown);

  return {
    get draft() {
      return draft;
    },
    appendLetter,
    backspace,
    clearDraft,
    mine,
    setEnabled(value) {
      enabled = value;
      if (!value) clearDraft();
    },
    /** Actions queued since the last take (confirm / pause), then cleared. */
    takeActions() {
      const taken = actions;
      actions = ACTION_NONE;
      return taken;
    },
  };
}
