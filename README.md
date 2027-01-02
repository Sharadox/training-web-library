# @sharadox/training-web-library

Zero-equipment training programs: the types of exercises, sessions, phases and records; an animated drawing of
every movement (`MovementFigure`); the program calendar (which phase, which sessions, which dose); a running ramp
checked against a cautious weekly ceiling; checklist progress; and training statistics (streak, sessions per week,
completion, runs, progression, pain, load). Generic and unbranded: a program's content lives in the site's own
library.

Every function is pure: dates are `yyyy-mm-dd` strings read without a clock or a time zone, and "today" is always
an argument, so the same records give the same numbers on the server, in the browser and in tests.

## Install

```sh
pnpm add @sharadox/training-web-library
```

React (19 or later) is an optional peer dependency, needed only for `movement-figure` and its pieces.

## Types (the contract)

| Path                   | Types                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `exercise/type`        | `Exercise`, `ExerciseVariation`, `ExerciseCategory`, `Quality`, `Muscle`, `Equipment`, `Measure`        |
| `movement-figure/type` | `MovementFigure`, `Pose`, `Limb`, `Leg`, `Prop`, `Joint`, `MovementFigureProperties`                    |
| `program/type`         | `Program`, `Phase`, `ProgramDay`, `Session`, `SessionKind`, `Block`, `Prescription`, `Dose`, `PerPhase` |
| `training-record/type` | `TrainingDay`, `SessionRecord`, `SetRecord`, `RunRecord`                                                |

Texts are `Translated<Locale>` from `@sharadox/internationalization-web-library/locale/type` (`{ en, pt }`).

## Movement figures

### The angle convention

A figure is seen from the side and built from joint angles by forward kinematics, so its limbs keep their length
while it moves.

- Angles are in **degrees from straight down** (0), **counterclockwise when the figure faces right**: 90 points
  forward (toward the face), 180 straight up, -90 backward. Facing left mirrors everything around the hip.
- Every angle is **absolute** (from the vertical), not relative to the parent segment. A segment of length L at
  angle a goes from (x, y) to (x + L·sin a, y + L·cos a) facing right.
- `torso` goes from the hip to the shoulders (180 upright); `head` from the shoulders through the neck to the
  head's center (180 upright); each arm's `upper` from the shoulder, `lower` from the elbow; each leg's `upper`
  (thigh) from the hip, `lower` (shin) from the knee, `foot` from the ankle (90 flat, toes forward).
- The drawing is 100 × 100, y grows downward, and **the floor is at y 90**.

### Segment lengths and the standing height (`segment-length`)

| Segment                                    | Length |
| ------------------------------------------ | ------ |
| torso (hip to shoulders)                   | 26     |
| neck (shoulders to the bottom of the head) | 3      |
| head radius                                | 5      |
| upper arm                                  | 13     |
| forearm                                    | 12     |
| thigh                                      | 18     |
| shin                                       | 18     |
| foot (ankle to toes)                       | 6      |

`STANDING_HIP_HEIGHT` is **54**: with the hip at y 54 and both legs straight down, the ankles touch the floor
(y 90). Standing, the shoulders are at y 28, the head's center at y 20 and its top at y 15, the hands (arms down)
at y 53. For any other position, place the hip so the lowest point sits on y 90: `posePoint` gives every joint to
check it.

```ts
import { SEGMENT_LENGTH, STANDING_HIP_HEIGHT } from "@sharadox/training-web-library/segment-length";
```

### `MovementFigure` (`movement-figure`)

```tsx
import { MovementFigure } from "@sharadox/training-web-library/movement-figure";

<MovementFigure figure={exercise.figure} title={exercise.title[locale]} className={styles.figure} />;
```

- Plays the poses in order and back to the first, every move easing in and out, with SMIL `<animate>` on one path
  per limb and on the head: no script runs for the motion, and it plays in server-rendered markup.
- Near limbs in `currentColor`, far limbs and props in the softer tone: `--middleground` when the page sets it,
  else the foreground at 45%. Highlighted joints are soft dots that move with the figure.
- `role="img"`, named by its `<title>` (the `title` property).
- Visitors who prefer reduced motion (`prefers-reduced-motion: reduce`), or `animated={false}`, see the key poses
  still, side by side in one wider drawing (viewBox width 100 × poses) with a small arrow between them;
  `animated={true}` forces the motion. A figure with one pose (a hold) is always still.
- The server always renders the moving version, the same markup every time; the browser switches to the still one
  right after hydrating when the visitor prefers it.

Props (drawn behind the figure, all in the softer tone): `floor`, `wall` (x), `door` (x: its edge and handle),
`table` (x, width, height), `chair` (x: seat 14 wide at y 70, back behind the figure), `step` (x, width, height),
`towel` (from the near hand, moving with it, to a point) and `path` (a dashed arrow, where the body travels).

### The pure helpers (for authors of poses and their tests)

| Path               | Export                         | What it does                                                                         |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------------------ |
| `pose-point`       | `posePoint(pose, facing)`      | Every joint's `{ x, y }`: the contract's `Joint`s plus far shoulder, far elbow, toes |
| `pose-interpolate` | `poseInterpolate(from, to, t)` | The pose a share `t` of the way (angles and hip in a straight line, never wrapped)   |
| `figure-frame`     | `figureFrame(figure, time)`    | The pose at `time` 0–1 of a repetition (eased; one pose is a hold)                   |
| `figure-path`      | `figurePath(points)`           | SVG path data per limb (same commands for every pose) and the head's center          |
| `drawing-number`   | `drawingNumber(value)`         | A coordinate as text, two decimals, never `-0`                                       |
| `figure-tone`      | `SOFT_TONE`                    | The softer tone's CSS value                                                          |
| `figure-prop`      | `FigureProp`                   | One prop, inside the figure's SVG                                                    |
| `animated-path`    | `AnimatedPath`                 | A path animated through frames with SMIL                                             |
| `animated-circle`  | `AnimatedCircle`               | A circle animated through centers with SMIL                                          |
| `reduced-motion`   | `useReducedMotion()`           | The visitor's reduced motion preference (false on the server)                        |

```ts
import { posePoint } from "@sharadox/training-web-library/pose-point";

const point = posePoint(exercise.figure.poses[0], exercise.figure.facing);
expect(Math.max(point["near-ankle"].y, point["near-toe"].y)).toBeCloseTo(90, 0); // on the floor
```

## The program calendar

| Path                                                | Export                                                                             | What it does                                                                                       |
| --------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `program-week`                                      | `programWeek(startDate, date)`                                                     | The program week, from 1: Monday-to-Sunday weeks, week 1 holds the start date (earlier: 0 or less) |
| `program-phase`                                     | `programPhase(program, week)`                                                      | The phase of a week; after the last phase the program starts over (throws on a gap)                |
| `sessions-on`                                       | `sessionsOn(program, date, startDate)`                                             | The sessions of a date's weekday (none before the start)                                           |
| `dose-for`                                          | `doseFor(prescription, phase)`                                                     | A `PerPhase` dose resolved: the one dose, the phase's, else `default` (throws otherwise)           |
| `session-set`                                       | `sessionSets(session, record, phase)`                                              | Every set in order with its block, dose and record                                                 |
| `session-set-count`                                 | `sessionSetCount(session, phase)`                                                  | How many sets a session has in a phase                                                             |
| `session-progress`                                  | `sessionProgress(session, record, phase)`, `isSessionDone(session, record, phase)` | Sets done of total, per exercise and per block; done when marked or every set done                 |
| `day-plan`                                          | `dayPlan(program, startDate, date, byDate)`                                        | A date's planned sessions (rest left out) and whether each was done                                |
| `day-number`, `day-date`, `day-weekday`, `iso-week` | `dayNumber`, `dayDate`, `dayWeekday`, `isoWeek`                                    | Calendar arithmetic without time zones                                                             |

```ts
const week = programWeek(startDate, today);
const phase = programPhase(program, week);
for (const session of sessionsOn(program, today, startDate)) {
  const { done, total } = sessionProgress(session, day?.sessions[session.identifier], phase);
}
```

A `SessionRecord` keeps one list of sets per exercise: an exercise that appears twice in a session (a few
push-ups in the warm-up, then the main sets) takes its first appearance's sets first.

## The running ramp

```ts
import { rampCheck } from "@sharadox/training-web-library/ramp-check";
import { runningRamp } from "@sharadox/training-web-library/running-ramp";

const flagged = rampCheck(runningRamp(program, exercises, 16)).filter((week) => week.flagged);
```

- `runningRamp(program, exercises, weekCount)` gives each week's planned **running** minutes: in every `run`
  session, the prescriptions of `cardio` exercises measured in `minutes`, as sets × minutes (the top of a range) ×
  `runShare` (1 when omitted). Warm-up walks and distances (meters) are left out.
- `rampCheck(weeks)` compares each week with the previous week that was **not a deload** and flags rises above
  10% (`ratio` is null for the first week or after a week without running).

**The evidence, honestly.** The "10% rule" is a cautious ceiling, not a proven threshold. In a randomized trial of
novice runners, Buist and others (2008) found no fewer injuries with a 10%-per-week program than with a standard
one; in a cohort of novice runners, Nielsen and others (2014) found more injuries after rises above 30% over two
weeks. A program for knees that hurt easily stays well under that, and 10% is a simple line to keep, with deloads
in between.

- Buist I, et al. "No effect of a graded training program on the number of running-related injuries in novice
  runners: a randomized controlled trial." _American Journal of Sports Medicine_ 36(1), 2008.
- Nielsen RO, et al. "Excessive progression in weekly running distance and risk of running-related injuries: an
  association which varies according to type of injury." _Journal of Orthopaedic & Sports Physical Therapy_ 44(10), 2014.

## Training statistics

All take the `TrainingDay` records (any order) and give plain data, oldest first.

| Path                | Export                                             | What it gives                                                                                                                     |
| ------------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `streak`            | `streak(days, program, startDate, today)`          | Training days in a row with every planned session done; rest days neither count nor break it; today not done yet doesn't break it |
| `sessions-per-week` | `sessionsPerWeek(days, program, startDate, today)` | Per ISO week, from the start's week to today's: `{ week, done, planned }` (the whole week planned)                                |
| `completion-rate`   | `completionRate(days, program, startDate, today)`  | Share of planned sessions done (today's count once done); null when none yet                                                      |
| `run-totals`        | `runTotals(days)`                                  | Per ISO week with runs: `{ week, runs, meters, seconds, walkSeconds, pace }` (pace in seconds per km)                             |
| `best-amount`       | `bestAmount(days, program, startDate, exercise)`   | Per date: the most done in one set (typed, else the plan's low end), `best` when it beats every earlier date                      |
| `pain-flags`        | `painFlags(days, minimum = 4)`                     | `{ date, session, pain }` for sessions with pain from 4                                                                           |
| `weekly-load`       | `weeklyLoad(days, program)`                        | Per ISO week: rated sessions and their load, effort × minutes (session-RPE, Foster and others, 2001)                              |

```ts
streak(days, program, "2026-12-28", "2027-01-08"); // 2
runTotals(days)[0]; // { week: "2026-W53", runs: 2, meters: 5000, seconds: 2100, walkSeconds: 300, pace: 420 }
```

- Foster C, et al. "A new approach to monitoring exercise training." _Journal of Strength and Conditioning
  Research_ 15(1), 2001.

## License

Sharadox Open Source License (Licença de Código Aberto Sharadox): see [LICENSE.md](LICENSE.md).
