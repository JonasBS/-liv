'use client';

import { useTranslations } from 'next-intl';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const milestoneKeys = ['origin', 'today', 'near', 'dream'] as const;

export const VisionTimeline = () => {
  const t = useTranslations('vision');
  const [headerRef, headerVisible] = useScrollReveal();
  const [timelineRef, timelineVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="py-32 lg:py-44 bg-[#f4f2eb] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        <div
          ref={headerRef}
          className={`text-center mb-20 reveal ${headerVisible ? 'revealed' : ''}`}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`block h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-12' : 'w-0'}`} />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a7a6a]">
              Roadmap
            </span>
            <span className={`block h-[1px] bg-[#b8a890] transition-all duration-[1500ms] ${headerVisible ? 'w-12' : 'w-0'}`} />
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#2d2820] leading-tight mb-6">
            {t('title')}
          </h2>
          <p className="text-[#6b5a4a] text-lg font-light leading-relaxed max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div
          ref={timelineRef}
          className="relative"
        >
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-[#ddd8cc]" />

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {milestoneKeys.map((key, index) => {
              const isActive = key === 'today';
              const isFuture = key === 'near' || key === 'dream';

              return (
                <div
                  key={key}
                  className={`relative reveal ${timelineVisible ? 'revealed' : ''}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Timeline dot */}
                  <div className="hidden lg:flex items-center justify-center mb-8">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        isActive
                          ? 'bg-[#4a5a42] border-[#4a5a42]'
                          : isFuture
                            ? 'bg-transparent border-[#c8c0b0] border-dashed'
                            : 'bg-[#c8c0b0] border-[#c8c0b0]'
                      }`}
                    />
                  </div>

                  <div
                    className={`p-8 rounded-sm ${
                      isActive
                        ? 'bg-[#4a5a42] text-[#f4f2eb]'
                        : isFuture
                          ? 'bg-white border border-dashed border-[#ddd8cc]'
                          : 'bg-white shadow-sm'
                    }`}
                  >
                    <span
                      className={`font-display text-4xl block mb-3 ${
                        isActive ? 'text-[#f4f2eb]/30' : 'text-[#e8e4da]'
                      }`}
                    >
                      {t(`milestones.${key}.year`)}
                    </span>
                    <h3
                      className={`font-display text-xl font-medium mb-3 ${
                        isActive ? 'text-[#f4f2eb]' : 'text-[#2d2820]'
                      }`}
                    >
                      {t(`milestones.${key}.title`)}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isActive ? 'text-[#f4f2eb]/80' : 'text-[#6b5a4a]'
                      }`}
                    >
                      {t(`milestones.${key}.description`)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
