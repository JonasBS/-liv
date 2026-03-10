import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { PageHero } from '@/components/PageHero';
import { FacilityCard } from '@/components/FacilityCard';
import type { FacilityStatus } from '@/types/facility';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'adventures' });
  return {
    title: t('meta.title'),
    description: t('meta.description'),
  };
}

type FacilityConfig = {
  key: string;
  image: string;
  status: FacilityStatus;
};

export default async function AdventuresPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('adventures');

  const facilities: FacilityConfig[] = [
    { key: 'playAreas', image: 'https://images.unsplash.com/photo-1596997000103-e597b3ca50df?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'woodlandPlayground', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
    { key: 'zipline', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
    { key: 'trails', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
  ];

  return (
    <main className="pt-20">
      <PageHero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        image="https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2400&auto=format&fit=crop"
        overline="Adventures & Exploration"
        dark
      />

      <section className="py-20 bg-[#f4f2eb]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-[0.05em] mb-6 text-[#2d2820]">
              {t('intro.title')}
            </h2>
            <p className="text-[#6b5a4a] leading-relaxed mb-4">{t('intro.text1')}</p>
            <p className="text-[#6b5a4a] leading-relaxed">{t('intro.text2')}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {facilities.map((f) => (
              <FacilityCard
                key={f.key}
                title={t(`facilities.${f.key}.title`)}
                description={t(`facilities.${f.key}.description`)}
                image={f.image}
                status={f.status}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f4f2eb] text-center">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-medium mb-8 text-[#2d2820]">
            {t('cta.title')}
          </h2>
          <button
            type="button"
            className="bg-[#4a5a42] text-white px-10 py-3.5 text-sm tracking-[0.1em] uppercase font-medium hover:bg-[#5a6b50] transition-all rounded-full"
          >
            {t('cta.button')}
          </button>
        </div>
      </section>
    </main>
  );
}
