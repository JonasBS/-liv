'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Image from 'next/image';
import { useBooking } from './BookingProvider';
import { useEffect, useState } from 'react';

export const Hero = () => {
  const t = useTranslations('hero');
  const { openBooking } = useBooking();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden bg-[#1c1a17]">
      {/* Background image with Ken Burns effect */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2400&auto=format&fit=crop"
          alt="ØLIV - Bornholm kyst"
          fill
          className={`object-cover transition-transform duration-[20000ms] ease-out ${
            isLoaded ? 'scale-110' : 'scale-100'
          }`}
          priority
          quality={90}
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1a17] via-[#1c1a17]/40 to-[#1c1a17]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c1a17]/60 via-transparent to-transparent" />
      </div>

      {/* Architectural line accents */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        <line
          x1="10%"
          y1="0"
          x2="10%"
          y2="100%"
          stroke="rgba(184,168,144,0.08)"
          strokeWidth="1"
        />
        <line
          x1="90%"
          y1="0"
          x2="90%"
          y2="100%"
          stroke="rgba(184,168,144,0.08)"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="85%"
          x2="100%"
          y2="85%"
          stroke="rgba(184,168,144,0.06)"
          strokeWidth="1"
        />
      </svg>

      {/* Corner architectural flourishes */}
      <div
        className={`absolute top-8 left-8 w-16 h-16 border-t border-l border-[#b8a890]/20 transition-all duration-[2000ms] ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1200ms' }}
      />
      <div
        className={`absolute bottom-8 right-8 w-16 h-16 border-b border-r border-[#b8a890]/20 transition-all duration-[2000ms] ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1400ms' }}
      />

      {/* Main content */}
      <div className="relative h-full flex flex-col justify-end pb-24 lg:pb-32 px-8 md:px-12 lg:px-[12%]">
        <div className="max-w-3xl">
          {/* Overline with animated line */}
          <div
            className={`flex items-center gap-4 mb-8 transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <span
              className={`block h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${
                isLoaded ? 'w-12' : 'w-0'
              }`}
              style={{ transitionDelay: '800ms' }}
            />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#b8a890]/80">
              Bornholm · Farm Hospitality
            </span>
          </div>

          {/* Main title - large, dramatic */}
          <h1
            className={`font-display text-[#f4f2eb] text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.04em] leading-[0.9] mb-6 transition-all duration-[1200ms] ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            ØLIV
          </h1>

          {/* Tagline */}
          <p
            className={`font-display text-[#ddd8cc] text-xl md:text-2xl lg:text-3xl font-light leading-relaxed mb-4 transition-all duration-[1200ms] ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            {t('tagline')}
          </p>

          {/* Description */}
          <p
            className={`text-[#b8a890]/80 text-[15px] md:text-base leading-[1.9] max-w-lg mb-10 transition-all duration-[1200ms] ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            {t('description')}
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row items-start sm:items-center gap-6 transition-all duration-[1200ms] ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            <button
              type="button"
              onClick={() => openBooking()}
              className="group relative px-8 py-3.5 bg-[#f4f2eb] text-[#2d2820] text-[12px] tracking-[0.15em] uppercase overflow-hidden transition-all duration-500 hover:bg-[#4a5a42] hover:text-[#f4f2eb]"
              aria-label={t('cta.book')}
            >
              <span className="relative z-10">{t('cta.book')}</span>
            </button>

            <Link
              href="/overnatning"
              className="group flex items-center gap-3 text-[#c8c0b0] hover:text-[#f4f2eb] transition-colors duration-500"
              aria-label={t('cta.explore')}
            >
              <span className="text-[13px] tracking-[0.08em]">
                {t('cta.explore')}
              </span>
              <svg
                className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Bottom info bar */}
        <div
          className={`absolute bottom-8 left-8 right-8 md:left-[12%] md:right-[12%] flex items-center justify-between transition-all duration-[1500ms] ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '1600ms' }}
        >
          <p className="text-[9px] tracking-[0.25em] uppercase text-[#8a7a6a]/60 hidden md:block">
            55.2700° N, 14.7710° E
          </p>
          <p className="text-[9px] tracking-[0.25em] uppercase text-[#8a7a6a]/60">
            300m fra Østersøen · Anno 1780
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 transition-all duration-[1500ms] ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '2000ms' }}
      >
        <span className="text-[8px] tracking-[0.3em] uppercase text-[#8a7a6a]/50">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#b8a890]/40 to-transparent animate-float" />
      </div>
    </section>
  );
};
