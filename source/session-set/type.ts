import type { Dose } from "@sharadox/training-web-library/program/type";
import type { SetRecord } from "@sharadox/training-web-library/training-record/type";

/** One set of a session, as planned, with what was recorded of it. */
export type SessionSet = {
  /** The block's identifier. */
  block: string;
  /** The exercise's identifier. */
  exercise: string;
  /** The set's place in the exercise's record list (`SessionRecord.sets[exercise][index]`). */
  index: number;
  dose: Dose;
  /** What was recorded of this set, if anything. */
  record?: SetRecord;
};
