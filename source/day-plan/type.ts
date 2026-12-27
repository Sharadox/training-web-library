import type { Session } from "@sharadox/training-web-library/program/type";

/** A planned session of a day and whether it was done. */
export type PlannedSession = { session: Session; done: boolean };
