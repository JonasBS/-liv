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
  const t = await getTranslations({ locale, namespace: 'leisure' });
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

export default async function LeisurePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('leisure');

  const facilities: FacilityConfig[] = [
    { key: 'sauna', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop', status: 'available' },
    { key: 'dippingPool', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'outdoorBath', image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'expandedSauna', image: 'https://images.unsplash.com/photo-1515362778563-6a8d0e44bc0b?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'vipLeisure', image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
    { key: 'leisure2', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
  ];

  const ritualSteps = t.raw('ritual.steps') as Array<{ title: string; description: string }>;

  return (
    <main className="pt-20">
      <PageHero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        image="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2400&auto=format&fit=crop"
        overline="Leisure & Retreat"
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

      <section className="py-20 bg-[#2d2820]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-[0.05em] uppercase mb-12 text-[#f4f2eb] text-center">
            {t('ritual.title')}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ritualSteps.map((step, index) => (
              <div key={step.title} className="text-center p-6">
                <div className="w-16 h-16 bg-[#4a5a42] text-[#f4f2eb] flex items-center justify-center text-2xl font-display font-semibold mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="font-display text-xl font-medium mb-3 text-[#f4f2eb]">
                  {step.title}
                </h3>
                <p className="text-[#9a9080] leading-relaxed">{step.description}</p>
              </div>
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
