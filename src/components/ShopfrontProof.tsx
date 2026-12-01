// The Shopfront Proof — the home page's signature. A real (stock) photograph
// of an empty shopfront with a sign drawn onto it for a fictional shop; the
// visitor tries a fascia, lighting, the glass, the door and an A-board, the
// colours, the lettering and their own words, by day and by night, then
// "Ask for a quote with this" opens the request with those choices filled in
// (src/site/mockup.ts). It is a plain GET form, so it reaches the request
// page without JavaScript too. A sketch to compare ideas, and it says so.
import { useState, type CSSProperties } from 'react';
import { useHref, useSite } from '../site/context';
import { COLOURS, FASCIAS, type ColourId, type FasciaId, type StyleId, type WindowId, MOCKUP_SERVICE, STYLES, WINDOWS, WORDING_MAX, defaultState, describe, letterSize, type MockupState } from '../site/mockup';
import { capWidth, text } from '../site/model';
import { BundledPicture } from './Picture';

/** The photograph with the sign drawn on it. Decorative: the desk's summary says the same in words. */
export function Stage({ state, night, sample, secondLine, caption, bare = false, priority = true, sizes = '(min-width: 64em) 58vw, 100vw' }: { state: MockupState; night: boolean; sample: string; secondLine: string; caption?: string; bare?: boolean; priority?: boolean; sizes?: string }) {
  const words = (state.wording.trim() || sample).toUpperCase();
  const colour = COLOURS.find((c) => c.id === state.colour) ?? COLOURS[0]!;
  const style = {
    '--letter-size': `${letterSize(capWidth(words), state.style)}cqi`,
    '--ground': colour.ground,
    '--letters': colour.letters,
  } as CSSProperties;
  return (
    <figure
      className="stage"
      data-fascia={state.fascia}
      data-window={state.window}
      data-door={state.door ? 'on' : 'off'}
      data-aboard={state.aboard ? 'on' : 'off'}
      data-colour={state.colour}
      data-style={state.style}
      data-night={night ? 'on' : 'off'}
      style={style}
    >
      <div className="stage-frame">
        <BundledPicture id="storefront" sizes={sizes} priority={priority} className="stage-photo" alt="" />
        <div className="stage-art" aria-hidden="true">
          <span className="stage-glow stage-glow--left" />
          <span className="stage-glow stage-glow--right" />
          <span className="sign">
            <span className="sign-trough" />
            <span className="sign-words">{words}</span>
          </span>
          <span className="pane pane--left">
            <span className="pane-band">{secondLine}</span>
            <span className="pane-letters">
              <span className="pane-name">{words}</span>
              <span className="pane-line">{secondLine}</span>
            </span>
          </span>
          <span className="pane pane--right">
            <span className="pane-band" />
          </span>
          <span className="door-vinyl">
            <span className="door-vinyl-name">{words}</span>
            <span>Open</span>
            <span>Tue – Sat</span>
          </span>
          <span className="aboard">
            <span className="aboard-name">{words}</span>
            <span className="aboard-line">Come in</span>
            <span className="aboard-arrow">→</span>
          </span>
        </div>
      </div>
      {bare ? null : (
        <figcaption className="stage-caption">
          <span className="stage-tag">Visual · stock photograph · fictional name</span>
          {caption ? <span className="stage-disclaimer">{caption}</span> : null}
        </figcaption>
      )}
    </figure>
  );
}

function Choice({ name, value, checked, onChange, children, swatch }: { name: string; value: string; checked: boolean; onChange: () => void; children: string; swatch?: { ground: string; letters: string } }) {
  return (
    <label className={`chip${swatch ? ' chip--swatch' : ''}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      {swatch ? <span className="chip-swatch" aria-hidden="true" style={{ '--ground': swatch.ground, '--letters': swatch.letters } as CSSProperties} /> : null}
      <span className="chip-label">{children}</span>
    </label>
  );
}

/** The control desk: every choice is a native radio, checkbox or text field (keyboard and screen-reader friendly). */
export function Desk({ state, set, night, setNight }: { state: MockupState; set: (s: MockupState) => void; night: boolean; setNight: (on: boolean) => void }) {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const fascia = FASCIAS.find((f) => f.id === state.fascia)!;
  const notes = [text(v, `mockup.note.${state.fascia}`), text(v, `mockup.note.${state.window}`)].filter(Boolean);
  const sample = text(v, 'mockup.wording') || 'Fennel & Fig';
  return (
    <form className="desk" action={href('/quote/')} method="get" aria-labelledby="desk-title">
      <span className="desk-mark desk-mark--tl" aria-hidden="true" />
      <span className="desk-mark desk-mark--tr" aria-hidden="true" />
      <div className="desk-head">
        <h2 id="desk-title" className="desk-title">
          {text(v, 'mockup.title') || 'Try a sign on a shopfront'}
        </h2>
        {text(v, 'mockup.intro') ? <p className="desk-intro">{text(v, 'mockup.intro')}</p> : null}
      </div>
      <input type="hidden" name="service" value={MOCKUP_SERVICE} />
      <div className="desk-controls">
        <fieldset className="desk-group desk-group--fascia">
          <legend>Fascia</legend>
          <div className="chips">
            {FASCIAS.map((f) => (
              <Choice key={f.id} name="fascia" value={f.id} checked={state.fascia === f.id} onChange={() => set({ ...state, fascia: f.id })}>
                {f.label}
              </Choice>
            ))}
          </div>
        </fieldset>
        <fieldset className="desk-group">
          <legend>Window</legend>
          <div className="chips">
            {WINDOWS.map((w) => (
              <Choice key={w.id} name="window" value={w.id} checked={state.window === w.id} onChange={() => set({ ...state, window: w.id })}>
                {w.label}
              </Choice>
            ))}
          </div>
        </fieldset>
        <fieldset className="desk-group">
          <legend>Extras</legend>
          <div className="chips">
            <label className="chip">
              <input type="checkbox" name="door" value="1" checked={state.door} onChange={(e) => set({ ...state, door: e.target.checked })} />
              <span className="chip-label">Door vinyl</span>
            </label>
            <label className="chip">
              <input type="checkbox" name="aboard" value="1" checked={state.aboard} onChange={(e) => set({ ...state, aboard: e.target.checked })} />
              <span className="chip-label">A-board</span>
            </label>
          </div>
        </fieldset>
        <fieldset className="desk-group desk-group--colour">
          <legend>Colours</legend>
          <div className="chips">
            {COLOURS.map((c) => (
              <Choice key={c.id} name="colour" value={c.id} checked={state.colour === c.id} onChange={() => set({ ...state, colour: c.id })} swatch={c}>
                {c.label}
              </Choice>
            ))}
          </div>
        </fieldset>
        <fieldset className="desk-group">
          <legend>Lettering</legend>
          <div className="chips">
            {STYLES.map((s) => (
              <Choice key={s.id} name="style" value={s.id} checked={state.style === s.id} onChange={() => set({ ...state, style: s.id })}>
                {s.label}
              </Choice>
            ))}
          </div>
        </fieldset>
        <div className="desk-group desk-group--words">
          <label className="desk-label" htmlFor="proof-wording">
            Your words <span className="optional">(optional)</span>
          </label>
          <input id="proof-wording" className="input desk-input" name="wording" type="text" maxLength={WORDING_MAX} autoComplete="organization" placeholder={sample} value={state.wording} onChange={(e) => set({ ...state, wording: e.target.value })} />
        </div>
        <div className="desk-group desk-group--light js-only">
          <span className="desk-label" aria-hidden="true">
            Light
          </span>
          <button type="button" className="night-toggle" aria-pressed={night} onClick={() => setNight(!night)}>
            <span className="night-toggle-track" aria-hidden="true">
              <span className="night-toggle-knob" />
            </span>
            Night view
          </button>
        </div>
      </div>
      <div className="desk-foot">
        <div className="desk-notes">
          <p className="desk-summary" aria-live="polite">
            <span className="desk-summary-label">Your sketch: </span>
            {describe(state)}
          </p>
          {notes.map((n, i) => (
            <p key={i} className="desk-note">
              {n}
            </p>
          ))}
          {fascia.lit && text(v, 'mockup.litNote') ? <p className="desk-note desk-note--lit">{text(v, 'mockup.litNote')}</p> : null}
        </div>
        <button type="submit" className="button button--accent button--large desk-send">
          Ask for a quote with this
        </button>
      </div>
    </form>
  );
}

/** The state both halves share (the photograph and the desk). */
export function useProof(): { state: MockupState; set: (s: MockupState) => void; night: boolean; setNight: (on: boolean) => void } {
  const [state, set] = useState<MockupState>(() => defaultState(''));
  const [night, setNight] = useState(false);
  return { state, set, night, setNight };
}

/**
 * A fixed sketch on the same photograph — the shopfront service's picture
 * until the owner uploads one, so the services and the service page show
 * other signs than the home page's.
 */
export function Sketch({ fascia, colour, style, window = 'none', night = false, className = '', priority = false, sizes }: { fascia: FasciaId; colour: ColourId; style: StyleId; window?: WindowId; night?: boolean; className?: string; priority?: boolean; sizes?: string }) {
  const { data } = useSite();
  const state: MockupState = { ...defaultState(''), fascia, colour, style, window, door: true, aboard: false };
  return (
    <div className={`sketch ${className}`.trim()}>
      <Stage state={state} night={night} sample={text(data.values, 'mockup.wording') || 'Fennel & Fig'} secondLine={text(data.values, 'mockup.secondLine')} bare priority={priority} sizes={sizes} />
    </div>
  );
}
