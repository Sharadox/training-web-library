/**
 * A drawing coordinate as text, rounded to two decimals (a hundredth of a unit is far below a pixel), with no
 * trailing zeros and never `-0`, so the same pose always writes the same markup.
 *
 * @example
 * drawingNumber(12.3456); // "12.35"
 */
export function drawingNumber(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return String(rounded === 0 ? 0 : rounded);
}
