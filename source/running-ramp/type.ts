/** The running planned for one program week. */
export type RunningWeek = {
  /** The program week, from 1. */
  week: number;
  /** The phase's identifier. */
  phase: string;
  deload: boolean;
  /** Minutes of actual running (walking breaks left out). */
  minutes: number;
};
