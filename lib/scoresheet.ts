/**
 * The score sheet: what each round was worth and the total it brought each
 * player to.
 *
 * Both numbers are kept per round on purpose. Two people keeping score can
 * disagree on a total without knowing where they diverged; with the points
 * gained beside the total so far, the first row that differs is the mistake.
 */

export type SheetRow = {
  /** Position of the round in the game, so a row can be reopened for editing. */
  index: number;
  /** Points each column gained (or lost) in this round alone. */
  gained: number[];
  /** Each column's total after this round. */
  totals: number[];
  /** Optional short remark per column, e.g. a bag penalty or a phase laid down. */
  notes?: (string | null)[];
};

/**
 * Turn per-round points into sheet rows with running totals.
 *
 * A null round has not been recorded -- fixed-length games can be scored out of
 * order -- so it produces no row and adds nothing to the totals after it.
 */
export function buildSheet(
  rounds: (number[] | null)[],
  columnCount: number,
  notes?: ((string | null)[] | null | undefined)[],
): SheetRow[] {
  const running = Array.from({ length: columnCount }, () => 0);
  const rows: SheetRow[] = [];

  rounds.forEach((round, index) => {
    if (!round) return;
    const gained = running.map((_, column) => round[column] ?? 0);
    gained.forEach((points, column) => {
      running[column] += points;
    });
    const rowNotes = notes?.[index];
    rows.push({
      index,
      gained,
      totals: [...running],
      ...(rowNotes ? { notes: rowNotes } : {}),
    });
  });

  return rows;
}

/** "+12", "−5", "0" -- signed so a gain is never mistaken for a total. */
export function formatGained(points: number): string {
  if (points > 0) return `+${points}`;
  if (points < 0) return `−${Math.abs(points)}`;
  return "0";
}
