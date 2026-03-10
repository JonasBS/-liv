import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { PageHero } from '@/components/PageHero';
import { ZoneOverview } from '@/components/ZoneOverview';
import { VisionTimeline } from '@/components/VisionTimeline';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'grounds' });
  return {
    title: t('meta.title'),
    description: t('meta.description'),
  };
}

export default async function GrundenPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('grounds');

  return (
    <main className="pt-20">
      <PageHero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2400&auto=format&fit=crop"
        overline="ØLIV Grounds"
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

          <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto mb-16">
            <div className="p-8 bg-white rounded-2xl shadow-sm text-center">
              <h3 className="font-display text-xl font-medium mb-3 text-[#2d2820]">{t('zones.courtyard.title')}</h3>
              <p className="text-[#6b5a4a] text-sm leading-relaxed">{t('zones.courtyard.description')}</p>
            </div>
            <div className="p-8 bg-white rounded-2xl shadow-sm text-center">
              <h3 className="font-display text-xl font-medium mb-3 text-[#2d2820]">{t('zones.gateway.title')}</h3>
              <p className="text-[#6b5a4a] text-sm leading-relaxed">{t('zones.gateway.description')}</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <p className="font-display text-2xl text-[#2d2820]">{t('distances.coast')}</p>
              <p className="text-[11px] tracking-[0.1em] uppercase text-[#8a7a6a] mt-1">{t('distances.title')}</p>
            </div>
            <div className="w-px h-12 bg-[#ddd8cc]" />
            <div>
              <p className="font-display text-2xl text-[#2d2820]">{t('distances.ronne')}</p>
            </div>
            <div className="w-px h-12 bg-[#ddd8cc]" />
            <div>
              <p className="font-display text-2xl text-[#2d2820]">{t('distances.ystad')}</p>
            </div>
          </div>
        </div>
      </section>

      <ZoneOverview />

      <VisionTimeline />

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
