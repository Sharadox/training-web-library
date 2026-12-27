import type { RampCheckWeek } from "@sharadox/training-web-library/ramp-check/type";

/** The most a week may rise over the previous normal week: 10%, a cautious ceiling (see the README's evidence notes). */
const CEILING = 1.1;

/**
 * Checks a running ramp week by week: each week is compared with the previous week that was not a deload (a lighter
 * week is a pause, not a new base), and flagged when it rises more than 10%. The 10% figure is a cautious ceiling
 * for knees that hurt easily, not a proven threshold: Buist and others (2008) found no fewer injuries with it than
 * with a standard program, while Nielsen and others (2014) linked rises above 30% over two weeks with more injuries.
 *
 * @example
 * rampCheck([{ minutes: 20, deload: false }, { minutes: 25, deload: false }])[1]; // { week: 2, minutes: 25, ratio: 1.25, flagged: true }
 */
export function rampCheck(weeks: readonly { minutes: number; deload: boolean }[]): RampCheckWeek[] {
  let reference: number | undefined;
  return weeks.map(({ minutes, deload }, index) => {
    const ratio = reference ? minutes / reference : null;
    const flagged = ratio !== null && minutes > (reference as number) * CEILING + 1e-9;
    if (!deload) reference = minutes;
    return { week: index + 1, minutes, ratio, flagged };
  });
}
