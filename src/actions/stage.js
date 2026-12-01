/**
 * The stage a coach's world puts around an exercise in the terminal: a title card when it opens,
 * the tests as the boss's health while you fight it, and the world's own words when you fall or
 * clear it. Pure text, the commands paint it and leave it out of --json.
 */

// each world's frame and words, a persona from any other world gets the plain stage
const WORLDS = {
  "Elden Ring": {
    rule: "─",
    ornament: "◈",
    full: "█",
    empty: "░",
    fallen: "YOU DIED",
    cleared: "ENEMY FELLED",
  },
  "Resident Evil": {
    rule: "═",
    ornament: "▌",
    full: "▮",
    empty: "▯",
    fallen: "YOU ARE DEAD",
    cleared: "AREA CLEARED",
  },
  Elizabeth: {
    rule: "·",
    ornament: "★",
    full: "●",
    empty: "○",
    fallen: "CUT!",
    cleared: "THAT'S A WRAP",
  },
};

const PLAIN = { rule: "─", ornament: "•", full: "█", empty: "░", fallen: "NOT YET", cleared: "CLEARED" };

// the widest a card gets, so it reads the same in a narrow terminal and a wide one
export const CARD_WIDTH = 56;
// cells of the boss's health bar
export const BAR_CELLS = 20;

/**
 * The frame and words of a coach's world.
 * @param {string | null | undefined} franchise like "Resident Evil"
 * @returns {typeof PLAIN}
 */
export function worldOf(franchise) {
  return WORLDS[franchise] ?? PLAIN;
}

/**
 * Spreads a title's letters apart like a boss's name, upper case, keeping words apart.
 * @param {string} title
 * @returns {string}
 */
export function spaced(title) {
  return title
    .toUpperCase()
    .split(" ")
    .map((word) => [...word].join(" "))
    .join("   ");
}

function center(text, width) {
  const room = Math.max(0, width - [...text].length);
  const left = Math.floor(room / 2);
  return " ".repeat(left) + text + " ".repeat(room - left);
}

/**
 * The title card an exercise opens on: a rule, the title spread out, what it is, another rule.
 * A title too long to spread is written as it is.
 * @param {{ title: string, track: string, level?: number, onsite?: boolean }} data
 * @param {string | null | undefined} franchise
 * @param {string} subtitle what the card says under the title, like "node · level 3"
 * @returns {string[]}
 */
export function introCard(data, franchise, subtitle) {
  const world = worldOf(franchise);
  const name = spaced(data.title);
  const title = [...name].length <= CARD_WIDTH - 4 ? name : data.title.toUpperCase();
  const rule = world.rule.repeat(Math.floor((CARD_WIDTH - 3) / 2));
  return [
    `${rule} ${world.ornament} ${rule}`,
    center(title, CARD_WIDTH),
    center(subtitle, CARD_WIDTH),
    `${rule} ${world.ornament} ${rule}`,
  ];
}

/**
 * The boss's health: one cell per share of the tests still failing.
 * @param {number} passed
 * @param {number} total
 * @param {string | null | undefined} franchise
 * @returns {string} like "███████░░░ 3/10"
 */
export function healthBar(passed, total, franchise) {
  const world = worldOf(franchise);
  const left = Math.max(0, total - passed);
  const cells = total === 0 ? 0 : Math.round((left / total) * BAR_CELLS);
  return `${world.full.repeat(cells)}${world.empty.repeat(BAR_CELLS - cells)} ${left}/${total}`;
}

/**
 * What the world says when a run falls: its death words and the first test that killed it.
 * @param {{ name: string }[]} failures
 * @param {string | null | undefined} franchise
 * @returns {string}
 */
export function fallenLine(failures, franchise) {
  const world = worldOf(franchise);
  const first = failures?.[0]?.name;
  return first ? `${world.fallen}  ·  ${first}` : world.fallen;
}

/**
 * What the world says when every test passes.
 * @param {string | null | undefined} franchise
 * @returns {string}
 */
export function clearedLine(franchise) {
  return worldOf(franchise).cleared;
}
