import { useMounted, useSite } from '../site/context';
import { text } from '../site/model';
import { Faq, PageHead } from '../components/Blocks';
import { telHref } from '../components/Layout';
import { BundledPicture } from '../components/Picture';
import { QuoteForm, QuoteSkeleton } from '../quote/QuoteForm';

export function QuotePage() {
  const { data, env } = useSite();
  const mounted = useMounted();
  const b = data.business;
  return (
    <>
      <PageHead eyebrow={text(data.values, 'home.primaryCta') || 'Ask for a sign quote'} title="Tell us about the sign" intro="What kind, where it goes, the artwork you have and roughly when — about four minutes. Rough answers are fine: everything is measured before anything is made." />
      <div className="quote-layout">
        <div className="quote-main">
          {mounted && env.engine ? (
            <QuoteForm engine={env.engine} turnstileSiteKey={env.turnstileSiteKey ?? null} />
          ) : (
            <div className="quote-card" aria-busy="true">
              <QuoteSkeleton className="js-only" />
              <p className="js-only visually-hidden" role="status">
                Loading the form…
              </p>
              <div className="nojs-only">
                <p>The request form needs JavaScript, which is switched off in this browser.</p>
                {b.phone || b.email ? (
                  <p>
                    You can ask for a quotation by {b.phone ? <a href={telHref(b.phone)}>phone ({b.phone})</a> : null}
                    {b.phone && b.email ? ' or ' : null}
                    {b.email ? <a href={`mailto:${b.email}`}>email ({b.email})</a> : null}.
                  </p>
                ) : null}
              </div>
            </div>
          )}
        </div>
        <aside className="quote-aside" aria-label="About asking for a quote">
          <section>
            <h2 className="aside-title">A request, not an order</h2>
            <p>Sending this form asks for a quotation. Nothing is made or booked, and you are not agreeing to any work or price.</p>
          </section>
          <section>
            <h2 className="aside-title">What happens next</h2>
            <ol className="next-steps">
              <li>We reply — usually to arrange a visit to measure, or with a question or two first.</li>
              <li>You receive a visual of the sign on your building and a written quotation.</li>
              <li>You decide. Nothing is made until you accept and sign off the proof.</li>
            </ol>
          </section>
          <div className="aside-photo">
            <BundledPicture id="swatches" sizes="(min-width: 64em) 320px, 100vw" />
          </div>
          <section>
            <h2 className="aside-title">Useful, not needed</h2>
            <ul className="aside-list">
              <li>Rough sizes, if you know them.</li>
              <li>Your logo files — send them by email once we reply.</li>
              <li>A straight-on photo of the front or the vehicle, later.</li>
            </ul>
          </section>
          {b.phone || b.email ? (
            <section>
              <h2 className="aside-title">Rather talk?</h2>
              <ul className="plain-list contact-alt">
                {b.phone ? (
                  <li>
                    <a href={telHref(b.phone)}>{b.phone}</a>
                  </li>
                ) : null}
                {b.email ? (
                  <li>
                    <a href={`mailto:${b.email}`}>{b.email}</a>
                  </li>
                ) : null}
              </ul>
            </section>
          ) : null}
        </aside>
      </div>
      <Faq headingId="quote-faq-title" />
    </>
  );
}
