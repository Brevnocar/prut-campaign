import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { imageBySlug } from '../data/images';
import { asset } from '../lib/asset';
import type { ResearchSection } from '../data/nav';

type Props = {
  section: ResearchSection;
  facts?: { label: string; value: string }[];
};

export function SectionHero({ section, facts }: Props) {
  const image = imageBySlug[section.image];
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: `url(${asset('images/visscher-danube-map.jpg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          filter: 'sepia(0.4) saturate(0.6)',
          mixBlendMode: 'luminosity',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/70" />
      <div className="pointer-events-none absolute inset-0 hairline-grid opacity-30" />
      <div className="pointer-events-none absolute -right-10 top-0 select-none font-display text-[36vw] font-semibold leading-none text-cream/[0.035] lg:text-[24vw]">
        {section.roman}
      </div>

      <div className="container-archive relative pb-12 pt-10 lg:pb-14 lg:pt-14">
        <div className="flex items-center gap-3 font-ui text-[9.5px] uppercase tracking-[0.18em] text-cream/45">
          <Link to="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-light">
            <ArrowLeft size={12} /> Главная
          </Link>
          <span className="text-gold/50">/</span>
          <Link to="/timeline" className="transition-colors hover:text-gold-light">
            Исследование
          </Link>
          <span className="text-gold/50">/</span>
          <span className="text-cream/70">Раздел {section.roman}</span>
        </div>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="font-display text-[19px] italic text-gold-light">Раздел {section.roman}</span>
              <span className="h-px w-16 bg-gold/50" />
              <span className="eyebrow eyebrow-light hidden sm:inline">Прутский поход · 1711</span>
            </div>
            <h1 className="display max-w-2xl text-[clamp(42px,6vw,80px)] text-cream">{section.title}</h1>
            <p className="mt-6 max-w-xl font-body text-[clamp(16px,1.35vw,19px)] leading-relaxed text-cream/72">
              {section.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-cream/15 pt-5 font-ui text-[10px] uppercase tracking-[0.15em] text-cream/45">
              <span>Пётр I · 1711</span>
              <span className="h-1 w-1 rounded-full bg-gold/60" />
              <span>Молдавия · Прут · Дунай</span>
              <span className="h-1 w-1 rounded-full bg-gold/60" />
              <span>Учебное исследование</span>
            </div>
          </div>

          {image && (
            <figure className="relative hidden lg:block">
              <div className="frame-portrait frame-portrait-dark">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                </div>
              </div>
              <figcaption className="mt-3 flex items-start justify-between gap-4 font-ui text-[9px] uppercase leading-relaxed tracking-[0.12em] text-cream/45">
                <span className="max-w-[80%]">{image.title}</span>
                <span className="whitespace-nowrap text-gold-light/65">{image.date}</span>
              </figcaption>
            </figure>
          )}
        </div>

        {facts && (
          <div className="mt-10 grid grid-cols-1 gap-px border-t border-cream/15 bg-cream/15 min-[480px]:grid-cols-2 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-ink/80 px-5 py-4">
                <p className="font-ui text-[9px] uppercase tracking-[0.18em] text-gold-light/70">{fact.label}</p>
                <p className="mt-1.5 font-display text-[21px] font-medium leading-tight text-cream">{fact.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

type PageHeaderProps = {
  kicker: string;
  title: string;
  lead: string;
  meta?: string[];
  image?: string;
};

export function PageHeader({ kicker, title, lead, meta, image }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-gold/20 bg-ink text-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: `url(${asset(image ?? 'images/visscher-stanilesti-map.jpg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'sepia(0.5) saturate(0.5) contrast(0.9)',
          mixBlendMode: 'luminosity',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/55" />
      <div className="container-archive relative py-14 lg:py-20">
        <div className="flex items-center gap-4">
          <span className="eyebrow eyebrow-light">{kicker}</span>
          <span className="h-px w-14 bg-gold/50" />
        </div>
        <h1 className="display mt-5 max-w-4xl text-[clamp(44px,7vw,92px)] text-cream">{title}</h1>
        <p className="mt-6 max-w-2xl font-body text-[clamp(16px,1.35vw,19px)] leading-relaxed text-cream/68">
          {lead}
        </p>
        {meta && (
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-ui text-[10px] uppercase tracking-[0.15em] text-cream/45">
            {meta.map((m) => (
              <span key={m} className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-gold/60" />
                {m}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
