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
  const t = await getTranslations({ locale, namespace: 'dining' });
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

export default async function DiningPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('dining');

  const facilities: FacilityConfig[] = [
    { key: 'greenhouse', image: 'https://images.unsplash.com/photo-1416453072034-c8dbfa2856b5?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'outdoorDining', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'editableGarden', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'breakfastTerrace', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
    { key: 'sunsetTerrace', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
  ];

  return (
    <main className="pt-20">
      <PageHero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        image="https://images.unsplash.com/photo-1416453072034-c8dbfa2856b5?q=80&w=2400&auto=format&fit=crop"
        overline="Natural Dining & Living"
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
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

      <section className="py-20 bg-[#4a5a42]/5">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-[0.05em] uppercase mb-8 text-[#2d2820]">
            {t('philosophy.title')}
          </h2>
          <p className="text-lg text-[#6b5a4a] leading-relaxed">{t('philosophy.text')}</p>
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
