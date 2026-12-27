import type { Translated } from "@sharadox/internationalization-web-library/locale/type";
import type { MovementFigure } from "@sharadox/training-web-library/movement-figure/type";

/** The pattern an exercise trains, which decides the day it belongs to. */
export type ExerciseCategory =
  "push" | "pull" | "legs" | "core" | "mobility" | "prehab" | "cardio" | "agility" | "warm-up";

/** What an exercise builds. An exercise usually builds several. */
export type Quality =
  "strength" | "endurance" | "cardio" | "mobility" | "flexibility" | "agility" | "balance" | "power" | "muscle-growth";

/** The muscles, named plainly (each one translated by the application). */
export type Muscle =
  | "chest"
  | "front-shoulder"
  | "side-shoulder"
  | "rear-shoulder"
  | "triceps"
  | "biceps"
  | "forearm"
  | "upper-back"
  | "lats"
  | "lower-back"
  | "abdominals"
  | "obliques"
  | "glutes"
  | "hip-flexors"
  | "adductors"
  | "abductors"
  | "quadriceps"
  | "hamstrings"
  | "calves"
  | "tibialis"
  | "foot"
  | "neck"
  | "heart-and-lungs";

/** What a home exercise needs besides the floor. */
export type Equipment = "floor" | "wall" | "table" | "chair" | "towel" | "door" | "step" | "outdoors";

/** How an exercise is counted: repetitions, seconds held or moving, minutes, or meters. */
export type Measure = "repetitions" | "seconds" | "minutes" | "meters";

/** One exercise with everything needed to do it well and safely. */
export type Exercise<Locale extends string = string> = {
  /** Kebab case, unique in a program (`incline-push-up`). */
  identifier: string;
  title: Translated<Locale>;
  /** One or two sentences: what it is and what it is for. */
  description: Translated<Locale>;
  category: ExerciseCategory;
  qualities: readonly Quality[];
  muscles: { primary: readonly Muscle[]; secondary: readonly Muscle[] };
  equipment: readonly Equipment[];
  measure: Measure;
  /** Done on one side, then the other: the prescription counts each side. */
  perSide: boolean;
  /** How to do it, step by step. */
  steps: readonly Translated<Locale>[];
  /** The usual mistakes, each with its fix. */
  mistakes: readonly Translated<Locale>[];
  /** Breathing, in one sentence. */
  breathing: Translated<Locale>;
  /** Easier versions, the easiest first: identifiers of other exercises, or a plain description. */
  easier: readonly ExerciseVariation<Locale>[];
  /** Harder versions, the nearest first. */
  harder: readonly ExerciseVariation<Locale>[];
  /** How to keep the knees (and ankles) safe in this exercise. */
  kneeNote: Translated<Locale>;
  /** The drawing of the movement. */
  figure: MovementFigure;
};

/** A version of an exercise: another exercise of the program, or a change described in words. */
export type ExerciseVariation<Locale extends string = string> = { exercise: string } | { text: Translated<Locale> };
