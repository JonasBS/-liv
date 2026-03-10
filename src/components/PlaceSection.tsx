'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useScrollReveal, useParallax } from '@/hooks/useScrollReveal';

export const PlaceSection = () => {
  const t = useTranslations('place');
  const [headerRef, headerVisible] = useScrollReveal();
  const [imageRef, imageVisible] = useScrollReveal({ threshold: 0.1 });
  const [contentRef, contentVisible] = useScrollReveal();
  const [parallaxRef, parallaxOffset] = useParallax(0.15);

  return (
    <section className="py-32 lg:py-44 bg-[#f4f2eb] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Full-width cinematic image with parallax */}
        <div
          ref={parallaxRef}
          className="relative mb-20 lg:mb-28"
        >
          <div
            ref={imageRef}
            className={`relative aspect-[21/9] overflow-hidden reveal-scale ${imageVisible ? 'revealed' : ''}`}
          >
            <div
              style={{ transform: `translateY(${parallaxOffset}px)` }}
              className="absolute inset-[-10%] transition-transform duration-100"
            >
              <Image
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000&auto=format&fit=crop"
                alt="Bornholm landskab"
                fill
                className="object-cover"
              />
            </div>
            {/* Vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2d2820]/40 via-transparent to-[#2d2820]/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2d2820]/30 via-transparent to-[#2d2820]/30" />

            {/* Corner frames */}
            <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-[#f4f2eb]/15" />
            <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-[#f4f2eb]/15" />
            <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-[#f4f2eb]/15" />
            <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-[#f4f2eb]/15" />

            {/* Centered location badge */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="block text-[9px] tracking-[0.4em] uppercase text-[#b8a890]/70 mb-3">
                  Bornholm, Danmark
                </span>
                <h2 className="font-display text-4xl md:text-5xl lg:text-7xl text-[#f4f2eb] tracking-[0.02em]">
                  {t('title')}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Content grid - asymmetric */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Text content */}
          <div
            ref={headerRef}
            className={`lg:col-span-5 reveal ${headerVisible ? 'revealed' : ''}`}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className={`block h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-16' : 'w-0'}`} />
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a7a6a]">
                ✦ Stedet ✦
              </span>
            </div>

            <div className="space-y-6 text-[#6b5a4a] font-light leading-[1.9]">
              <p className="text-lg">{t('text1')}</p>
              <p>{t('text2')}</p>
              <p>{t('text3')}</p>
            </div>
          </div>

          {/* Info cards + side image */}
          <div
            ref={contentRef}
            className={`lg:col-span-7 reveal-right ${contentVisible ? 'revealed' : ''}`}
          >
            {/* Side image */}
            <div className="image-hover aspect-[4/3] relative mb-8 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop"
                alt="ØLIV gården"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#3a352d]/10 mix-blend-multiply" />
            </div>

            {/* Location details - architectural card */}
            <div className="relative p-8 lg:p-10 bg-[#2d2820] text-[#f4f2eb]">
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#b8a890]/20" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#b8a890]/20" />

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#8a7a6a] mb-4">
                    Adresse
                  </p>
                  <p className="text-[#ddd8cc] font-light leading-relaxed text-sm">
                    Lærkegårdsvej 5<br />
                    3770 Allinge<br />
                    Bornholm
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#8a7a6a] mb-4">
                    Afstand
                  </p>
                  <p className="text-[#ddd8cc] font-light leading-relaxed text-sm">
                    300m til kysten<br />
                    15 min fra Rønne<br />
                    1t færge fra Ystad
                  </p>
                </div>
              </div>

              {/* Coordinates */}
              <div className="mt-8 pt-6 border-t border-[#4a4238]">
                <p className="text-[9px] tracking-[0.25em] uppercase text-[#8a7a6a]/60">
                  55.2700° N, 14.7710° E
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
