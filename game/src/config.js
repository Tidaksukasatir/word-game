// Every tuning number and colour in one place. The playfield is a fixed 1280x720
// logical area; the renderer lays it out with DOM and CSS, so no rule below
// depends on the screen size.

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Seconds of mining per round, and rounds per game. */
export const ROUND_SECONDS = 75;
export const ROUNDS_PER_GAME = 3;

/** A mined word must be at least this long. */
export const MIN_WORD_LENGTH = 3;

/** Points for a mined word of length n: n squared. A word that uses the round's
 * spark letter scores double. */
export const SPARK_MULTIPLIER = 2;

/** Finding the round's 7-letter motherlode word pays this flat bonus. */
export const MOTHERLODE_BONUS = 100;

/** Combo bonus: each valid word in a row adds 5 points per combo step, capped here. */
export const COMBO_STEP = 5;
export const COMBO_CAP = 25;

/** How long a feedback message stays bright before it fades, in seconds. */
export const MESSAGE_FADE_SECONDS = 4;

export const PALETTE = {
  backdrop: '#171310',
  panel: '#241d18',
  panelEdge: '#3d3128',
  gold: '#f2b544',
  goldSoft: '#c98f2e',
  ore: '#8a6d4b',
  tile: '#2e2620',
  tileEdge: '#57493a',
  text: '#f5ead6',
  muted: '#b3a284',
  green: '#7fce7a',
  red: '#e56b5d',
  blue: '#7fb8d8',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best total score is kept between visits (this browser only). */
export const BEST_KEY = 'wordmine.best';
