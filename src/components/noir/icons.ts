/** Build-time helpers for simple-icons (CC0). No client JS. */
import * as si from 'simple-icons';

type SI = { path: string; hex: string };
export const iconData = (name: string) => (si as unknown as Record<string, SI | undefined>)[name];

const lum = (hex: string) => {
  const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const BG = lum('1E2229');
/** Brand colour, or Ivory when the brand colour is under 3:1 on the Charcoal panel. */
export const iconFill = (name: string) => {
  const d = iconData(name);
  if (!d) return '#E9DCCB';
  const l = lum(d.hex);
  return (Math.max(l, BG) + 0.05) / (Math.min(l, BG) + 0.05) >= 3 ? `#${d.hex}` : '#E9DCCB';
};
