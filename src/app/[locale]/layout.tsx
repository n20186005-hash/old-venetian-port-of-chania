import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';

const baseUrl = 'https://www.oldvenetianportchania.com';
const heroImage = `${baseUrl}/gallery/old-venetian-port-of-chania%20(1).jpg`;

const htmlLangMap: Record<string, string> = {
  en: 'en',
  zh: 'zh-CN',
  el: 'el',
  de: 'de',
  fr: 'fr',
};

const ogLocaleMap: Record<string, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  el: 'el_GR',
  de: 'de_DE',
  fr: 'fr_FR',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  const urls: Record<string, string> = {};
  for (const loc of routing.locales) {
    urls[loc] = `${baseUrl}/${loc}`;
  }
  const selfUrl = `${baseUrl}/${locale}`;

  const languages: Record<string, string> = {
    'zh-CN': urls['zh'],
    en: urls['en'],
    el: urls['el'],
    de: urls['de'],
    fr: urls['fr'],
    'x-default': urls['en'],
  };

  return {
    metadataBase: new URL(baseUrl),
    title: messages.meta.title,
    description: messages.meta.description,
    manifest: '/manifest.webmanifest',
    alternates: {
      canonical: selfUrl,
      languages,
    },
    openGraph: {
      title: messages.meta.title,
      description: messages.meta.description,
      url: selfUrl,
      siteName: 'Old Venetian Port of Chania',
      locale: ogLocaleMap[locale] || 'en_US',
      type: 'website',
      images: [
        {
          url: heroImage,
          alt: messages.hero?.imgAlt || 'Old Venetian Port of Chania',
          width: 1200,
          height: 630,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();


  return (
    <html lang={htmlLangMap[locale] || locale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var GA_ID = 'G-HXM22WWPKP';
                function loadGA() {
                  if (window.__gaLoaded) return;
                  window.__gaLoaded = true;
                  var s = document.createElement('script');
                  s.async = true;
                  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
                  document.head.appendChild(s);
                  window.dataLayer = window.dataLayer || [];
                  function gtag() { window.dataLayer.push(arguments); }
                  window.gtag = gtag;
                  gtag('js', new Date());
                  gtag('config', GA_ID);
                }
                function checkConsent() {
                  try {
                    var prefs = JSON.parse(localStorage.getItem('cookiePrefs') || '{}');
                    if (prefs.analytics) loadGA();
                  } catch (e) {}
                }
                checkConsent();
                window.addEventListener('consent-updated', checkConsent);
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function() {});
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
