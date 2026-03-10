'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { StatusBadge } from './StatusBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { type FacilityStatus } from '@/types/facility';

type ZoneConfig = {
  id: string;
  href: string;
  image: string;
  color: string;
  status: FacilityStatus;
};

const zones: ZoneConfig[] = [
  {
    id: 'leisure',
    href: '/oplevelser/leisure',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop',
    color: '#c87533',
    status: 'coming-2026',
  },
  {
    id: 'adventures',
    href: '/oplevelser/eventyr',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop',
    color: '#4a7c3f',
    status: 'coming-2026',
  },
  {
    id: 'celebrations',
    href: '/events',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop',
    color: '#c44040',
    status: 'coming-2026',
  },
  {
    id: 'dining',
    href: '/dining',
    image: 'https://images.unsplash.com/photo-1416453072034-c8dbfa2856b5?q=80&w=800&auto=format&fit=crop',
    color: '#b06090',
    status: 'coming-2026',
  },
  {
    id: 'art',
    href: '/oplevelser/kunst',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=800&auto=format&fit=crop',
    color: '#4a6fa5',
    status: 'coming-dream',
  },
  {
    id: 'brewery',
    href: '/bryggeri',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
    color: '#4a5a42',
    status: 'available',
  },
];

export const ZoneOverview = () => {
  const t = useTranslations('zones');
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="py-32 lg:py-44 bg-[#2d2820] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMC41IiBmaWxsPSIjZjRmMmViIi8+PC9zdmc+')] bg-repeat" />
      </div>

      <div className="max-w-7xl mx-auto px-8 lg:px-12 relative">
        <div
          ref={headerRef}
          className={`text-center mb-20 lg:mb-28 reveal ${headerVisible ? 'revealed' : ''}`}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`block h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-12' : 'w-0'}`} />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a7a6a]">
              Oplevelseszoner
            </span>
            <span className={`block h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-12' : 'w-0'}`} />
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#f4f2eb] leading-tight mb-6">
            {t('title')}
          </h2>
          <p className="text-[#9a9080] text-lg font-light leading-relaxed max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {zones.map((zone, index) => (
            <Link
              key={zone.id}
              href={zone.href}
              className={`group block reveal ${gridVisible ? 'revealed' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              tabIndex={0}
              aria-label={t(`${zone.id}.title`)}
            >
              <div className="relative aspect-[4/3] overflow-hidden mb-5">
                <Image
                  src={zone.image}
                  alt={t(`${zone.id}.title`)}
                  fill
                  className={`object-cover transition-all duration-700 ${
                    zone.status === 'available'
                      ? 'group-hover:scale-105'
                      : 'group-hover:scale-105 saturate-[0.8]'
                  }`}
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2d2820]/70 via-[#2d2820]/20 to-transparent" />

                <div
                  className="absolute bottom-0 left-0 right-0 h-1 transition-all duration-500 group-hover:h-1.5"
                  style={{ backgroundColor: zone.color }}
                />

                <div className="absolute top-4 right-4">
                  <StatusBadge status={zone.status} size="sm" />
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-display text-2xl text-[#f4f2eb] group-hover:translate-y-0 translate-y-1 transition-transform duration-500">
                    {t(`${zone.id}.title`)}
                  </h3>
                </div>
              </div>

              <p className="text-[#9a9080] text-sm font-light leading-relaxed group-hover:text-[#b8a890] transition-colors">
                {t(`${zone.id}.description`)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
