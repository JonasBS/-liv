import { Hero } from '@/components/Hero';
import { MaterialsSection } from '@/components/MaterialsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ZoneOverview } from '@/components/ZoneOverview';
import { SeasonsSection } from '@/components/SeasonsSection';
import { PlaceSection } from '@/components/PlaceSection';
import { GallerySection } from '@/components/GallerySection';
import { TestimonialsSection } from '@/components/TestimonialsSection';

export default function HomePage() {
  return (
    <main className="grain-overlay">
      <Hero />
      <MaterialsSection />
      <ExperienceSection />
      <ZoneOverview />
      <PlaceSection />
      <SeasonsSection />
      <GallerySection />
      <TestimonialsSection />
    </main>
  );
}
