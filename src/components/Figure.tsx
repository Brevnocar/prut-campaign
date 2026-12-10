import { ExternalLink, Info } from 'lucide-react';
import type { ArchiveImage } from '../data/images';
import { categoryLabels } from '../data/images';

type FigureProps = {
  image: ArchiveImage;
  caption?: string;
  dark?: boolean;
  className?: string;
  ratio?: 'portrait' | 'landscape' | 'square' | 'map';
  priority?: boolean;
  showMeta?: boolean;
};

const ratioClass = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[16/10]',
  square: 'aspect-square',
  map: 'aspect-[4/3]',
};

export function Figure({
  image,
  caption,
  dark = false,
  className = '',
  ratio = 'landscape',
  priority = false,
  showMeta = true,
}: FigureProps) {
  return (
    <figure className={`group ${className}`}>
      <div className={`frame-portrait ${dark ? 'frame-portrait-dark' : ''}`}>
        <div className={`relative overflow-hidden bg-ink/20 ${ratioClass[ratio]}`}>
          <img
            src={image.src}
            alt={image.alt}
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-60" />
        </div>
      </div>
      <figcaption className={`mt-4 border-l pl-4 ${dark ? 'border-gold/45 text-cream/70' : 'border-gold/50 text-muted'}`}>
        {caption && <p className={`text-[14.5px] leading-relaxed ${dark ? 'text-cream/85' : 'text-graphite/90'}`}>{caption}</p>}
        {showMeta && (
          <p className="mt-1.5 font-ui text-[10px] uppercase tracking-[0.12em] leading-relaxed opacity-80">
            {image.creator} · {image.date} · {image.license}
          </p>
        )}
        {showMeta && (
          <a
            href={image.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-[0.12em] text-burgundy transition-colors hover:text-gold-dim"
          >
            <span>{categoryLabels[image.category]} · источник</span>
            <ExternalLink size={11} />
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export function FigureNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 flex items-start gap-3 border border-gold/30 bg-paper/30 px-4 py-3 text-[13.5px] leading-relaxed text-muted">
      <Info size={15} className="mt-1 shrink-0 text-gold-dim" />
      <div>{children}</div>
    </div>
  );
}
