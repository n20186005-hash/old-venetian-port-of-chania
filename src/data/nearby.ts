import content from './nearby-content.json';
import images from './nearby-images.json';
import { routing, type Locale } from '@/i18n/routing';

export const baseUrl = 'https://www.oldvenetianportchania.com';
export type Area = 'old' | 'east' | 'west' | 'akrotiri' | 'inland';
export const areas: Area[] = ['old', 'east', 'west', 'akrotiri', 'inland'];
export const places = content.map((place) => ({
  ...place,
  area: place.area as Area,
  image: (images as Record<string, { path: string; source: string } | null>)[place.slug],
}));
export type Place = (typeof places)[number];

export function mapsUrl(place: Place): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;
}

export function alternates(locale: Locale, path: string) {
  return {
    canonical: `${baseUrl}/${locale}${path}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((lang) => [lang === 'zh' ? 'zh-CN' : lang, `${baseUrl}/${lang}${path}`])),
      'x-default': `${baseUrl}/en${path}`,
    },
  };
}

export const onward: Record<string, string> = {
  lighthouse: 'venetian-shipyards',
  'firka-fortress': 'maritime-museum',
  'maritime-museum': 'firka-fortress',
  'yali-mosque': 'venetian-shipyards',
  'venetian-shipyards': 'sabbionara',
  'etz-hayyim': 'trimartyri-cathedral',
  'trimartyri-cathedral': 'agios-fragkiskos',
  'saint-nicholas': 'kydonia',
  'municipal-market': 'municipal-garden',
  'archaeological-museum': 'tabakaria',
  'venizelos-house': 'archaeological-museum',
  'venizelos-tombs': 'venizelos-house',
  tabakaria: 'venizelos-house',
  'koum-kapi': 'tabakaria',
  'nea-chora': 'golden-beach',
  'municipal-garden': 'municipal-market',
  'byzantine-collection': 'firka-fortress',
  'agios-fragkiskos': 'archaeological-museum',
  sabbionara: 'koum-kapi',
  kydonia: 'archaeological-museum',
  'agii-apostoli': 'golden-beach',
  'golden-beach': 'agii-apostoli',
  kalathas: 'stavros',
  stavros: 'kalathas',
  'seitan-limania': 'marathi',
  marathi: 'agia-triada',
  'agia-triada': 'gouverneto',
  gouverneto: 'katholiko',
  katholiko: 'gouverneto',
  aptera: 'souda-cemetery',
  'botanical-park': 'theriso',
  theriso: 'botanical-park',
  'souda-cemetery': 'aptera',
};
