export type Block = [number, number]; // minutes from midnight

export function label(m: number, meridiem = true) {
  const h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")}${meridiem ? (h < 12 ? " AM" : " PM") : ""}`;
}
export const range = ([a, b]: Block) => `${label(a, a < 720 !== b < 720)} – ${label(b)}`;
