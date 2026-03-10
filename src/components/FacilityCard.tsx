'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { StatusBadge } from './StatusBadge';
import { type FacilityStatus } from '@/types/facility';

type FacilityCardProps = {
  title: string;
  description: string;
  image: string;
  status: FacilityStatus;
  href?: string;
};

export const FacilityCard = ({ title, description, image, status, href }: FacilityCardProps) => {
  const content = (
    <div className="group h-full">
      <div className="relative aspect-[4/3] overflow-hidden mb-5">
        <Image
          src={image}
          alt={title}
          fill
          className={`object-cover transition-transform duration-700 ${
            status === 'available' ? 'group-hover:scale-105' : 'grayscale-[30%] opacity-90'
          }`}
          unoptimized={image.startsWith('http')}
        />
        {status !== 'available' && (
          <div className="absolute inset-0 bg-[#2d2820]/10" />
        )}
        <div className="absolute top-4 left-4">
          <StatusBadge status={status} size="sm" />
        </div>
      </div>
      <h3 className="font-display text-xl text-[#2d2820] mb-2 group-hover:text-[#4a5a42] transition-colors">
        {title}
      </h3>
      <p className="text-[#6b5a4a] text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block" tabIndex={0} aria-label={title}>
        {content}
      </Link>
    );
  }

  return content;
};
