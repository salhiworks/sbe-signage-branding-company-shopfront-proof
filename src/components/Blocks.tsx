import { useState, type CSSProperties, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, fitLines, imagePairs, list, monthLabel, paragraphs, plateOf, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';
import { Sketch } from './ShopfrontProof';
import { MOCKUP_SERVICE } from '../site/mockup';

/** The bundled photograph for each of the seven default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  'shopfront-signs': 'storefront',
  'illuminated-signs': 'neon-cloud',
  'window-graphics': 'glass-door',
  'vehicle-graphics': 'wrap-blue',
  'interior-wayfinding': 'floor-arrows',
  'branding-artwork': 'letterpress',
  'boards-banners': 'router',
};

export function ServiceImage({ service, sizes, priority, className, night = false }: { service: Service; sizes: string; priority?: boolean; className?: string; night?: boolean }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} />;
  // The shopfront service's own picture is a sketch on the Shopfront Proof's photograph (another sign than the home page's).
  if (service.slug === MOCKUP_SERVICE) return night ? <Sketch fascia="lightbox" colour="white" style="grotesk" window="lettering" night className={className} priority={priority} sizes={sizes} /> : <Sketch fascia="painted" colour="green" style="condensed" window="lettering" className={className} priority={priority} sizes={sizes} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £450", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  // A whole amount reads as "£450", not "£450.00"; anything else as the engine formats it.
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/**
 * Fitted lettering: a heading set in lines that run edge to edge, each line
 * sized from its number of characters (model.ts, fitLines). `max` caps a line
 * (in hundredths of the heading's width) so a short title does not fill a
 * wall.
 */
export function Fitted({ text: value, as: Tag = 'h2', id, className = '', target = 13, max }: { text: string; as?: 'h1' | 'h2' | 'p'; id?: string; className?: string; target?: number; max?: number }) {
  const lines = fitLines(value, target);
  return (
    <Tag id={id} className={`fitted ${className}`.trim()} style={max ? ({ '--fit-max': max } as CSSProperties) : undefined}>
      {lines.map((l, i) => (
        <span key={i}>
          <span className={`fit-line${l.accent ? ' fit-line--accent' : ''}`} style={{ '--n': l.chars } as CSSProperties}>
            {l.text}
          </span>
          {i < lines.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}

/** A sign plate: the words lettered on a board with four stand-off fixings, in the material of its service. */
export function Plate({ slug, children, className = '' }: { slug: string; children: ReactNode; className?: string }) {
  return (
    <span className={`plate plate--${plateOf(slug)} ${className}`.trim()}>
      <span className="plate-fixings" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="plate-words">{children}</span>
    </span>
  );
}

/** The services as a wall of sign samples: each a photograph with its name lettered on a plate. */
export function ServiceWall({ services, headingLevel = 3 }: { services: Service[]; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <ul className={`sign-wall sign-wall--${Math.min(services.length, 7)}`}>
      {services.map((s, i) => (
        <li key={s.slug} className="sign-sample">
          <a className="sign-sample-link" href={href(`/services/${s.slug}/`)}>
            <span className="sign-sample-photo">
              <ServiceImage service={s} sizes={i < 2 ? '(min-width: 64em) 50vw, 100vw' : '(min-width: 64em) 34vw, (min-width: 40em) 50vw, 100vw'} />
            </span>
            <Plate slug={s.slug} className="sign-sample-plate">
              <Heading className="plate-name">{s.name}</Heading>
            </Plate>
            <span className="sign-sample-text">
              {s.summary ? <span className="sign-sample-summary">{s.summary}</span> : null}
              <span className="sign-sample-price">{priceOf(s, data.business) ?? s.priceNote ?? 'Ask for a quotation'}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

export function ProjectTile({ project, sizes, index, headingLevel = 3 }: { project: ProjectSummary; sizes: string; index: number; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="project-tile">
      <a href={href(`/projects/${project.slug}/`)} className="project-tile-link">
        <div className="project-tile-image">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <div className="picture-blank" aria-hidden="true" />}
          <span className="project-tile-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag tag--quiet">Demonstration</span> : null}
          </span>
        </div>
        <span className="project-tile-number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <Heading className="project-tile-title">{project.title}</Heading>
      </a>
      <ProjectMeta project={project} />
      {project.services.length ? <p className="project-tile-services">{project.services.map((s) => s.name).join(', ')}</p> : null}
    </article>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly). Only for a genuine pair an owner uploads.
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** The process as a job ticket: each step a numbered, perforated stub. */
export function Process() {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="section-head">
        <p className="kicker">How it works</p>
        <h2 id="process-title" className="section-title">
          {text(data.values, 'process.title') || 'From a request to a sign on the wall'}
        </h2>
      </div>
      <ol className={`ticket ticket--${steps.length}`}>
        {steps.map((s, i) => (
          <li key={i} className="ticket-stub">
            <span className="ticket-number" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3>{s.title}</h3>
            {s.body ? <p>{s.body}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** The honest notes — consent, landlords, height, electrics, leases — set large, not hidden. */
export function SmallPrint({ compact = false }: { compact?: boolean }) {
  const { data } = useSite();
  const items = list<{ title?: string; body?: string }>(data.values, 'smallprint.items').filter((i) => (i.title ?? '').trim());
  if (!items.length) return null;
  const title = text(data.values, 'smallprint.title') || 'The small print, in large print.';
  if (compact) {
    return (
      <section className="small-print-compact" aria-labelledby="small-print-aside">
        <h2 id="small-print-aside" className="aside-title">
          {title}
        </h2>
        <ul>
          {items.map((i, n) => (
            <li key={n}>
              <strong>{i.title}.</strong> {i.body}
            </li>
          ))}
        </ul>
      </section>
    );
  }
  return (
    <section className="small-print" aria-labelledby="small-print-title">
      <div className="small-print-inner">
        <Fitted text={title} id="small-print-title" className="small-print-title" target={16} />
        <ol className="small-print-list">
          {items.map((i, n) => (
            <li key={n}>
              <span className="small-print-number" aria-hidden="true">
                {String(n + 1).padStart(2, '0')}
              </span>
              <h3>{i.title}</h3>
              {i.body ? <p>{i.body}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId} className="section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

export function ClosingBand({ title, body, service }: { title?: string; body?: string; service?: string }) {
  const { data } = useSite();
  const href = useHref();
  const heading = title ?? text(data.values, 'home.closingTitle');
  const words = body ?? text(data.values, 'home.closingBody');
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-inner">
        <Fitted text={heading || 'What’s going on your wall?'} id="closing-title" className="closing-title" target={14} />
        <div className="closing-side">
          {words ? <p>{words}</p> : null}
          <a className="button button--accent button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Ask for a sign quote'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children }: { eyebrow?: ReactNode; title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      {eyebrow ? <div className="kicker">{eyebrow}</div> : null}
      <Fitted text={title} as="h1" className="page-title" target={16} max={6.4} />
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}

/** Service areas as street-name plates: the area in black capitals, its postcode district in red. */
export function StreetPlates({ headingId }: { headingId?: string }) {
  const { data } = useSite();
  if (!data.areas.length) return null;
  return (
    <ul className="street-plates" aria-labelledby={headingId}>
      {data.areas.map((a) => (
        <li key={a.name} className="street-plate">
          <span className="street-name">{a.name}</span>
          {a.postcodePrefixes.length ? <span className="street-district">{a.postcodePrefixes.join(' · ')}</span> : null}
        </li>
      ))}
    </ul>
  );
}
