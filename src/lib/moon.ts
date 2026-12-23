/** Mean length of a lunar month, in days. */
export const LUNAR_MONTH = 29.530588

/** Part of the moon's disc that is lit on the night of a Hijri day, for a mean month (the night of day 1 is about one day after the new moon). */
export const litPart = (day: number) => (1 - Math.cos((2 * Math.PI * day) / LUNAR_MONTH)) / 2

/** SVG path of the lit part, for a disc of radius `r` centred on 0,0, seen from the northern hemisphere: the right side grows first. */
export function moonPath(day: number, r = 10): string {
  const phase = (day / LUNAR_MONTH) % 1
  const k = Math.cos(2 * Math.PI * phase)
  const waxing = phase < 0.5
  // The lit limb goes from top to bottom; the edge of the shadow, half an ellipse, comes back to the top.
  const back = waxing === (k > 0) ? 0 : 1
  return `M0 ${-r}A${r} ${r} 0 0 ${waxing ? 1 : 0} 0 ${r}A${(Math.abs(k) * r).toFixed(2)} ${r} 0 0 ${back} 0 ${-r}Z`
}
