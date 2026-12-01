import { useState } from 'react';
import { useHref, useMounted, useSite } from '../site/context';
import { flag, image, imagePairs, list, monthLabel, paragraphs, splitDescription, text } from '../site/model';
import { BundledPicture, MediaPicture } from '../components/Picture';
import { BeforeAfter, ClosingBand, Faq, Fitted, PageHead, Plate, Process, ProjectTile, ServiceImage, ServiceWall, SmallPrint, StreetPlates, priceOf } from '../components/Blocks';
import { Desk, Stage, useProof } from '../components/ShopfrontProof';
import { telHref } from '../components/Layout';
import { MOCKUP_SERVICE } from '../site/mockup';

// ---- Home -------------------------------------------------------------------

function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const proof = useProof();
  const show = flag(v, 'mockup.show');
  const own = image(v, 'home.heroImage');
  const secondary = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink');
  return (
    <section className={`hero${show ? ' hero--proof' : ''}`} aria-labelledby="hero-title">
      <div className="totem">
        <div className="totem-head">
        {text(v, 'home.eyebrow') ? <p className="kicker kicker--light">{text(v, 'home.eyebrow')}</p> : null}
        <Fitted as="h1" id="hero-title" text={text(v, 'home.headline') || 'Signs people *read from* across the road.'} className="hero-title" target={12} />
        {text(v, 'home.intro') ? <p className="hero-intro">{text(v, 'home.intro')}</p> : null}
        <div className="hero-actions">
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(v, 'home.primaryCta') || 'Ask for a sign quote'}
          </a>
          {secondary && secondaryLink && (show || secondaryLink !== '#shopfront-proof') ? (
            <a className="link-arrow link-arrow--light" href={secondaryLink.startsWith('#') ? secondaryLink : href(secondaryLink)}>
              {secondary}
            </a>
          ) : null}
        </div>
        </div>
        {data.services.length ? (
          <nav className="directory" aria-label="Services directory">
            <ul>
              {data.services.map((s, i) => (
                <li key={s.slug}>
                  <a href={href(`/services/${s.slug}/`)}>
                    <span className="directory-no" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="directory-name">{s.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
      <div className="hero-work" id="shopfront-proof">
        {show ? (
          <>
            <Stage state={proof.state} night={proof.night} sample={text(v, 'mockup.wording') || 'Fennel & Fig'} secondLine={text(v, 'mockup.secondLine')} caption={text(v, 'mockup.disclaimer')} />
            <Desk {...proof} />
          </>
        ) : (
          <div className="hero-photo">
            {own ? <MediaPicture image={own} sizes="(min-width: 64em) 58vw, 100vw" priority /> : <BundledPicture id="neon-cloud" sizes="(min-width: 64em) 58vw, 100vw" priority />}
          </div>
        )}
      </div>
    </section>
  );
}

export function HomePage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const featured = data.projects.filter((p) => p.featured);
  const work = [...featured, ...data.projects.filter((p) => !p.featured)].slice(0, 6);
  return (
    <>
      <Hero />
      <section className="section services-wall" aria-labelledby="services-title">
        <div className="section-head section-head--split">
          <div>
            <p className="kicker">Services</p>
            <h2 id="services-title" className="section-title">
              {text(v, 'home.servicesTitle') || 'Services'}
            </h2>
          </div>
          {text(v, 'home.servicesIntro') ? <p className="section-intro">{text(v, 'home.servicesIntro')}</p> : null}
        </div>
        <ServiceWall services={data.services} />
      </section>
      <Process />
      <SmallPrint />
      {work.length ? (
        <section className="section work" aria-labelledby="work-title">
          <div className="section-head section-head--split">
            <div>
              <p className="kicker">Work</p>
              <h2 id="work-title" className="section-title">
                {text(v, 'home.workTitle') || 'Sample work'}
              </h2>
            </div>
            {text(v, 'home.workIntro') ? <p className="section-intro">{text(v, 'home.workIntro')}</p> : null}
          </div>
          <div className={`work-grid work-grid--${work.length}`}>
            {work.map((p, i) => (
              <ProjectTile key={p.slug} project={p} index={i} sizes={i === 0 ? '(min-width: 64em) 50vw, 100vw' : '(min-width: 64em) 25vw, (min-width: 40em) 50vw, 100vw'} />
            ))}
          </div>
          {data.projects.length > work.length ? (
            <p className="section-more">
              <a className="link-arrow" href={href('/projects/')}>
                All sample work
              </a>
            </p>
          ) : null}
        </section>
      ) : null}
      {data.areas.length ? (
        <section className="section areas-strip" aria-labelledby="areas-strip-title">
          <div className="areas-strip-head">
            <p className="kicker">Areas</p>
            <h2 id="areas-strip-title" className="section-title">
              {text(v, 'areas.title') || 'Where we fit'}
            </h2>
            <a className="link-arrow" href={href('/areas/')}>
              Service areas
            </a>
          </div>
          <StreetPlates headingId="areas-strip-title" />
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- Services ---------------------------------------------------------------

export function ServicesPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow={text(data.values, 'brand.descriptor')} title="Services" intro={text(data.values, 'home.servicesIntro')} />
      <section className="section services-wall services-wall--page" aria-label="Every service">
        <ServiceWall services={data.services} headingLevel={2} />
      </section>
      <Process />
      <SmallPrint />
      <ClosingBand />
    </>
  );
}

/** Which notes of the small print belong to a service (by its default slug; an owner's own service shows them all). */
const NOTES_FOR: Record<string, number[]> = {
  'shopfront-signs': [0, 1, 2, 3],
  'illuminated-signs': [0, 1, 4, 3],
  'window-graphics': [2],
  'vehicle-graphics': [5],
  'interior-wayfinding': [3, 4],
  'branding-artwork': [],
  'boards-banners': [0, 3],
};

function ServiceNotes({ slug }: { slug: string }) {
  const { data } = useSite();
  const all = list<{ title?: string; body?: string }>(data.values, 'smallprint.items').filter((i) => (i.title ?? '').trim());
  const picks = NOTES_FOR[slug];
  const items = picks ? picks.map((i) => all[i]).filter((x): x is { title?: string; body?: string } => Boolean(x)) : all;
  if (!items.length) return null;
  return (
    <aside className="service-notes" aria-labelledby="service-notes-title">
      <h2 id="service-notes-title" className="aside-title">
        Good to know
      </h2>
      <ul>
        {items.map((i, n) => (
          <li key={n}>
            <strong>{i.title}.</strong> {i.body}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const service = data.services.find((s) => s.slug === slug);
  if (!service) return <NotFoundPage />;
  const price = priceOf(service, data.business);
  const { prose, included } = splitDescription(service.description);
  const related = data.projects.filter((p) => p.services.some((s) => s.slug === slug)).slice(0, 4);
  const others = data.services.filter((s) => s.slug !== slug);
  const tryIt = (slug === MOCKUP_SERVICE || slug === 'illuminated-signs') && flag(data.values, 'mockup.show');
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/services/')}>Services</a>
          </li>
          <li aria-current="page">{service.name}</li>
        </ol>
      </nav>
      <section className="service-hero" aria-labelledby="service-title">
        <div className="service-hero-text">
          <Fitted as="h1" id="service-title" text={service.name} className="page-title service-title" target={14} max={8} />
          {service.summary ? <p className="page-intro">{service.summary}</p> : null}
          <dl className="spec spec--large">
            {price ? (
              <div>
                <dt>Price</dt>
                <dd>{price}</dd>
              </div>
            ) : null}
            {service.priceNote ? (
              <div>
                <dt>Quotation</dt>
                <dd>{service.priceNote}</dd>
              </div>
            ) : null}
          </dl>
          <div className="service-actions">
            <a className="button button--accent button--large" href={href(`/quote/?service=${encodeURIComponent(service.slug)}`)}>
              Ask for a quote: {service.name.toLowerCase()}
            </a>
            {tryIt ? (
              <a className="link-arrow" href={href('/#shopfront-proof')}>
                Try a sign on a shopfront
              </a>
            ) : null}
          </div>
        </div>
        <div className="service-hero-image">
          <ServiceImage service={service} sizes="(min-width: 82em) 600px, (min-width: 48em) 46vw, 100vw" priority night />
          <Plate slug={service.slug} className="service-hero-plate">
            <span className="plate-name">{service.name}</span>
          </Plate>
        </div>
      </section>
      {prose.length || included.length ? (
        <section className="section service-body" aria-label={`About ${service.name.toLowerCase()}`}>
          <div className="prose">
            {prose.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="service-side">
            {included.length ? (
              <div className="included">
                <h2 className="aside-title">Included</h2>
                <ul>
                  {included.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <ServiceNotes slug={service.slug} />
          </div>
        </section>
      ) : null}
      {related.length ? (
        <section className="section" aria-labelledby="related-title">
          <div className="section-head">
            <h2 id="related-title" className="section-title">
              {service.name}: examples
            </h2>
          </div>
          <div className="project-grid">
            {related.map((p, i) => (
              <ProjectTile key={p.slug} project={p} index={i} sizes="(min-width: 64em) 30vw, (min-width: 40em) 50vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}
      {others.length ? (
        <section className="section services-wall" aria-labelledby="others-title">
          <div className="section-head">
            <h2 id="others-title" className="section-title">
              Other services
            </h2>
          </div>
          <ServiceWall services={others} />
        </section>
      ) : null}
      <ClosingBand service={service.slug} />
    </>
  );
}

// ---- Projects ---------------------------------------------------------------

export function ProjectsPage() {
  const { data } = useSite();
  const mounted = useMounted();
  const [filter, setFilter] = useState<string | null>(null);
  const used = data.services.filter((s) => data.projects.some((p) => p.services.some((ps) => ps.slug === s.slug)));
  const shown = filter ? data.projects.filter((p) => p.services.some((s) => s.slug === filter)) : data.projects;
  return (
    <>
      <PageHead eyebrow="Work" title={text(data.values, 'home.workTitle') || 'Sample work'} intro={text(data.values, 'home.workIntro')}>
        {data.mode !== 'live' ? <p className="demo-note">Demonstration examples — stock photographs, not this business's own work.</p> : null}
      </PageHead>
      {mounted && used.length > 1 ? (
        <div className="filters" role="group" aria-label="Show work by service">
          <button type="button" className="chip-button" aria-pressed={filter === null} onClick={() => setFilter(null)}>
            All
          </button>
          {used.map((s) => (
            <button key={s.slug} type="button" className="chip-button" aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)}>
              {s.name}
            </button>
          ))}
        </div>
      ) : null}
      <p className="visually-hidden" role="status">
        {mounted ? `${shown.length} ${shown.length === 1 ? 'example' : 'examples'} shown` : ''}
      </p>
      {shown.length ? (
        <div className="project-grid project-grid--page">
          {shown.map((p, i) => (
            <ProjectTile key={p.slug} project={p} index={i} sizes="(min-width: 64em) 30vw, (min-width: 40em) 46vw, 100vw" headingLevel={2} />
          ))}
        </div>
      ) : (
        <p className="empty">Work will appear here once it is published.</p>
      )}
      <ClosingBand />
    </>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const project = data.project && data.project.slug === slug ? data.project : null;
  const summary = data.projects.find((p) => p.slug === slug);
  if (!project) {
    // Published after the last build and still loading — or not published at all.
    return summary ? <LoadingPage /> : <NotFoundPage />;
  }
  const { pairs, others } = imagePairs(project.images);
  const cover = pairs[0]?.after ?? others[0] ?? null;
  const gallery = pairs.length ? others : others.slice(1);
  const month = monthLabel(project.completedMonth, data.business.locale);
  const more = data.projects.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/projects/')}>Work</a>
          </li>
          <li aria-current="page">{project.title}</li>
        </ol>
      </nav>
      <PageHead title={project.title} intro={project.summary ?? undefined}>
        {data.mode !== 'live' ? <p className="demo-note">Demonstration example — stock photographs, not this business's own work.</p> : null}
      </PageHead>
      {cover ? <MediaPicture image={cover} sizes="(min-width: 80em) 1200px, 100vw" priority className="project-cover" /> : null}
      <section className="section project-body" aria-label="The work">
        <div className="prose">
          {paragraphs(project.story ?? '').map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="spec spec--column">
          {project.place ? (
            <div>
              <dt>Place</dt>
              <dd>{project.place}</dd>
            </div>
          ) : null}
          {month ? (
            <div>
              <dt>Completed</dt>
              <dd>{month}</dd>
            </div>
          ) : null}
          {project.services.length ? (
            <div>
              <dt>Services</dt>
              <dd>
                <ul className="plain-list">
                  {project.services.map((s) => (
                    <li key={s.slug}>
                      <a href={href(`/services/${s.slug}/`)}>{s.name}</a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      </section>
      {pairs.length ? (
        <section className="section" aria-labelledby="before-after-title">
          <div className="section-head">
            <h2 id="before-after-title" className="section-title">
              Before and after
            </h2>
          </div>
          {pairs.map((pair, i) => (
            <BeforeAfter key={i} before={pair.before} after={pair.after} sizes="(min-width: 80em) 1200px, 100vw" />
          ))}
        </section>
      ) : null}
      {gallery.length ? (
        <section className="section" aria-label="More photographs">
          <div className="gallery">
            {gallery.map((img, i) => (
              <MediaPicture key={i} image={img} sizes="(min-width: 64em) 44vw, 100vw" className="gallery-image" />
            ))}
          </div>
        </section>
      ) : null}
      {more.length ? (
        <section className="section" aria-labelledby="more-title">
          <div className="section-head">
            <h2 id="more-title" className="section-title">
              More work
            </h2>
          </div>
          <div className="project-grid">
            {more.map((p, i) => (
              <ProjectTile key={p.slug} project={p} index={i} sizes="(min-width: 64em) 30vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- About, areas, contact, privacy -----------------------------------------

export function AboutPage() {
  const { data } = useSite();
  const v = data.values;
  const own = image(v, 'about.image');
  const principles = list<{ title?: string; body?: string }>(v, 'about.principles').filter((p) => (p.title ?? '').trim());
  return (
    <>
      <PageHead eyebrow="About" title={text(v, 'about.title')} intro={text(v, 'about.intro')} />
      <section className="section about-body" aria-label="About the business">
        <div className="about-photo">
          {own ? <MediaPicture image={own} sizes="(min-width: 64em) 46vw, 100vw" /> : <BundledPicture id="cutting" sizes="(min-width: 64em) 46vw, 100vw" />}
        </div>
        <div className="prose">
          {paragraphs(text(v, 'about.body')).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
      {principles.length ? (
        <section className="section" aria-labelledby="principles-title">
          <div className="section-head">
            <h2 id="principles-title" className="section-title">
              How we work
            </h2>
          </div>
          <ul className="principles">
            {principles.map((p, i) => (
              <li key={i}>
                <Plate slug="principle" className="principle-plate">
                  <span className="plate-name">{String(i + 1).padStart(2, '0')}</span>
                </Plate>
                <h3>{p.title}</h3>
                {p.body ? <p>{p.body}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="section about-making" aria-label="In the workshop">
        <div className="about-making-photos">
          <BundledPicture id="router" sizes="(min-width: 64em) 24vw, 50vw" className="about-making-photo" />
          <BundledPicture id="level" sizes="(min-width: 64em) 24vw, 50vw" className="about-making-photo" />
        </div>
        <SmallPrint compact />
      </section>
      <ClosingBand />
    </>
  );
}

export function AreasPage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'areas.image');
  return (
    <>
      <PageHead eyebrow="Service areas" title={text(v, 'areas.title') || 'Where we fit'} intro={text(v, 'areas.intro')} />
      <div className="wide-image">
        {own ? <MediaPicture image={own} sizes="(min-width: 80em) 1280px, 100vw" priority /> : <BundledPicture id="liverpool" sizes="(min-width: 80em) 1280px, 100vw" priority />}
      </div>
      <section className="section" aria-labelledby="area-list-title">
        <div className="section-head">
          <h2 id="area-list-title" className="section-title">
            Areas and postcode districts
          </h2>
        </div>
        {data.areas.length ? <StreetPlates headingId="area-list-title" /> : <p className="empty">Ask us whether we work in your area.</p>}
        <p className="section-more">
          <a className="link-arrow" href={href('/quote/')}>
            Not listed? Ask anyway
          </a>
        </p>
      </section>
      <ClosingBand />
    </>
  );
}

export function ContactPage() {
  const { data } = useSite();
  const href = useHref();
  const b = data.business;
  const hours = text(data.values, 'contact.hours');
  return (
    <>
      <PageHead eyebrow="Contact" title="Get in touch" intro={text(data.values, 'contact.intro')} />
      <section className="section contact-grid" aria-label="Ways to reach us">
        <div className="contact-card">
          <h2 className="contact-card-title">Ask for a sign quote</h2>
          <p>What kind of sign, where it goes, the artwork you have. It is not an order — you decide once you have the visual and the quotation.</p>
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Ask for a sign quote'}
          </a>
        </div>
        <dl className="spec spec--column contact-details">
          {b.phone ? (
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={telHref(b.phone)}>{b.phone}</a>
              </dd>
            </div>
          ) : null}
          {b.email ? (
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${b.email}`}>{b.email}</a>
              </dd>
            </div>
          ) : null}
          {b.messagingUrl ? (
            <div>
              <dt>Message</dt>
              <dd>
                <a href={b.messagingUrl} rel="noopener">
                  Send a message
                </a>
              </dd>
            </div>
          ) : null}
          {b.address ? (
            <div>
              <dt>Address</dt>
              <dd>{b.address}</dd>
            </div>
          ) : null}
          {hours ? (
            <div>
              <dt>Hours</dt>
              <dd>{hours}</dd>
            </div>
          ) : null}
        </dl>
        <div className="contact-photo">
          <BundledPicture id="letterpress" sizes="(min-width: 64em) 30vw, 100vw" />
        </div>
      </section>
      <Faq />
    </>
  );
}

export function PrivacyPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow="Privacy" title="Privacy and your request" />
      <section className="section narrow" aria-label="Privacy">
        <div className="prose">
          {data.mode !== 'live' ? <p className="demo-note">This is a demonstration website: requests sent here are not sent to anyone, and nothing leaves your browser.</p> : null}
          {paragraphs(text(data.values, 'privacy.body')).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  const { data } = useSite();
  const href = useHref();
  return (
    <>
      <PageHead eyebrow="404 · No sign here" title="Page not found" intro="This page may have been taken down, or the address may have a typing mistake." />
      <section className="section narrow" aria-label="Where to go next">
        <ul className="plain-list link-list">
          <li>
            <a className="link-arrow" href={href('/')}>
              Home
            </a>
          </li>
          <li>
            <a className="link-arrow" href={href('/services/')}>
              Services
            </a>
          </li>
          {data.projects.length ? (
            <li>
              <a className="link-arrow" href={href('/projects/')}>
                Sample work
              </a>
            </li>
          ) : null}
          <li>
            <a className="link-arrow" href={href('/contact/')}>
              Contact
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}

export function LoadingPage() {
  return (
    <section className="section narrow loading" aria-busy="true">
      <p role="status">Loading…</p>
    </section>
  );
}
