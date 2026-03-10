'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export const Footer = () => {
  const t = useTranslations('footer');

  return (
    <footer className="bg-[#2d2820] text-[#9a9080] pt-20 pb-10" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="font-display text-2xl tracking-[0.15em] uppercase text-[#f4f2eb] mb-4 block">
              ØLIV
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              {t('tagline')}
            </p>
          </div>

          {/* Ophold & Oplevelser */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-[#f4f2eb] mb-4">
              {t('links.accommodation')}
            </h4>
            <div className="flex flex-col gap-2.5">
              <Link href="/overnatning" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.accommodation')}
              </Link>
              <Link href="/oplevelser/leisure" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.leisure')}
              </Link>
              <Link href="/oplevelser/eventyr" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.adventures')}
              </Link>
              <Link href="/oplevelser/kunst" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.art')}
              </Link>
              <Link href="/bryggeri" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.brewery')}
              </Link>
            </div>
          </div>

          {/* Mad & Events */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-[#f4f2eb] mb-4">
              {t('links.dining')} & {t('links.events')}
            </h4>
            <div className="flex flex-col gap-2.5">
              <Link href="/dining" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.dining')}
              </Link>
              <Link href="/events" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.events')}
              </Link>
              <Link href="/grunden" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.grounds')}
              </Link>
            </div>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-[#f4f2eb] mb-4">
              {t('links.about')}
            </h4>
            <div className="flex flex-col gap-2.5">
              <Link href="/om-os" className="text-sm hover:text-[#f4f2eb] transition-colors">
                {t('links.about')}
              </Link>
              <p className="text-sm">Lærkegårdsvej 5</p>
              <p className="text-sm">3770 Allinge, Bornholm</p>
              <a href="mailto:hej@oeliv.dk" className="text-sm hover:text-[#f4f2eb] transition-colors">
                hej@oeliv.dk
              </a>
              <a href="tel:+4512345678" className="text-sm hover:text-[#f4f2eb] transition-colors">
                +45 12 34 56 78
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#4a4238] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] tracking-[0.1em] text-[#6b5a4a]">
            &copy; {new Date().getFullYear()} ØLIV. Alle rettigheder forbeholdes.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com/oeliv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] tracking-[0.1em] uppercase text-[#6b5a4a] hover:text-[#f4f2eb] transition-colors"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <span className="text-[#4a4238]">·</span>
            <Link
              href="/om-os"
              className="text-[11px] tracking-[0.1em] uppercase text-[#6b5a4a] hover:text-[#f4f2eb] transition-colors"
            >
              Privatlivspolitik
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
