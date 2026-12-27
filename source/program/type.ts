import type { Translated } from "@sharadox/internationalization-web-library/locale/type";

/** What a session is. Push, pull and legs are the strength days; the rest are their companions. */
export type SessionKind = "push" | "pull" | "legs" | "run" | "mobility" | "rest";

/** A number per phase of the program, or one number for every phase. */
export type PerPhase<Value> = Value | Readonly<Record<string, Value>>;

/** How much of one exercise, in one phase: sets of repetitions, seconds, minutes or meters, and the rest between. */
export type Dose = {
  sets: number;
  /** Repetitions, seconds, minutes or meters per set (the exercise's measure); a range as [low, high]. */
  amount: number | readonly [number, number];
  /** Seconds of rest after each set. */
  rest: number;
  /** Effort, as repetitions kept in reserve (2 = could do two more); omitted for mobility and easy cardio. */
  reserve?: number;
  /** For running: the share of the time spent running (the rest walking), 0–1. */
  runShare?: number;
};

/** One exercise in a session, with its dose per phase. */
export type Prescription<Locale extends string = string> = {
  exercise: string;
  dose: PerPhase<Dose>;
  /** A note for this place (a tempo, a cue), when the exercise's own text isn't enough. */
  note?: Translated<Locale>;
};

/** A part of a session (Warm-Up, Main, Finisher, Cool-Down), done in order. */
export type Block<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  description: Translated<Locale>;
  /** Straight sets (one exercise's sets, then the next) or a circuit (one set of each, round after round). */
  format: "straight" | "circuit";
  items: readonly Prescription<Locale>[];
};

/** One session of the week. */
export type Session<Locale extends string = string> = {
  identifier: string;
  kind: SessionKind;
  title: Translated<Locale>;
  description: Translated<Locale>;
  /** Local time it starts, `hh:mm`. */
  startsAt: string;
  /** About how long it takes, in minutes. */
  minutes: number;
  blocks: readonly Block<Locale>[];
};

/** A day of the week (1 Monday … 7 Sunday) and its sessions, in order. */
export type ProgramDay<Locale extends string = string> = {
  weekday: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  title: Translated<Locale>;
  sessions: readonly Session<Locale>[];
};

/** A stretch of weeks with one goal; a deload phase lowers every dose. */
export type Phase<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  description: Translated<Locale>;
  /** Weeks of the program, counted from 1, both included. */
  weeks: readonly [number, number];
  deload: boolean;
};

/** A whole program: the weekly template and its phases, repeated from the first phase after the last. */
export type Program<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  description: Translated<Locale>;
  phases: readonly Phase<Locale>[];
  week: readonly ProgramDay<Locale>[];
};
