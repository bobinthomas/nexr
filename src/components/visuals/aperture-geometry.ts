/** Iris blade placement. openness 0 = closed, 1 = fully open (clamped). */
export function bladeTransform(index: number, blades: number, openness: number): { rotate: number; translate: number } {
  const o = Math.min(1, Math.max(0, openness));
  return { rotate: (index * 360) / blades + o * 30, translate: o * 120 };
}

export const bladeAttr = (index: number, blades: number, openness: number) => {
  const { rotate, translate } = bladeTransform(index, blades, openness);
  return `rotate(${rotate.toFixed(2)}) translate(0 ${(-translate).toFixed(2)})`;
};
