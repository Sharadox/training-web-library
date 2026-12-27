import type { PainFlag } from "@sharadox/training-web-library/pain-flags/type";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

/**
 * The sessions where pain reached `minimum` (4 by default, where the stop guidance shows), oldest first: worth
 * seeing together, to notice a pattern (the same session, the same exercise) early.
 *
 * @example
 * painFlags(days); // [{ date: "2027-01-04", session: "push-a", pain: 5 }]
 */
export function painFlags(days: readonly TrainingDay[], minimum = 4): PainFlag[] {
  return days
    .flatMap((day) =>
      Object.entries(day.sessions).flatMap(([session, record]) =>
        record.pain !== undefined && record.pain >= minimum ? [{ date: day.date, session, pain: record.pain }] : [],
      ),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}
