import Image from 'next/image';

type PageHeroProps = {
  title: string;
  subtitle: string;
  image: string;
  overline?: string;
  dark?: boolean;
};

export const PageHero = ({ title, subtitle, image, overline, dark = false }: PageHeroProps) => {
  if (dark) {
    return (
      <section className="relative h-[60vh] min-h-[400px] flex items-end">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          priority
          unoptimized={image.startsWith('http')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1a17]/80 via-[#1c1a17]/30 to-[#1c1a17]/10" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 lg:pb-24 w-full">
          {overline && (
            <span className="inline-block text-[#c8c0b0] text-[11px] tracking-[0.3em] uppercase mb-4">
              {overline}
            </span>
          )}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            {title}
          </h1>
          <p className="text-[#ddd8cc] text-lg max-w-xl leading-relaxed">
            {subtitle}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-[#f4f2eb] text-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {overline && (
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#8a7a6a] mb-4 block">
            {overline}
          </span>
        )}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-[0.05em] mb-6 text-[#2d2820]">
          {title}
        </h1>
        <p className="text-xl text-[#6b5a4a] max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
