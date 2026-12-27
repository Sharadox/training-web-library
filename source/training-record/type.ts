/** What was done of one set. */
export type SetRecord = {
  done: boolean;
  /** What was actually done, in the exercise's measure, when it differs from the plan or was typed. */
  amount?: number;
};

/** One session's record on one day. */
export type SessionRecord = {
  /** Sets per exercise identifier, in the order of the prescription's sets. */
  sets: Readonly<Record<string, readonly SetRecord[]>>;
  /** Marked done as a whole (also true when every set is done). */
  done: boolean;
  /** Pain felt, 0 (none) to 10; anything from 4 shows the stop guidance. */
  pain?: number;
  /** How hard it felt, 1–10 (rate of perceived exertion). */
  effort?: number;
  note?: string;
};

/** A run as it went: entered by hand. */
export type RunRecord = {
  meters: number;
  seconds: number;
  /** Minutes walked inside the run (walk–run). */
  walkSeconds?: number;
  note?: string;
};

/** Everything trained on one day (`yyyy-mm-dd`, local). */
export type TrainingDay = {
  date: string;
  sessions: Readonly<Record<string, SessionRecord>>;
  runs: readonly RunRecord[];
};
