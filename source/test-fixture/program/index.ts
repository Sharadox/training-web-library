import type { Exercise } from "@sharadox/training-web-library/exercise/type";
import type { Program, Session } from "@sharadox/training-web-library/program/type";

const text = (en: string) => ({ en, pt: en });

/** A push session: a warm-up circuit and straight main sets, `push-up` appearing in both. */
export const PUSH: Session = {
  identifier: "push-a",
  kind: "push",
  title: text("Push A"),
  description: text("Push day."),
  startsAt: "05:00",
  minutes: 40,
  blocks: [
    {
      identifier: "warm-up",
      title: text("Warm-Up"),
      description: text("Warm up."),
      format: "circuit",
      items: [
        { exercise: "arm-circle", dose: { sets: 1, amount: 10, rest: 0 } },
        { exercise: "push-up", dose: { sets: 1, amount: 5, rest: 0 } },
      ],
    },
    {
      identifier: "main",
      title: text("Main"),
      description: text("Main sets."),
      format: "straight",
      items: [
        {
          exercise: "push-up",
          dose: { base: { sets: 3, amount: [8, 12], rest: 90, reserve: 2 }, deload: { sets: 2, amount: 8, rest: 90 } },
        },
        { exercise: "plank", dose: { default: { sets: 2, amount: 30, rest: 60 } } },
      ],
    },
  ],
};

/** A walk–run session: a warm-up walk (not counted as running) and the intervals. */
export const RUN: Session = {
  identifier: "run-a",
  kind: "run",
  title: text("Run A"),
  description: text("Walk–run."),
  startsAt: "05:45",
  minutes: 30,
  blocks: [
    {
      identifier: "main",
      title: text("Main"),
      description: text("Run."),
      format: "straight",
      items: [
        { exercise: "brisk-walk", dose: { sets: 1, amount: 5, rest: 0 } },
        {
          exercise: "walk-run",
          dose: {
            base: { sets: 1, amount: [20, 25], rest: 0, runShare: 0.5 },
            deload: { sets: 1, amount: 15, rest: 0, runShare: 0.4 },
          },
        },
        { exercise: "stride", dose: { sets: 4, amount: 100, rest: 60 } },
      ],
    },
  ],
};

export const PULL: Session = {
  identifier: "pull-a",
  kind: "pull",
  title: text("Pull A"),
  description: text("Pull day."),
  startsAt: "05:00",
  minutes: 35,
  blocks: [
    {
      identifier: "main",
      title: text("Main"),
      description: text("Main sets."),
      format: "straight",
      items: [{ exercise: "table-row", dose: { sets: 3, amount: 10, rest: 90 } }],
    },
  ],
};

export const REST: Session = {
  identifier: "rest",
  kind: "rest",
  title: text("Rest"),
  description: text("Rest."),
  startsAt: "05:00",
  minutes: 0,
  blocks: [],
};

/** Monday push and run, Wednesday pull, Thursday run, Sunday rest; the other days have nothing. */
export const PROGRAM: Program = {
  identifier: "test",
  title: text("Test"),
  description: text("A test program."),
  phases: [
    { identifier: "base", title: text("Base"), description: text("Base."), weeks: [1, 3], deload: false },
    { identifier: "deload", title: text("Deload"), description: text("Deload."), weeks: [4, 4], deload: true },
  ],
  week: [
    { weekday: 1, title: text("Monday"), sessions: [PUSH, RUN] },
    { weekday: 3, title: text("Wednesday"), sessions: [PULL] },
    { weekday: 4, title: text("Thursday"), sessions: [RUN] },
    { weekday: 7, title: text("Sunday"), sessions: [REST] },
  ],
};

const exercise = (identifier: string, category: Exercise["category"], measure: Exercise["measure"]) =>
  ({ identifier, category, measure }) as Exercise;

/** Just enough of each exercise for the running sums. */
export const EXERCISES: readonly Exercise[] = [
  exercise("arm-circle", "warm-up", "repetitions"),
  exercise("push-up", "push", "repetitions"),
  exercise("plank", "core", "seconds"),
  exercise("table-row", "pull", "repetitions"),
  exercise("brisk-walk", "warm-up", "minutes"),
  exercise("walk-run", "cardio", "minutes"),
  exercise("stride", "cardio", "meters"),
];

/** The program starts on a Monday. */
export const START = "2026-12-28";
