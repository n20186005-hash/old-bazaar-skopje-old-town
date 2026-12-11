import { setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BazaarWalkingGuide from '@/components/BazaarWalkingGuide';
import NearbyPlaces from '@/components/NearbyPlaces';
import { routing } from '@/i18n/routing';
import { canonicalMetadata, localizedPath, siteOrigin, placeDetails } from '@/lib/nearby';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const zh = locale === 'zh';
  return {
    ...canonicalMetadata('/nearby', locale),
    title: zh ? '斯科普里旧巴扎怎么玩｜周边景点与步行路线' : 'Things to Do around Skopje Old Bazaar | Walking Guide',
    description: zh ? '从石桥出发走访旧巴扎、古浴场与卡莱要塞，按半天或一天安排路线，再过河走访南岸地标。' : 'Walk from Stone Bridge to the bazaar, historic baths and Kale Fortress, with half-day and full-day routes and optional south-bank stops.',
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const metadata = await generateMetadata({ params });
  const url = siteOrigin + localizedPath(locale, '/nearby');
  const photo = placeDetails('stone-bridge', locale).picture;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: metadata.title,
        description: metadata.description,
        inLanguage: locale,
        mainEntityOfPage: url,
        ...(photo && { image: siteOrigin + photo.src }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: locale === 'zh' ? '首页' : 'Home', item: siteOrigin + localizedPath(locale) },
          { '@type': 'ListItem', position: 2, name: locale === 'zh' ? '周边游览' : 'Explore nearby', item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <Header solid compact />
      <main className="pt-16"><BazaarWalkingGuide locale={locale} /><NearbyPlaces locale={locale} /></main>
      <Footer />
    </>
  );
}
