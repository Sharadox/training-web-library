/** The training load of one ISO week. */
export type WeekLoad = {
  week: string;
  /** Sessions with an effort rating. */
  sessions: number;
  /** Effort (1–10) × minutes, added up. */
  load: number;
};
