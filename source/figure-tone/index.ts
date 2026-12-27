/**
 * The softer tone of a movement figure (its far limbs and props): the CSS custom property `--middleground` when the
 * page sets it, else the foreground (`currentColor`) at 45%.
 *
 * @example
 * <path style={{ stroke: SOFT_TONE }} d="M0 90H100" />
 */
export const SOFT_TONE = "var(--middleground, color-mix(in srgb, currentColor 45%, transparent))";
