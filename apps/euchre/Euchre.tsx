"use client";

import { useAppState } from "@/lib/useAppState";
import { Button, TextInput, FooterControls } from "@/components/ui";
import { ScoreSheet } from "@/components/scorekeeper/ScoreSheet";
import { buildSheet } from "@/lib/scoresheet";
import {
  blankHand,
  scoreHand,
  handPoints,
  totals,
  isFinished,
  TRICKS_PER_HAND,
  DEFAULT_TARGET,
  type Hand,
} from "./scoring";

/**
 * Euchre scorekeeper, partnership rules.
 *
 * Two teams of two. A hand is entered as what happened -- who chose trump, how
 * many tricks they took, whether it was a loner -- and the app awards the
 * points, so a table that has never played does not need the scoring by heart.
 */

type State = {
  phase: "setup" | "play" | "done";
  /** Four names: [team0 player0, team0 player1, team1 player0, team1 player1]. */
  draftNames: string[];
  draftTarget: string;
  teams: string[][];
  target: number;
  hands: Hand[];
  editIndex: number | null;
  entry: Hand;
};

const INITIAL: State = {
  phase: "setup",
  draftNames: ["", "", "", ""],
  draftTarget: String(DEFAULT_TARGET),
  teams: [],
  target: DEFAULT_TARGET,
  hands: [],
  editIndex: null,
  entry: blankHand(),
};

const teamLabel = (team: string[]) => team.filter(Boolean).join(" & ");

const toTarget = (value: string): number => {
  const parsed = Math.round(Number(value.trim()));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_TARGET;
};

const choiceClass = (selected: boolean) =>
  `flex-1 rounded-lg border px-2 py-2.5 font-display text-[0.9375rem] transition ${
    selected
      ? "border-accent bg-accent font-bold text-on-accent"
      : "border-muted/35 text-muted hover:border-accent/55 hover:text-accent"
  }`;

export default function Euchre() {
  // Keyed "game" rather than "current": the first release stored a different
  // shape under "current", and loading that here would break the page.
  const { state, setState, status, reset } = useAppState<State>("euchre", "game", INITIAL);

  if (status === "loading") {
    return (
      <div className="panel p-6 text-center text-muted" role="status">
        Dealing…
      </div>
    );
  }

  const { phase, teams, hands, entry, editIndex, target } = state;

  const canStart = state.draftNames.every((name) => name.trim());

  const startGame = () =>
    setState((previous) => {
      const clean = previous.draftNames.map((n) => n.trim());
      return {
        ...previous,
        phase: "play",
        teams: [
          [clean[0], clean[1]],
          [clean[2], clean[3]],
        ],
        target: toTarget(previous.draftTarget),
        hands: [],
        editIndex: null,
        entry: blankHand(),
      };
    });

  const updateEntry = (patch: Partial<Hand>) =>
    setState((previous) => ({ ...previous, entry: { ...previous.entry, ...patch } }));

  const saveHand = () =>
    setState((previous) => {
      if (!scoreHand(previous.entry)) return previous;
      const next =
        previous.editIndex !== null
          ? previous.hands.map((hand, i) => (i === previous.editIndex ? previous.entry : hand))
          : [...previous.hands, previous.entry];
      return {
        ...previous,
        hands: next,
        editIndex: null,
        entry: blankHand(),
        phase: isFinished(next, previous.target) ? "done" : "play",
      };
    });

  const editHand = (index: number) =>
    setState((previous) => ({
      ...previous,
      phase: "play",
      editIndex: index,
      entry: previous.hands[index],
    }));

  const cancelEdit = () =>
    setState((previous) => ({
      ...previous,
      editIndex: null,
      entry: blankHand(),
      phase: isFinished(previous.hands, previous.target) ? "done" : "play",
    }));

  const playAgain = () =>
    setState((previous) => ({
      ...previous,
      phase: "play",
      hands: [],
      editIndex: null,
      entry: blankHand(),
    }));

  const teamNames = teams.map(teamLabel);
  const scores = totals(hands);
  const result = scoreHand(entry);
  const sheet = buildSheet(
    hands.map(handPoints),
    2,
    hands.map((hand) => {
      const scored = scoreHand(hand);
      return [0, 1].map((team) =>
        scored && scored.team === team ? scored.label.toLowerCase() : null,
      );
    }),
  );

  const ranked = teamNames
    .map((name, index) => ({ name, score: scores[index] }))
    .sort((a, b) => b.score - a.score); // Highest wins.

  return (
    <div>
      <header className="mb-5 text-center">
        <h1 className="font-display text-2xl font-bold uppercase tracking-[0.18em]">Euchre</h1>
        <p className="mt-1 text-sm text-muted">
          Partnerships · first to {phase === "setup" ? toTarget(state.draftTarget) : target} wins
        </p>
      </header>

      {phase === "setup" && (
        <>
          <div className="panel mb-3 p-4">
            <h2 className="label-caps mb-3">Partnerships</h2>
            {[0, 1].map((teamIndex) => (
              <div key={teamIndex} className="mb-4 last:mb-1">
                <div className="mb-1.5 font-display text-sm tracking-wide text-muted">
                  Team {teamIndex + 1}
                </div>
                <div className="flex gap-2">
                  {[0, 1].map((seat) => {
                    const nameIndex = teamIndex * 2 + seat;
                    return (
                      <TextInput
                        key={seat}
                        value={state.draftNames[nameIndex]}
                        placeholder={seat === 0 ? "Player" : "Partner"}
                        aria-label={`Team ${teamIndex + 1} player ${seat + 1}`}
                        onChange={(event) =>
                          setState((previous) => ({
                            ...previous,
                            draftNames: previous.draftNames.map((n, i) =>
                              i === nameIndex ? event.target.value : n,
                            ),
                          }))
                        }
                      />
                    );
                  })}
                </div>
              </div>
            ))}
            <p className="text-sm text-muted">Partners sit across the table from each other.</p>
          </div>

          <div className="panel mb-3 p-4">
            <h2 className="label-caps mb-3">Play to</h2>
            <TextInput
              type="number"
              inputMode="numeric"
              min="1"
              aria-label="Target score"
              className="text-center font-display text-lg"
              value={state.draftTarget}
              onChange={(event) =>
                setState((previous) => ({ ...previous, draftTarget: event.target.value }))
              }
            />
          </div>

          <Button disabled={!canStart} onClick={startGame}>
            Deal the first hand
          </Button>
          {!canStart && (
            <p className="mt-2.5 text-center text-sm text-muted">
              Name all four players to start.
            </p>
          )}
        </>
      )}

      {(phase === "play" || (phase === "done" && editIndex !== null)) && (
        <>
          <div className="panel mb-3 p-4">
            <div className="flex items-baseline justify-between gap-3">
              <div className="font-display text-xl font-bold tracking-wide">
                {editIndex !== null ? `Editing hand ${editIndex + 1}` : `Hand ${hands.length + 1}`}
              </div>
              {editIndex !== null && (
                <button
                  type="button"
                  className="text-sm text-muted underline underline-offset-2 transition hover:text-accent"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
            <ul className="mt-3">
              {teamNames.map((name, index) => (
                <li
                  key={index}
                  className="flex items-baseline gap-2 border-t border-muted/15 py-2 text-[1.0625rem]"
                >
                  <span className="flex-1">{name}</span>
                  <span className="font-display text-xl font-bold tabular-nums">
                    {scores[index]}
                  </span>
                  <span className="text-[0.8125rem] text-muted">of {target}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel mb-3 p-4">
            <h2 className="label-caps mb-2.5">Who chose trump?</h2>
            <div className="flex gap-2">
              {teamNames.map((name, index) => (
                <button
                  key={index}
                  type="button"
                  aria-pressed={entry.maker === index}
                  onClick={() => updateEntry({ maker: index })}
                  className={choiceClass(entry.maker === index)}
                >
                  {name}
                </button>
              ))}
            </div>

            <h2 className="label-caps mb-2.5 mt-5">
              Tricks {entry.maker !== null ? teamNames[entry.maker] : "they"} took
            </h2>
            <div className="flex gap-1.5">
              {Array.from({ length: TRICKS_PER_HAND + 1 }, (_, count) => (
                <button
                  key={count}
                  type="button"
                  aria-pressed={entry.tricks === count}
                  aria-label={`${count} trick${count === 1 ? "" : "s"}`}
                  onClick={() => updateEntry({ tricks: count })}
                  className={choiceClass(entry.tricks === count)}
                >
                  {count}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={entry.alone}
              onClick={() => updateEntry({ alone: !entry.alone })}
              className={`mt-5 w-full ${choiceClass(entry.alone)}`}
            >
              {entry.alone ? "Went alone" : "Went alone? Tap if so"}
            </button>

            <div className="mt-4 flex items-baseline gap-2 border-t border-muted/15 pt-3">
              {result ? (
                <>
                  <span className="flex-1 text-[0.9375rem]">
                    {teamNames[result.team]}
                    <span className="text-muted"> · {result.label.toLowerCase()}</span>
                  </span>
                  <span className="font-display text-xl font-bold tabular-nums text-accent">
                    +{result.points}
                  </span>
                </>
              ) : (
                <span className="text-sm text-muted/70">
                  Pick who chose trump and how many tricks they took.
                </span>
              )}
            </div>
          </div>

          <Button disabled={!result} onClick={saveHand}>
            {editIndex !== null ? "Update hand" : "Save hand"}
          </Button>

          <ScoreSheet
            noun="Hand"
            columns={teamNames}
            rows={sheet}
            editing={editIndex}
            onEdit={editHand}
            className="mb-3 mt-4"
          />

          <FooterControls status={status} onReset={reset} />
        </>
      )}

      {phase === "done" && editIndex === null && (
        <>
          <div className="panel p-4 pt-6 text-center">
            <div className="text-5xl" aria-hidden="true">
              👑
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-wide">
              {ranked[0]?.name}
            </h2>
            <p className="mb-5 mt-0.5 text-[0.9375rem] text-muted">
              win {ranked[0]?.score} to {ranked[1]?.score}
            </p>
            <ol className="text-left">
              {ranked.map((team, index) => (
                <li
                  key={team.name}
                  className={`flex items-baseline gap-2.5 py-1.5 text-[1.0625rem] ${
                    index === 0 ? "text-accent" : ""
                  }`}
                >
                  <span className="w-[18px] shrink-0 text-[0.8125rem] text-muted">{index + 1}</span>
                  <span className="flex-1">{team.name}</span>
                  <span className="font-display text-lg font-bold tabular-nums">{team.score}</span>
                </li>
              ))}
            </ol>
          </div>

          <Button className="mt-3" onClick={playAgain}>
            Play again — same partnerships
          </Button>
          <Button variant="ghost" className="mt-2" onClick={reset}>
            New players
          </Button>

          <ScoreSheet
            noun="Hand"
            columns={teamNames}
            rows={sheet}
            onEdit={editHand}
            className="mt-3"
          />

          <FooterControls status={status} />
        </>
      )}
    </div>
  );
}
