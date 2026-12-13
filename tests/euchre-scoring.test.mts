import { test } from "node:test";
import assert from "node:assert/strict";
import {
  scoreHand,
  handPoints,
  totals,
  isFinished,
  blankHand,
  type Hand,
} from "../apps/euchre/scoring.ts";

const hand = (maker: number, tricks: number, alone = false): Hand => ({ maker, tricks, alone });

test("an incomplete hand scores nothing", () => {
  assert.equal(scoreHand(blankHand()), null);
  assert.equal(scoreHand({ maker: 0, tricks: null, alone: false }), null);
  assert.equal(scoreHand({ maker: null, tricks: 3, alone: false }), null);
  assert.deepEqual(handPoints(blankHand()), [0, 0]);
});

test("makers taking three or four tricks score one", () => {
  assert.deepEqual(scoreHand(hand(0, 3)), { team: 0, points: 1, label: "Made" });
  assert.deepEqual(handPoints(hand(1, 4)), [0, 1]);
});

test("a march scores two", () => {
  assert.deepEqual(scoreHand(hand(1, 5)), { team: 1, points: 2, label: "March" });
});

test("going alone only pays extra for all five", () => {
  assert.equal(scoreHand(hand(0, 3, true))?.points, 1);
  assert.equal(scoreHand(hand(0, 4, true))?.points, 1);
  assert.deepEqual(scoreHand(hand(0, 5, true)), { team: 0, points: 4, label: "Loner march" });
});

test("makers with two or fewer are euchred and the defenders score two", () => {
  for (const tricks of [0, 1, 2]) {
    assert.deepEqual(scoreHand(hand(0, tricks)), { team: 1, points: 2, label: "Euchred" });
    assert.deepEqual(handPoints(hand(1, tricks, true)), [2, 0]);
  }
});

test("totals add up hand by hand and the game ends at the target", () => {
  const hands = [hand(0, 3), hand(1, 5), hand(0, 1), hand(0, 5, true)];
  assert.deepEqual(totals(hands), [5, 4]);
  assert.equal(isFinished(hands, 10), false);
  assert.equal(isFinished(hands, 5), true);
  assert.equal(isFinished([], 10), false);
});
