/** The runs of one ISO week, added up. */
export type WeekRuns = {
  week: string;
  runs: number;
  meters: number;
  seconds: number;
  /** Seconds walked inside the runs. */
  walkSeconds: number;
  /** Average pace, seconds per kilometer (walks included); null without distance. */
  pace: number | null;
};
