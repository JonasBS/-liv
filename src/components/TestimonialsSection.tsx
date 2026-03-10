'use client';

import { useTranslations } from 'next-intl';
import { useBooking } from './BookingProvider';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const testimonials = [
  {
    quote: 'Et sted hvor tiden står stille. Vi fandt den ro, vi ledte efter.',
    author: 'Marie & Thomas',
    location: 'København',
  },
  {
    quote: 'Autentisk og ærligt. Ingen unødvendige shows — bare ægte gæstfrihed og fantastisk arkitektur.',
    author: 'Anna',
    location: 'Stockholm',
  },
  {
    quote: 'ØLIV Brew alene er værd at tage til Bornholm for. Kombineret med saunaen, materialerne og roen — perfekt.',
    author: 'Henrik & Louise',
    location: 'Aarhus',
  },
];

export const TestimonialsSection = () => {
  const t = useTranslations('testimonials');
  const { openBooking } = useBooking();
  const [headerRef, headerVisible] = useScrollReveal();
  const [quotesRef, quotesVisible] = useScrollReveal({ threshold: 0.1 });
  const [ctaRef, ctaVisible] = useScrollReveal();

  return (
    <section className="py-32 lg:py-44 bg-[#f4f2eb] relative overflow-hidden">
      {/* Architectural background lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]" preserveAspectRatio="none">
        <line x1="25%" y1="0" x2="25%" y2="100%" stroke="#2d2820" strokeWidth="0.5" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#2d2820" strokeWidth="0.5" />
        <line x1="75%" y1="0" x2="75%" y2="100%" stroke="#2d2820" strokeWidth="0.5" />
      </svg>

      <div className="max-w-7xl mx-auto px-8 lg:px-12 relative">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-20 lg:mb-28 reveal ${headerVisible ? 'revealed' : ''}`}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className={`h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-12' : 'w-0'}`} />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a7a6a]">
              Gæsternes ord
            </span>
            <span className={`h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-12' : 'w-0'}`} />
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#2d2820] leading-tight">
            {t('title')}
          </h2>
        </div>

        {/* Testimonials - Large, centered, one at a time feel */}
        <div
          ref={quotesRef}
          className="grid md:grid-cols-3 gap-12 lg:gap-20 mb-24 lg:mb-32"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative text-center reveal ${quotesVisible ? 'revealed' : ''}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Decorative vertical line */}
              <div className={`mx-auto w-[1px] bg-[#b8a890]/30 mb-8 transition-all duration-[1500ms] ${quotesVisible ? 'h-8' : 'h-0'}`}
                style={{ transitionDelay: `${index * 200 + 400}ms` }}
              />

              <span className="block text-6xl font-display text-[#b8a890]/20 mb-4 leading-none">
                &ldquo;
              </span>
              <blockquote className="font-display text-xl md:text-2xl text-[#2d2820] leading-relaxed mb-8 italic">
                {testimonial.quote}
              </blockquote>
              <div>
                <p className="text-[#4a4238] text-sm font-medium">{testimonial.author}</p>
                <p className="text-[#8a7a6a] text-xs tracking-[0.15em] uppercase mt-1">
                  {testimonial.location}
                </p>
              </div>

              {/* Bottom decorative line */}
              <div className={`mx-auto w-[1px] bg-[#b8a890]/30 mt-8 transition-all duration-[1500ms] ${quotesVisible ? 'h-8' : 'h-0'}`}
                style={{ transitionDelay: `${index * 200 + 600}ms` }}
              />
            </div>
          ))}
        </div>

        {/* CTA - Dramatic, centered */}
        <div
          ref={ctaRef}
          className={`text-center reveal ${ctaVisible ? 'revealed' : ''}`}
        >
          <div className="inline-block relative">
            {/* Architectural frame */}
            <div className="absolute -top-6 -left-6 w-10 h-10 border-t border-l border-[#b8a890]/20" />
            <div className="absolute -bottom-6 -right-6 w-10 h-10 border-b border-r border-[#b8a890]/20" />

            <button
              type="button"
              onClick={() => openBooking()}
              className="px-14 py-5 bg-[#2d2820] text-[#f4f2eb] text-[11px] tracking-[0.2em] uppercase hover:bg-[#4a5a42] transition-all duration-500"
              aria-label={t('cta')}
            >
              {t('cta')}
            </button>
          </div>
          <p className="text-[#8a7a6a] text-sm mt-6 font-light">
            {t('ctaNote')}
          </p>
        </div>
      </div>
    </section>
  );
};
