import { Link } from 'react-router-dom';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import { people } from '../data/people';
import { imageBySlug } from '../data/images';
import { Reveal } from './Reveal';

export function PeopleGrid({ compact = false }: { compact?: boolean }) {
  const list = compact ? people.filter((p) => ['peter-i', 'cantemir', 'charles-xii'].includes(p.slug)) : people;

  if (compact) {
    return (
      <div className="grid gap-5 sm:grid-cols-3">
        {list.map((person) => {
          const image = imageBySlug[person.image];
          return (
            <Link
              key={person.slug}
              to={`/people#${person.slug}`}
              className="group block border border-gold/25 bg-cream/50 transition-colors hover:bg-paper/40"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-ui text-[8.5px] uppercase tracking-[0.16em] text-gold-light/85">
                    {person.life}
                  </p>
                  <h3 className="mt-1 font-display text-[26px] font-semibold leading-none text-cream">
                    {person.name}
                  </h3>
                  <p className="mt-1.5 font-body text-[11.5px] leading-snug text-cream/65">{person.role}</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="font-body text-[12.5px] leading-snug text-muted">{person.lead}</span>
                <ArrowRight size={14} className="ml-2 shrink-0 text-burgundy" />
              </div>
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-16 lg:space-y-24">
      {list.map((person, index) => {
        const image = imageBySlug[person.image];
        const reversed = index % 2 === 1;
        return (
          <Reveal key={person.slug}>
            <article
              id={person.slug}
              className="grid scroll-mt-28 items-start gap-8 border-t border-gold/30 pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14"
            >
              <div className={reversed ? 'lg:order-2' : ''}>
                <div className="frame-portrait">
                  <div className="relative aspect-[3/4] overflow-hidden bg-paper">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-start justify-between gap-3">
                  <p className="max-w-[75%] font-ui text-[8.5px] uppercase leading-relaxed tracking-[0.12em] text-muted">
                    {image.title} · {image.creator}
                  </p>
                  <a
                    href={image.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 font-ui text-[8.5px] uppercase tracking-[0.1em] text-burgundy underline underline-offset-2"
                  >
                    источник
                  </a>
                </div>
                <p className="mt-2 font-ui text-[8.5px] uppercase tracking-[0.12em] text-gold-dim">
                  {image.date} · {image.license}
                </p>
              </div>

              <div className={reversed ? 'lg:order-1' : ''}>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-gold-dim">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px w-10 bg-gold/50" />
                  <span className="font-ui text-[9px] uppercase tracking-[0.16em] text-burgundy">{person.role}</span>
                </div>
                <h3 className="mt-3 font-display text-[clamp(34px,4vw,52px)] font-semibold leading-[0.98] text-ink">
                  {person.name}
                </h3>
                <p className="mt-1 font-ui text-[10px] uppercase tracking-[0.14em] text-muted">
                  {person.fullName} · {person.life}
                </p>
                <p className="mt-5 border-l-2 border-gold/60 pl-4 font-display text-[clamp(19px,1.8vw,23px)] italic leading-snug text-burgundy">
                  {person.lead}
                </p>

                <div className="mt-5 font-body text-[15px] leading-relaxed text-graphite/85">
                  {person.biography.map((paragraph) => (
                    <p key={paragraph} className="mb-3">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-5 border border-gold/35 bg-paper/20 p-4">
                  <p className="font-ui text-[8.5px] uppercase tracking-[0.18em] text-gold-dim">
                    Участие в событиях 1711 года
                  </p>
                  <p className="mt-2 font-body text-[14.5px] leading-relaxed text-graphite/90">
                    {person.inCampaign}
                  </p>
                </div>

                <div className="mt-4 grid gap-px border border-gold/25 bg-gold/20 sm:grid-cols-3">
                  {person.facts.map((fact) => (
                    <div key={fact.label} className="bg-cream/70 px-3 py-2.5">
                      <p className="font-ui text-[8px] uppercase tracking-[0.14em] text-gold-dim">{fact.label}</p>
                      <p className="mt-1 font-body text-[12.5px] font-bold leading-snug text-ink">{fact.value}</p>
                    </div>
                  ))}
                </div>

                {person.caution && (
                  <div className="mt-4 flex items-start gap-2.5 border-l border-burgundy/50 pl-3">
                    <AlertTriangle size={14} className="mt-1 shrink-0 text-burgundy" />
                    <p className="font-body text-[12.5px] leading-relaxed text-muted">
                      <strong className="font-bold text-ink">Важно: </strong>
                      {person.caution}
                    </p>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
