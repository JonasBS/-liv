'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const materials = [
  {
    key: 'kalk',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
    color: '#e8e4da',
  },
  {
    key: 'timber',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
    color: '#4a4238',
  },
  {
    key: 'stone',
    image: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?q=80&w=800&auto=format&fit=crop',
    color: '#9a9080',
  },
  {
    key: 'straw',
    image: 'https://images.unsplash.com/photo-1462275646964-a0e3571f4f83?q=80&w=800&auto=format&fit=crop',
    color: '#b8a890',
  },
];

export const MaterialsSection = () => {
  const t = useTranslations('materials');
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });
  const [quoteRef, quoteVisible] = useScrollReveal();
  const [archRef, archVisible] = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="relative py-32 lg:py-44 bg-[#f4f2eb] overflow-hidden">
      {/* Architectural background pattern */}
      <svg
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-[0.03]"
        viewBox="0 0 400 800"
        preserveAspectRatio="none"
      >
        <line x1="100" y1="0" x2="100" y2="800" stroke="#2d2820" strokeWidth="0.5" />
        <line x1="200" y1="0" x2="200" y2="800" stroke="#2d2820" strokeWidth="0.5" />
        <line x1="300" y1="0" x2="300" y2="800" stroke="#2d2820" strokeWidth="0.5" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="#2d2820" strokeWidth="0.5" />
        <line x1="0" y1="400" x2="400" y2="400" stroke="#2d2820" strokeWidth="0.5" />
        <line x1="0" y1="600" x2="400" y2="600" stroke="#2d2820" strokeWidth="0.5" />
      </svg>

      <div className="max-w-7xl mx-auto px-8 lg:px-12 relative">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`max-w-3xl mb-20 lg:mb-28 reveal ${headerVisible ? 'revealed' : ''}`}
        >
          <div className="flex items-center gap-4 mb-8">
            <span className={`block h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-16' : 'w-0'}`} />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a7a6a]">
              {t('overline')}
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#2d2820] leading-[1.1] mb-8">
            {t('title')}
          </h2>
          <p className="text-[#6b5a4a] text-lg lg:text-xl font-light leading-relaxed max-w-2xl">
            {t('subtitle')}
          </p>
        </div>

        {/* Architecture Feature - Large image with overlay text */}
        <div
          ref={archRef}
          className={`relative mb-20 lg:mb-32 reveal-scale ${archVisible ? 'revealed' : ''}`}
        >
          <div className="grid lg:grid-cols-12 gap-0">
            {/* Large architectural image */}
            <div className="lg:col-span-8 relative aspect-[16/10] lg:aspect-[16/9] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
                alt={t('architecture.imageAlt')}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#2d2820]/50 via-transparent to-transparent" />

              {/* Overlaid architectural detail label */}
              <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12">
                <span className="text-[9px] tracking-[0.3em] uppercase text-[#b8a890]/70 block mb-2">
                  {t('architecture.label')}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-[#f4f2eb] leading-tight max-w-sm">
                  {t('architecture.title')}
                </h3>
              </div>

              {/* Corner frame */}
              <div className="absolute top-6 right-6 w-12 h-12 border-t border-r border-[#f4f2eb]/20" />
              <div className="absolute bottom-6 left-6 w-12 h-12 border-b border-l border-[#f4f2eb]/20" />
            </div>

            {/* Side info panel */}
            <div className="lg:col-span-4 bg-[#2d2820] p-8 lg:p-12 flex flex-col justify-center">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#8a7a6a] block mb-2">
                    {t('architecture.detailLabel1')}
                  </span>
                  <p className="text-[#ddd8cc] font-light leading-relaxed text-sm">
                    {t('architecture.detail1')}
                  </p>
                </div>
                <div className="h-[1px] bg-gradient-to-r from-[#4a4238] to-transparent" />
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#8a7a6a] block mb-2">
                    {t('architecture.detailLabel2')}
                  </span>
                  <p className="text-[#ddd8cc] font-light leading-relaxed text-sm">
                    {t('architecture.detail2')}
                  </p>
                </div>
                <div className="h-[1px] bg-gradient-to-r from-[#4a4238] to-transparent" />
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#8a7a6a] block mb-2">
                    {t('architecture.detailLabel3')}
                  </span>
                  <p className="text-[#ddd8cc] font-light leading-relaxed text-sm">
                    {t('architecture.detail3')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Materials Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-20 lg:mb-28"
        >
          {materials.map((material, index) => (
            <div
              key={material.key}
              className={`group reveal ${gridVisible ? 'revealed' : ''}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="material-swatch aspect-[3/4] relative mb-4">
                <Image
                  src={material.image}
                  alt={t(`${material.key}.title`)}
                  fill
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                {/* Material label overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-[#f4f2eb]/60 block mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Materiale
                  </span>
                  <h4 className="font-display text-lg text-[#f4f2eb] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    {t(`${material.key}.title`)}
                  </h4>
                </div>
                {/* Color swatch indicator */}
                <div
                  className="absolute top-4 right-4 w-3 h-3 rounded-full border border-white/30"
                  style={{ backgroundColor: material.color }}
                />
              </div>
              <h4 className="font-display text-lg text-[#2d2820] mb-1">
                {t(`${material.key}.title`)}
              </h4>
              <p className="text-[#8a7a6a] text-sm font-light leading-relaxed">
                {t(`${material.key}.description`)}
              </p>
            </div>
          ))}
        </div>

        {/* Quote / Philosophy */}
        <div
          ref={quoteRef}
          className={`max-w-3xl mx-auto text-center reveal ${quoteVisible ? 'revealed' : ''}`}
        >
          <div className="relative py-12">
            {/* Decorative lines */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-gradient-to-b from-transparent to-[#b8a890]/40" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-gradient-to-t from-transparent to-[#b8a890]/40" />

            <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl text-[#2d2820] leading-[1.4] italic">
              {t('quote')}
            </blockquote>
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#8a7a6a] mt-8">
              {t('quoteAttribution')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
