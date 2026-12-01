// The Shopfront Proof: the choices a visitor can try on the photographed
// shopfront, what each one means in the request form, and the words carried
// into the request. Ids are permanent (they travel in the address:
// /quote/?service=shopfront-signs&fascia=halo&window=frost&door=1…); the
// sign_parts and lighting ids are the niche's (src/site/niche.ts).

export const MOCKUP_SERVICE = 'shopfront-signs';

export type FasciaId = 'painted' | 'trough' | 'halo' | 'lightbox';
export type WindowId = 'none' | 'frost' | 'lettering';
export type ColourId = 'black' | 'green' | 'oxblood' | 'blue' | 'white';
export type StyleId = 'grotesk' | 'condensed' | 'classic';

export const FASCIAS: ReadonlyArray<{ id: FasciaId; label: string; part: 'fascia' | 'letters'; lighting: 'none' | 'external' | 'halo' | 'lightbox'; lit: boolean; words: string }> = [
  { id: 'painted', label: 'Painted panel', part: 'fascia', lighting: 'none', lit: false, words: 'a painted fascia panel' },
  { id: 'trough', label: 'Panel, trough-lit', part: 'fascia', lighting: 'external', lit: true, words: 'a fascia panel lit by a trough light' },
  { id: 'halo', label: 'Built-up letters, halo-lit', part: 'letters', lighting: 'halo', lit: true, words: 'built-up letters, lit from behind' },
  { id: 'lightbox', label: 'Lightbox', part: 'fascia', lighting: 'lightbox', lit: true, words: 'a lightbox' },
];

export const WINDOWS: ReadonlyArray<{ id: WindowId; label: string; words: string | null }> = [
  { id: 'frost', label: 'Frosted band', words: 'a frosted band on the window' },
  { id: 'lettering', label: 'Cut lettering', words: 'cut-vinyl lettering on the window' },
  { id: 'none', label: 'Clear glass', words: null },
];

/** Two-colour schemes: the ground (a panel or a lightbox face) and the letters. Drawing colours on a photograph, beside their names. */
export const COLOURS: ReadonlyArray<{ id: ColourId; label: string; ground: string; letters: string }> = [
  { id: 'black', label: 'Black and gold', ground: '#151515', letters: '#d8b25c' },
  { id: 'green', label: 'Green and cream', ground: '#1f3f30', letters: '#efe2bd' },
  { id: 'oxblood', label: 'Oxblood and cream', ground: '#5e1820', letters: '#f1e4cc' },
  { id: 'blue', label: 'Blue and white', ground: '#1b2f9c', letters: '#ffffff' },
  { id: 'white', label: 'White and black', ground: '#eeece5', letters: '#151515' },
];

/**
 * Lettering styles. `k` is the advance of an average capital (model.ts,
 * capWidth) in each style, as a share of the font size (scripts/measure-fonts.mjs) — the lettering is sized from the number of
 * characters so it fills the fascia the same way at build time and in the
 * browser (no measuring, no reflow).
 */
export const STYLES: ReadonlyArray<{ id: StyleId; label: string; k: number }> = [
  { id: 'classic', label: 'Signwriter’s serif', k: 0.91 },
  { id: 'grotesk', label: 'Wide sans', k: 0.97 },
  { id: 'condensed', label: 'Tall condensed', k: 0.53 },
];

export interface MockupState {
  fascia: FasciaId;
  window: WindowId;
  door: boolean;
  aboard: boolean;
  colour: ColourId;
  style: StyleId;
  wording: string;
}

export const WORDING_MAX = 22;

export const defaultState = (wording: string): MockupState => ({ fascia: 'halo', window: 'frost', door: true, aboard: true, colour: 'black', style: 'classic', wording });

const find = <T extends { id: string }>(list: ReadonlyArray<T>, id: string | null | undefined): T | undefined => list.find((x) => x.id === id);

/** The lettering's font size, in container units of the photograph's width, for `chars` characters. */
export function letterSize(chars: number, style: StyleId): number {
  // `chars` is a width in average capitals (model.ts, capWidth).
  const k = find(STYLES, style)?.k ?? 0.84;
  const fill = 86 / (Math.max(chars, 6) * k);
  return Math.round(Math.min(fill, style === 'condensed' ? 9.2 : 6.6) * 100) / 100;
}

/** The visual, in words — for the summary, screen readers and the request's notes. */
export function describe(s: MockupState): string {
  const fascia = find(FASCIAS, s.fascia)!;
  const parts = [fascia.words, find(WINDOWS, s.window)?.words, s.door ? 'opening hours on the door' : null, s.aboard ? 'an A-board' : null].filter(Boolean) as string[];
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts[0]!;
  return `${list.charAt(0).toUpperCase()}${list.slice(1)}; ${find(COLOURS, s.colour)!.label.toLowerCase()}; ${find(STYLES, s.style)!.label.toLowerCase()} lettering.`;
}

/** What the request form takes from the address the Shopfront Proof opens (null: not from the visual). */
export function fromQuery(q: URLSearchParams): { parts: string[]; lighting: string; notes: string } | null {
  const fascia = find(FASCIAS, q.get('fascia'));
  if (!fascia) return null;
  const window = find(WINDOWS, q.get('window')) ?? WINDOWS[2]!;
  const colour = find(COLOURS, q.get('colour')) ?? COLOURS[0]!;
  const style = find(STYLES, q.get('style')) ?? STYLES[0]!;
  const door = q.get('door') === '1';
  const aboard = q.get('aboard') === '1';
  const wording = (q.get('wording') ?? '').replace(/\s+/g, ' ').trim().slice(0, WORDING_MAX);
  const parts = [fascia.part, window.id !== 'none' ? 'window' : null, door ? 'door' : null, aboard ? 'aboard' : null].filter(Boolean) as string[];
  const state: MockupState = { fascia: fascia.id, window: window.id, door, aboard, colour: colour.id, style: style.id, wording };
  const notes = `From the shopfront visual: ${describe(state)}${wording ? ` Wording: “${wording}”.` : ''}`;
  return { parts, lighting: fascia.lighting, notes };
}
