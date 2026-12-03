import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Link, type Locale } from '@/i18n/routing';
import { alternates, baseUrl, mapsUrl, onward, places, type Place } from '@/data/nearby';
import { nearbyUI } from '@/data/nearby-ui';
import { accommodation, sectionLabels } from '@/data/nearby-sections';
import { guideLabels, visitorInfo, visitorLabels } from '@/data/nearby-visit';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

// Resolve known slugs in the Worker instead of relying on the adapter's
// storage of nested prerendered routes. Unknown slugs are checked below.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();
  const { name, visit } = place.translations[locale];
  const links = alternates(locale, `/nearby/${slug}`);
  const title = `${name} | ${nearbyUI[locale].title}`;
  return {
    title,
    description: visit,
    alternates: links,
    openGraph: {
      type: 'website',
      title,
      description: visit,
      url: links.canonical,
      images: place.image ? [{ url: place.image.path, alt: name }] : [],
    },
  };
}

function PlaceLink({ place, locale }: { place: Place; locale: Locale }) {
  return (
    <Link className="underline" href={{ pathname: '/nearby/[slug]', params: { slug: place.slug } }}>
      {place.translations[locale].name}
    </Link>
  );
}

export default async function PlacePage({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();
  setRequestLocale(locale);
  const ui = nearbyUI[locale];
  const labels = visitorLabels[locale];
  const info = visitorInfo[slug];
  const guide = guideLabels[locale];
  const section = sectionLabels[locale];
  const stay = accommodation[locale][place.area];
  const { name, visit, background, tip, tagline } = place.translations[locale];
  const map = mapsUrl(place);
  const directions = `https://www.google.com/maps/dir/?${new URLSearchParams({
    api: '1',
    origin: 'Old Venetian Port of Chania, Greece',
    destination: slug === 'katholiko' ? 'Gouverneto Monastery, Akrotiri, Chania, Greece' : place.mapQuery,
    ...(place.area === 'old' ? { travelmode: 'walking' } : {}),
  })}`;
  const nextStop = places.find((entry) => entry.slug === onward[slug]);
  const next = places.filter((entry) => entry.area === place.area && entry.slug !== slug && entry !== nextStop).slice(0, 2);
  const routeLink = <a className="underline" href={directions}>{slug === 'katholiko' ? guide.trailhead : labels.directions}</a>;
  const path = `/nearby/${slug}`;
  const canonical = alternates(locale, path).canonical;
  const facts = [
    [ui.location, ui.areas[place.area]],
    [labels.address, info?.address],
    [labels.hours, info?.hours?.[locale]],
    [labels.admission, info?.admission?.[locale]],
  ].filter((entry) => entry[1]);
  const planning = <a className="underline" href={info?.source ?? map}>{info?.source ? labels.official : ui.maps}</a>;
  const reviews = <a className="underline" href={map}>{ui.reviews}</a>;
  const visitingHours = info?.hours?.[locale] ?? <a className="underline" href={info?.source ?? map}>{section.access}</a>;
  const admission = info?.admission?.[locale] ?? <a className="underline" href={info?.source ?? map}>{section.tickets}</a>;
  const questions = [
    <>{ui.travel[place.area]} {routeLink}</>,
    background,
    <>{info?.hours?.[locale]} {info?.admission?.[locale]} {planning}</>,
    reviews,
    nextStop && <>{guide.toNext} <PlaceLink place={nextStop} locale={locale} /></>,
    tip,
    stay,
    <>{info?.address} <a className="underline" href={map}>{ui.maps}</a></>,
  ];
  const faqPrompts = [...ui.faq, section.practical, section.where, section.pin];
  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction',
        '@id': `${canonical}#attraction`,
        name,
        url: canonical,
        description: background,
        ...(info?.address && { address: info.address }),
        hasMap: map,
        ...(place.image && { image: `${baseUrl}${place.image.path}` }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.title, item: `${baseUrl}/${locale}/nearby` },
          { '@type': 'ListItem', position: 2, name, item: canonical },
        ],
      },
    ],
  };
  return (
    <>
      <Header />
      <main className="section-padding">
        <article className="mx-auto max-w-4xl space-y-10">
          <header>
            <Link className="underline" href="/nearby">{ui.link}</Link>
            <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">{name}</h1>
            <p className="mt-4 text-lg" style={{ color: 'var(--text-secondary)' }}>{tagline}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a className="underline" href={map}>{ui.maps}</a>
              {reviews}
              {visitingHours}
            </div>
          </header>
          <section className="rounded-xl border p-5 sm:p-7" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
            <h2 className="mb-4 font-display text-3xl font-semibold">{guide.about}{locale === 'zh' ? '' : ' '}{name}</h2>
            {info?.operator && (
              <p className="mb-3">
                <strong>{info.operatorRole?.[locale] ?? guide.operator}</strong>{' · '}
                <a className="underline" href={info.operatorSource ?? info.source}>{info.operator[locale]}</a>
              </p>
            )}
            <p>{background}</p>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{section.explore}</h2>
            <p>{ui.travel[place.area]}</p>
            <h3 id="visit-advice" className="mt-5 text-xl font-semibold">{section.advice}</h3>
            <p className="mt-2">{tip}</p>
            <h3 className="mt-5 text-xl font-semibold">{section.highlights}</h3>
            <p className="mt-2">{tagline}</p>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{ui.information}</h2>
            <dl className="rounded-xl border p-5" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
              {facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-2 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-semibold">{label}</dt><dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{labels.hours}</h2>
            <p>{visitingHours}</p>
            <h2 className="mb-4 mt-8 font-display text-3xl font-semibold">{labels.admission}</h2>
            <p>{admission}</p>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{ui.transport}</h2>
            <p className="mb-4">{ui.travel[place.area]}</p>
            {routeLink}
          </section>
          <section>
            <h2 id="discovery" className="mb-4 font-display text-3xl font-semibold">{section.discovery}</h2>
            <p>{visit}</p>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{guide.route}</h2>
            <ol className="list-decimal space-y-2 pl-6">
              <li>{routeLink}</li>
              <li>{tip}</li>
              {nextStop && <li>{guide.toNext} <PlaceLink place={nextStop} locale={locale} /></li>}
            </ol>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{section.notice}</h2>
            <a className="mb-3 inline-block underline" href="#visit-advice">{section.advice}</a>
            <div className="flex flex-wrap gap-x-5 gap-y-2">{planning}</div>
          </section>
          <section id="observation">
            <h2 className="mb-4 font-display text-3xl font-semibold">{guide.photo}</h2>
            <a className="underline" href="#discovery">{section.discovery}</a>
          </section>
          {place.image && (
            <figure>
              <div className="relative aspect-video overflow-hidden rounded-2xl" style={{ background: 'var(--bg-secondary)' }}>
                <Image src={place.image.path} alt={name} fill unoptimized className="object-contain" sizes="(max-width: 896px) 100vw, 896px" />
              </div>
              <figcaption className="mt-2 text-sm"><a className="underline" href={place.image.source}>{ui.photo}</a></figcaption>
            </figure>
          )}
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{section.stay}</h2>
            <p>{stay}</p>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{section.ratings}</h2>
            {reviews}
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{section.map}</h2>
            <p className="mb-3">{info?.address}</p>
            <div className="flex flex-wrap gap-4"><a className="underline" href={map}>{ui.maps}</a>{routeLink}</div>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-semibold">{labels.faq}</h2>
            <div className="space-y-3">
              {faqPrompts.map((question, index) => (
                <details key={question} className="rounded-xl border p-4" style={{ borderColor: 'var(--border-color)' }}>
                  <summary className="cursor-pointer font-semibold">{index === 1 ? guide.sights : question}</summary>
                  <p className="mt-3">{questions[index]}</p>
                </details>
              ))}
            </div>
          </section>
          <nav aria-label={ui.related}>
            <h2 className="mb-4 font-display text-3xl font-semibold">{ui.related}</h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {[...(nextStop ? [nextStop] : []), ...next].map((entry) => <li key={entry.slug}><PlaceLink place={entry} locale={locale} /></li>)}
            </ul>
          </nav>
        </article>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
    </>
  );
}
