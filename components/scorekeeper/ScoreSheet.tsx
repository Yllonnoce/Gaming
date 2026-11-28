"use client";

import { formatGained, type SheetRow } from "@/lib/scoresheet";

/**
 * The round-by-round score sheet shared by every scorekeeper.
 *
 * Each cell shows what that round was worth and, beneath it, the total it
 * brought the player to -- the same two figures a paper score pad carries, so
 * a second scorekeeper can find the exact round where two tallies part ways.
 *
 * Games work out their own per-round points (see `buildSheet`); this component
 * only draws them, so it needs to know nothing about any game's rules.
 */
export function ScoreSheet({
  noun,
  columns,
  rows,
  editing = null,
  onEdit,
  rowLabel,
  className = "mb-3",
}: {
  /** "Round", "Hand", "Hole" -- matches the wording used elsewhere in the game. */
  noun: string;
  /** Player or partnership names, in the same order as each row's figures. */
  columns: string[];
  rows: SheetRow[];
  /** Index of the round currently open for editing, if any. */
  editing?: number | null;
  /** When given, tapping a row reopens that round. */
  onEdit?: (index: number) => void;
  /** Overrides the plain round number, e.g. a domino engine or a wild rank. */
  rowLabel?: (index: number) => string;
  /** Outer spacing; panels above and below differ between the play and final screens. */
  className?: string;
}) {
  if (rows.length === 0) return null;
  const lower = noun.toLowerCase();

  return (
    <div className={`panel p-4 ${className}`}>
      <h2 className="label-caps mb-1">Score sheet{onEdit ? ` — tap a ${lower} to edit` : ""}</h2>
      <p className="mb-2 text-[0.8125rem] text-muted">
        Small figure: points that {lower}. Bold: total so far.
      </p>
      <div className="-mx-1 overflow-x-auto">
        <table className="w-full border-collapse text-right tabular-nums">
          <thead>
            <tr className="border-b border-muted/30">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-well px-1.5 py-1.5 text-left text-[0.8125rem] font-normal text-muted"
              >
                {noun}
              </th>
              {columns.map((name, column) => (
                <th
                  key={column}
                  scope="col"
                  title={name}
                  className="max-w-28 truncate px-2 py-1.5 text-[0.875rem] font-bold"
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const active = row.index === editing;
              const label = rowLabel ? rowLabel(row.index) : String(row.index + 1);
              return (
                <tr
                  key={row.index}
                  aria-current={active ? "step" : undefined}
                  onClick={onEdit ? () => onEdit(row.index) : undefined}
                  className={`border-b border-muted/15 last:border-b-0 ${
                    onEdit ? "cursor-pointer hover:bg-accent/10" : ""
                  } ${active ? "bg-accent/15" : ""}`}
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-well px-1.5 py-1.5 text-left align-middle font-display text-[0.875rem] font-bold"
                  >
                    {onEdit ? (
                      // No handler of its own: the click bubbles to the row, and
                      // the button is what makes the row reachable by keyboard.
                      <button
                        type="button"
                        aria-label={`Edit ${lower} ${row.index + 1}`}
                        className={`min-w-8 rounded-full border px-2 py-0.5 text-center transition ${
                          active
                            ? "border-accent bg-accent text-on-accent"
                            : "border-accent/55 text-accent"
                        }`}
                      >
                        {label}
                      </button>
                    ) : (
                      label
                    )}
                  </th>
                  {row.totals.map((total, column) => {
                    const note = row.notes?.[column];
                    return (
                      <td key={column} className="px-2 py-1.5 align-top">
                        <div className="text-[0.8125rem] leading-tight text-muted">
                          {formatGained(row.gained[column])}
                        </div>
                        <div className="font-display text-[1.0625rem] font-bold leading-tight">
                          {total}
                        </div>
                        {note && (
                          <div className="whitespace-nowrap text-[0.6875rem] leading-tight text-accent">
                            {note}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
