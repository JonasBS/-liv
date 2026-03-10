export type FacilityStatus = 'available' | 'coming-2026' | 'coming-dream';

export type Facility = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  image: string;
  status: FacilityStatus;
  href?: string;
};

export type Zone = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  color: string;
  status: FacilityStatus;
  href: string;
  image: string;
  facilities?: Facility[];
};
