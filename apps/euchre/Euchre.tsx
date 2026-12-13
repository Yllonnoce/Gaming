"use client";

import { SimpleScorekeeper, type SimpleConfig } from "@/components/scorekeeper/SimpleScorekeeper";

/**
 * Euchre. A hand is worth 1, 2 or 4 points to exactly one side, so one number
 * per side per hand is all there is to record. Each "player" here is a side:
 * a partnership in the four-handed game, a single player in cutthroat.
 */
const DEFAULT_TARGET = 10;

const CONFIG: SimpleConfig = {
  slug: "euchre",
  title: "Euchre",
  tagline: "Scorekeeper · first to 10 wins",
  direction: "highest",
  minPlayers: 2,
  maxPlayers: 4,
  initialPlayers: 2,
  roundNoun: "Hand",
  length: { kind: "target", initial: DEFAULT_TARGET, label: "Play to" },
  loadingLabel: "Dealing…",
};

export default function Euchre() {
  return <SimpleScorekeeper config={CONFIG} />;
}
