import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Link, type Locale } from '@/i18n/routing';
import { alternates, areas, places } from '@/data/nearby';
import { nearbyUI } from '@/data/nearby-ui';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const ui = nearbyUI[locale];
  return {
    title: ui.title,
    description: ui.intro,
    alternates: alternates(locale, '/nearby'),
    openGraph: { title: ui.title, description: ui.intro, url: alternates(locale, '/nearby').canonical },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ui = nearbyUI[locale];
  return (
    <>
      <Header />
      <main className="section-padding">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">{ui.title}</h1>
          <p className="mt-5 max-w-3xl text-lg" style={{ color: 'var(--text-secondary)' }}>{ui.intro}</p>
          {areas.map((area) => (
            <section key={area} className="mt-12">
              <h2 className="font-display text-3xl font-semibold">{ui.areas[area]}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {places.filter((place) => place.area === area).map((place) => (
                  <li key={place.slug}>
                    <Link
                      className="block h-full rounded-xl border p-4 hover:underline"
                      style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}
                      href={{ pathname: '/nearby/[slug]', params: { slug: place.slug } }}
                    >
                      {place.translations[locale].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
