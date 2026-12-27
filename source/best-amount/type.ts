/** The most done in one set of an exercise on one date. */
export type DateAmount = {
  date: string;
  /** Repetitions, seconds, minutes or meters (the exercise's measure). */
  amount: number;
  /** True when it beats every earlier date. */
  best: boolean;
};
