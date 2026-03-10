'use client';

import { useTranslations } from 'next-intl';
import { type FacilityStatus } from '@/types/facility';

type StatusBadgeProps = {
  status: FacilityStatus;
  size?: 'sm' | 'md';
};

export const StatusBadge = ({ status, size = 'md' }: StatusBadgeProps) => {
  const t = useTranslations('status');

  if (status === 'available') return null;

  const isSmall = size === 'sm';

  if (status === 'coming-2026') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium tracking-[0.05em] uppercase bg-[#4a5a42]/10 text-[#4a5a42] border border-[#4a5a42]/20 rounded-full ${
          isSmall ? 'text-[9px] px-2.5 py-0.5' : 'text-[10px] px-3 py-1'
        }`}
        aria-label={t('coming2026')}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#4a5a42] animate-pulse" />
        {t('coming2026')}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium tracking-[0.05em] uppercase text-[#8a7a6a] border border-dashed border-[#c8c0b0] rounded-full ${
        isSmall ? 'text-[9px] px-2.5 py-0.5' : 'text-[10px] px-3 py-1'
      }`}
      aria-label={t('comingDream')}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#c8c0b0]" />
      {t('comingDream')}
    </span>
  );
};
