import { test } from "node:test";
import assert from "node:assert/strict";
import { buildSheet, formatGained } from "../lib/scoresheet.ts";
import { blankHand, blankTeamHand, handDeltas, runningTotals } from "../apps/spades/scoring.ts";

test("each row carries the round's points and the total it leads to", () => {
  const rows = buildSheet(
    [
      [12, 30, 5],
      [8, 0, 14],
      [25, 10, 0],
    ],
    3,
  );
  assert.deepEqual(
    rows.map((row) => row.gained),
    [
      [12, 30, 5],
      [8, 0, 14],
      [25, 10, 0],
    ],
  );
  assert.deepEqual(
    rows.map((row) => row.totals),
    [
      [12, 30, 5],
      [20, 30, 19],
      [45, 40, 19],
    ],
  );
});

test("the last row's totals equal the sum of every round", () => {
  const rounds = [
    [7, -3],
    [0, 11],
    [-20, 4],
  ];
  const rows = buildSheet(rounds, 2);
  assert.deepEqual(rows.at(-1)?.totals, [-13, 12]);
});

test("unrecorded rounds produce no row and keep their original index", () => {
  const rows = buildSheet([[5, 5], null, [1, 2]], 2);
  assert.deepEqual(
    rows.map((row) => row.index),
    [0, 2],
  );
  assert.deepEqual(rows[1].totals, [6, 7]);
});

test("a short round reads missing columns as zero", () => {
  const rows = buildSheet([[4]], 2);
  assert.deepEqual(rows[0].gained, [4, 0]);
});

test("notes are attached to the round they belong to", () => {
  const rows = buildSheet([[1], null, [2]], 1, [null, null, ["bags"]]);
  assert.equal(rows[0].notes, undefined);
  assert.deepEqual(rows[1].notes, ["bags"]);
});

test("no rounds, no rows", () => {
  assert.deepEqual(buildSheet([], 4), []);
});

test("gained points are signed so they cannot be read as a total", () => {
  assert.equal(formatGained(12), "+12");
  assert.equal(formatGained(0), "0");
  assert.equal(formatGained(-100), "−100");
});

test("spades hand deltas include the bag penalty in the hand that triggers it", () => {
  // Six bags a hand for team one: the second hand takes them to twelve.
  const six = { ...blankTeamHand(), bid: "4", tricks: "10" };
  const other = { ...blankTeamHand(), bid: "3", tricks: "3" };
  const hands = [
    { ...blankHand(), teams: [six, other] },
    { ...blankHand(), teams: [six, other] },
  ];
  const deltas = handDeltas(hands, 2);

  assert.deepEqual(deltas[0].gained, [46, 30]);
  assert.deepEqual(deltas[0].penalised, [false, false]);
  assert.deepEqual(deltas[1].gained, [46 - 100, 30]);
  assert.deepEqual(deltas[1].penalised, [true, false]);

  // The sheet must land on exactly what the standings show.
  const rows = buildSheet(
    deltas.map((delta) => delta.gained),
    2,
  );
  assert.deepEqual(
    rows.at(-1)?.totals,
    runningTotals(hands, 2).map((team) => team.score),
  );
});
