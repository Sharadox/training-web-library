/** One week of a running ramp, checked against the previous week that wasn't a deload. */
export type RampCheckWeek = {
  /** The week, from 1 (its place in the list). */
  week: number;
  minutes: number;
  /** Minutes over the reference week's minutes; null for the first week or after a week without running. */
  ratio: number | null;
  /** True when the week rises more than 10% over the reference week. */
  flagged: boolean;
};
