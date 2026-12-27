/** Sets done out of the sets planned. */
export type SetCount = { done: number; total: number };

/** How far a session is: overall, per exercise identifier and per block identifier. */
export type SessionProgress = SetCount & {
  exercise: Readonly<Record<string, SetCount>>;
  block: Readonly<Record<string, SetCount>>;
};
