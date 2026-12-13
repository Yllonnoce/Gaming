/**
 * Euchre scoring, partnership rules.
 *
 * Only one side scores each hand, and what it scores depends on three facts:
 * which partnership chose trump, how many of the five tricks that partnership
 * took, and whether the player who chose trump played alone. The app asks for
 * those facts rather than a number, so nobody has to remember the table.
 */

export const TRICKS_PER_HAND = 5;
export const DEFAULT_TARGET = 10;
/** Tricks the makers need to avoid being euchred. */
export const TRICKS_TO_MAKE = 3;
export const MADE_POINTS = 1;
export const MARCH_POINTS = 2;
export const LONER_MARCH_POINTS = 4;
export const EUCHRE_POINTS = 2;

export type Hand = {
  /** Index of the partnership that chose trump; null until picked. */
  maker: number | null;
  /** Tricks the makers took, 0 to 5; null until picked. */
  tricks: number | null;
  /** Whether the player who chose trump played without their partner. */
  alone: boolean;
};

export function blankHand(): Hand {
  return { maker: null, tricks: null, alone: false };
}

export type HandResult = {
  /** The partnership that scores. */
  team: number;
  points: number;
  /** What happened, in the game's own words. */
  label: string;
};

/** Null while the hand is incomplete. Assumes two partnerships. */
export function scoreHand(hand: Hand): HandResult | null {
  const { maker, tricks, alone } = hand;
  if (maker === null || tricks === null) return null;
  if (tricks < 0 || tricks > TRICKS_PER_HAND) return null;

  if (tricks < TRICKS_TO_MAKE) {
    return { team: maker === 0 ? 1 : 0, points: EUCHRE_POINTS, label: "Euchred" };
  }
  if (tricks === TRICKS_PER_HAND) {
    return alone
      ? { team: maker, points: LONER_MARCH_POINTS, label: "Loner march" }
      : { team: maker, points: MARCH_POINTS, label: "March" };
  }
  return { team: maker, points: MADE_POINTS, label: alone ? "Loner made" : "Made" };
}

/** Points each of the two partnerships gained in one hand. */
export function handPoints(hand: Hand): number[] {
  const result = scoreHand(hand);
  return [0, 1].map((team) => (result && result.team === team ? result.points : 0));
}

export function totals(hands: Hand[]): number[] {
  return hands.reduce(
    (sum, hand) => {
      const points = handPoints(hand);
      return [sum[0] + points[0], sum[1] + points[1]];
    },
    [0, 0],
  );
}

export function isFinished(hands: Hand[], target: number): boolean {
  return totals(hands).some((score) => score >= target);
}
