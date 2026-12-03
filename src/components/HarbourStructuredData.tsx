const baseUrl = 'https://www.oldvenetianportchania.com';
const heroImage = `${baseUrl}/gallery/old-venetian-port-of-chania%20(1).jpg`;

export default function HarbourStructuredData({ locale, description, title }: {
  locale: string;
  description: string;
  title: string;
}) {
  const selfUrl = `${baseUrl}/${locale}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: 'Old Venetian Port of Chania',
        url: baseUrl,
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: 'Old Venetian Port of Chania',
        inLanguage: locale === 'zh' ? 'zh-CN' : locale,
        publisher: { '@id': `${baseUrl}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${selfUrl}#webpage`,
        url: selfUrl,
        name: title,
        description: description,
        isPartOf: { '@id': `${baseUrl}/#website` },
        inLanguage: locale === 'zh' ? 'zh-CN' : locale,
        datePublished: '2026-05-01',
        dateModified: '2026-09-01',
        about: { '@id': `${baseUrl}/#attraction` },
      },
      {
        '@type': 'TouristAttraction',
        '@id': `${baseUrl}/#attraction`,
        name: 'Old Venetian Port of Chania',
        alternateName: [
          'Παλαιό Ενετικό Λιμάνι Χανίων',
          'Vieux Port Vénitien de La Canée',
          'Alter Venezianischer Hafen Chania',
          '哈尼亚威尼斯旧港',
        ],
        description: description,
        url: selfUrl,
        image: heroImage,
        isAccessibleForFree: true,
        touristType: ['Historic Landmark', 'Harbor'],
        hasMap: 'https://maps.app.goo.gl/2ABtjDZz3dGynkJV8',
        sameAs: [
          'https://maps.app.goo.gl/2ABtjDZz3dGynkJV8',
          'https://www.visitgreece.gr/inspirations/the_old_port_area_of_chania/',
        ],
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 35.5171655,
          longitude: 24.0151836,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ag. Markou 8',
          addressLocality: 'Chania',
          postalCode: '731 32',
          addressCountry: 'GR',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.8',
          reviewCount: '42404',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />;
}
