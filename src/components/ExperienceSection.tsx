'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { StatusBadge } from './StatusBadge';
import { type FacilityStatus } from '@/types/facility';

type ExperienceConfig = {
  key: string;
  image: string;
  href: string;
  status: FacilityStatus;
};

const experiences: ExperienceConfig[] = [
  {
    key: 'accommodation',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1400&auto=format&fit=crop',
    href: '/overnatning',
    status: 'available',
  },
  {
    key: 'sauna',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop',
    href: '/oplevelser/leisure',
    status: 'available',
  },
  {
    key: 'brewery',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop',
    href: '/bryggeri',
    status: 'available',
  },
  {
    key: 'surroundings',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop',
    href: '/grunden',
    status: 'available',
  },
];

export const ExperienceSection = () => {
  const t = useTranslations('experience');
  const [headerRef, headerVisible] = useScrollReveal();
  const [featureRef, featureVisible] = useScrollReveal({ threshold: 0.1 });
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="py-32 lg:py-44 bg-[#e8e4da] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-[#ddd8cc]/20" />
      </div>

      <div className="max-w-7xl mx-auto px-8 lg:px-12 relative">
        <div
          ref={headerRef}
          className={`max-w-2xl mb-20 lg:mb-28 reveal ${headerVisible ? 'revealed' : ''}`}
        >
          <div className="flex items-center gap-4 mb-8">
            <span className={`block h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-16' : 'w-0'}`} />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a7a6a]">
              Oplevelsen
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#2d2820] leading-tight mb-6">
            {t('title')}
          </h2>
          <p className="text-[#6b5a4a] text-lg font-light leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        {/* Featured Experience */}
        <div
          ref={featureRef}
          className={`relative mb-16 lg:mb-24 reveal-scale ${featureVisible ? 'revealed' : ''}`}
        >
          <Link href={experiences[0].href} className="group block">
            <div className="grid lg:grid-cols-12 items-end">
              <div className="lg:col-span-8 relative">
                <div className="image-hover aspect-[4/3] lg:aspect-[16/10] relative">
                  <Image
                    src={experiences[0].image}
                    alt={t(`${experiences[0].key}.title`)}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2d2820]/50 via-[#2d2820]/10 to-transparent" />
                  <div className="absolute top-6 left-6 w-10 h-10 border-t border-l border-[#f4f2eb]/20" />
                  <div className="absolute bottom-6 right-6 w-10 h-10 border-b border-r border-[#f4f2eb]/20" />
                </div>
              </div>

              <div className="lg:col-span-5 lg:-ml-8 relative z-10 -mt-16 lg:mt-0 lg:-mb-8">
                <div className="bg-[#f4f2eb] p-8 lg:p-12 shadow-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#8a7a6a]">01</span>
                    <StatusBadge status={experiences[0].status} size="sm" />
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl text-[#2d2820] mb-4 group-hover:text-[#4a5a42] transition-colors duration-500">
                    {t(`${experiences[0].key}.title`)}
                  </h3>
                  <p className="text-[#6b5a4a] font-light leading-relaxed mb-6">
                    {t(`${experiences[0].key}.description`)}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase text-[#4a5a42] group-hover:gap-4 transition-all duration-500">
                    Udforsk
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Remaining experiences */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {experiences.slice(1).map((exp, index) => (
            <div
              key={exp.key}
              className={`group reveal ${gridVisible ? 'revealed' : ''}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <Link href={exp.href} className="block">
                <div className="relative">
                  <div className="image-hover aspect-[3/4] relative mb-6 overflow-hidden">
                    <Image
                      src={exp.image}
                      alt={t(`${exp.key}.title`)}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2d2820]/60 via-[#2d2820]/10 to-transparent" />

                    <div className="absolute top-6 left-6 flex items-center gap-2">
                      <span className="font-display text-5xl text-[#f4f2eb]/20">
                        0{index + 2}
                      </span>
                    </div>

                    <div className="absolute top-6 right-6">
                      <StatusBadge status={exp.status} size="sm" />
                    </div>

                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="font-display text-2xl text-[#f4f2eb] mb-2 group-hover:translate-y-0 translate-y-1 transition-transform duration-500">
                        {t(`${exp.key}.title`)}
                      </h3>
                      <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.1em] uppercase text-[#b8a890] opacity-0 group-hover:opacity-100 transition-all duration-500">
                        Udforsk →
                      </span>
                    </div>
                  </div>

                  <p className="text-[#6b5a4a] text-sm font-light leading-relaxed">
                    {t(`${exp.key}.description`).substring(0, 100)}...
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
