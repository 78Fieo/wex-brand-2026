/**
 * SiriOrb color slots (from smoothui/siri-orb):
 * - bg: center/glow background (usually pale)
 * - c1, c2, c3: animated wave colors (conic gradients)
 *
 * Values below are oklch() derived from design-tokens (brand-exploration.tokens.json)
 * so the orb stays on-brand.
 */

// Design system hex → oklch for orb (approximate perceptual match)
const HEX_TO_OKLCH = {
  // brand.red
  "red.default": "oklch(47% 0.22 25)",       // #C8102E — fire red
  "red.light": "oklch(55% 0.26 25)",         // #FF032B — brighter fire
  "red.dark": "oklch(38% 0.20 25)",          // #A00D25
  // brand.blue
  "blue.main": "oklch(35% 0.22 265)",        // #172DA1 — main blue
  "blue.accent": "oklch(55% 0.22 260)",      // #1C6EFF — accent blue
  "blue.deep": "oklch(28% 0.18 285)",        // #25146F — deep blue
  "blue.dark": "oklch(30% 0.20 265)",        // #122385
  // neutral (for bg)
  "neutral.pale": "oklch(99% 0.002 264)",    // #FDFDFF
  "neutral.sectionBg": "oklch(98% 0.008 264)", // #F5F8FF
};

/** Default WEX orb: fire red + main blue + accent blue */
export const wexOrbColors = {
  bg: HEX_TO_OKLCH["neutral.pale"],
  c1: HEX_TO_OKLCH["red.default"],
  c2: HEX_TO_OKLCH["blue.main"],
  c3: HEX_TO_OKLCH["blue.accent"],
};

/** Deeper orb: fire red + deep blue + main blue */
export const wexOrbColorsDeep = {
  bg: HEX_TO_OKLCH["neutral.pale"],
  c1: HEX_TO_OKLCH["red.default"],
  c2: HEX_TO_OKLCH["blue.deep"],
  c3: HEX_TO_OKLCH["blue.main"],
};

/** Brighter “fire” orb: red.light + accent blue + main blue */
export const wexOrbColorsFire = {
  bg: HEX_TO_OKLCH["neutral.pale"],
  c1: HEX_TO_OKLCH["red.light"],
  c2: HEX_TO_OKLCH["blue.main"],
  c3: HEX_TO_OKLCH["blue.accent"],
};

/** All design-system orb colors for custom combos */
export const orbDesignSystemColors = HEX_TO_OKLCH;
