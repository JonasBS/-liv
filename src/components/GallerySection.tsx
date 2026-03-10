'use client';

import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1400&auto=format&fit=crop',
    alt: 'Værelse interiør',
    span: 'col-span-2 row-span-2',
    label: 'Interiør',
  },
  {
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop',
    alt: 'Sauna',
    span: 'col-span-1 row-span-1',
    label: 'Sauna',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
    alt: 'Bryggeri',
    span: 'col-span-1 row-span-1',
    label: 'Bryggeri',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop',
    alt: 'Udsigt',
    span: 'col-span-1 row-span-2',
    label: 'Kysten',
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    alt: 'Morgenmad',
    span: 'col-span-1 row-span-1',
    label: 'Morgenmad',
  },
  {
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
    alt: 'Gården',
    span: 'col-span-2 row-span-1',
    label: 'Gården',
  },
];

export const GallerySection = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.05 });

  return (
    <section className="py-32 lg:py-44 bg-[#2d2820] relative overflow-hidden">
      {/* Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />

      <div className="max-w-7xl mx-auto px-8 lg:px-12 relative">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 lg:mb-20 reveal ${headerVisible ? 'revealed' : ''}`}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className={`h-[1px] bg-[#b8a890]/40 transition-all duration-[1500ms] ${headerVisible ? 'w-12' : 'w-0'}`} />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a7a6a]">
              Galleri
            </span>
            <span className={`h-[1px] bg-[#b8a890]/40 transition-all duration-[1500ms] ${headerVisible ? 'w-12' : 'w-0'}`} />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#f4f2eb] leading-tight">
            Øjeblikke fra ØLIV
          </h2>
        </div>

        {/* Masonry grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 auto-rows-[180px] lg:auto-rows-[240px]"
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`image-hover relative ${image.span} cursor-pointer group reveal-scale ${gridVisible ? 'revealed' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              role="button"
              tabIndex={0}
              aria-label={`Se billede: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
              />
              {/* Hover overlay with label */}
              <div className="absolute inset-0 bg-[#1c1a17]/0 group-hover:bg-[#1c1a17]/40 transition-all duration-700" />

              {/* Hover label */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#f4f2eb] font-light">
                  {image.label}
                </span>
              </div>

              {/* Architectural frame on hover */}
              <div className="absolute inset-4 border border-[#f4f2eb]/0 group-hover:border-[#f4f2eb]/20 transition-all duration-700 pointer-events-none" />

              {/* Corner accents on hover */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#f4f2eb]/0 group-hover:border-[#f4f2eb]/30 transition-all duration-500" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#f4f2eb]/0 group-hover:border-[#f4f2eb]/30 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
