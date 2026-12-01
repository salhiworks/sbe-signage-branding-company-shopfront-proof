// Kerb & Kern's colours.
//  - ACCENTS colour buttons and links on primer (#f3f2ee) and concrete
//    (#e7e5df). Each keeps white text readable on it and stays readable as
//    text on primer and on concrete (WCAG AA, 4.5:1 or more; measured ratios
//    beside each: as text on primer / on concrete / white text on the accent).
//    The owner picks one in the dashboard and cannot pick anything else.
//  - On black (the masthead, the totem, the closing band) buttons are the
//    accent with white text, and words that need colour are gold leaf
//    (#d8b25c on #111111: 9.39:1), so no accent ever has to stand on black as
//    text.
//  - The mock-up's board colours (src/site/mockup.ts) are drawing colours on a
//    photograph, beside written labels — never text the visitor must read.

export const ACCENTS = [
  { value: '#1d3fd8', label: 'Vinyl blue' }, // 6.80 / 6.05 / 7.62
  { value: '#bb281d', label: 'Signal red' }, // 5.46 / 4.85 / 6.11
  { value: '#1d5b3e', label: 'Racing green' }, // 7.16 / 6.37 / 8.02
  { value: '#7a1f2b', label: 'Oxblood' }, // 9.11 / 8.10 / 10.20
  { value: '#111111', label: 'Gloss black' }, // 16.86 / 14.99 / 18.88
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.78);
  const dark = `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
  // Black has no darker shade worth the name: lift it instead.
  return value === '#111111' ? '#333333' : dark;
}
