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
  const t = await getTranslations({ locale, namespace: 'events' });
  return {
    title: t('meta.title'),
    description: t('meta.description'),
  };
}

type EventConfig = {
  key: string;
  image: string;
  status: FacilityStatus;
};

export default async function EventsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('events');

  const eventTypes: EventConfig[] = [
    { key: 'midsummer', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'christmas', image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'weddings', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop', status: 'coming-2026' },
    { key: 'corporate', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
  ];

  const venues: EventConfig[] = [
    { key: 'eventLawn', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
    { key: 'forestSetting', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop', status: 'coming-dream' },
  ];

  return (
    <main className="pt-20">
      <PageHero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        image="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2400&auto=format&fit=crop"
        overline="Events & Celebrations"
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
            {eventTypes.map((ev) => (
              <FacilityCard
                key={ev.key}
                title={t(`eventTypes.${ev.key}.title`)}
                description={t(`eventTypes.${ev.key}.description`)}
                image={ev.image}
                status={ev.status}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#2d2820]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#8a7a6a] mb-4 block">
              Venues
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#f4f2eb]">
              {t('calendar.title')}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-8 mb-16">
            {venues.map((v) => (
              <FacilityCard
                key={v.key}
                title={t(`venues.${v.key}.title`)}
                description={t(`venues.${v.key}.description`)}
                image={v.image}
                status={v.status}
              />
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['spring', 'summer', 'autumn', 'winter'] as const).map((season) => (
              <div key={season} className="p-6 bg-[#3a352d] rounded">
                <p className="text-[#f4f2eb] text-sm leading-relaxed">{t(`calendar.${season}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f4f2eb] text-center">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-medium mb-6 text-[#2d2820]">
            {t('cta.title')}
          </h2>
          <p className="text-[#6b5a4a] mb-8">{t('cta.note')}</p>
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
