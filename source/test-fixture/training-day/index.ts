import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

const done = (count: number) => Array.from({ length: count }, () => ({ done: true }));

/**
 * Two weeks of the test program from 2026-12-28 (a Monday): everything done in the first week; in the second, the
 * Monday run was missed. 2027-01-02 (a Saturday, nothing planned) has an extra session that counts for nothing.
 */
export const DAYS: readonly TrainingDay[] = [
  {
    date: "2026-12-28",
    sessions: {
      "push-a": {
        done: true,
        effort: 6,
        sets: { "push-up": [{ done: true }, { done: true, amount: 12 }, { done: true }, { done: true }] },
      },
      "run-a": { done: true, effort: 4, sets: {} },
    },
    runs: [{ meters: 3000, seconds: 1200, walkSeconds: 300 }],
  },
  { date: "2026-12-30", sessions: { "pull-a": { done: false, pain: 3, sets: { "table-row": done(3) } } }, runs: [] },
  { date: "2026-12-31", sessions: { "run-a": { done: true, sets: {} } }, runs: [{ meters: 2000, seconds: 900 }] },
  { date: "2027-01-02", sessions: { "push-a": { done: true, effort: 9, sets: {} } }, runs: [] },
  {
    date: "2027-01-04",
    sessions: {
      "push-a": {
        done: true,
        effort: 7,
        pain: 5,
        sets: {
          "push-up": [
            { done: true },
            { done: true, amount: 10 },
            { done: true, amount: 13 },
            { done: false, amount: 20 },
          ],
        },
      },
      "run-a": { done: false, sets: {} },
      unknown: { done: true, effort: 8, sets: { "push-up": [{ done: true, amount: 50 }] } },
    },
    runs: [],
  },
  { date: "2027-01-06", sessions: { "pull-a": { done: true, sets: {} } }, runs: [] },
  {
    date: "2027-01-07",
    sessions: { "run-a": { done: true, sets: {} } },
    runs: [{ meters: 4000, seconds: 1500, walkSeconds: 600 }],
  },
];
