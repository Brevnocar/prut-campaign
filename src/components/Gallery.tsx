import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn } from 'lucide-react';
import { categoryLabels, images, type ImageCategory } from '../data/images';

type Filter = 'all' | ImageCategory;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Все материалы' },
  { id: 'portrait', label: 'Портреты' },
  { id: 'map', label: 'Карты' },
  { id: 'document', label: 'Документы' },
  { id: 'painting', label: 'Живопись' },
  { id: 'engraving', label: 'Гравюры' },
  { id: 'photo', label: 'Фото' },
];

export function Gallery({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(() => {
    const list = filter === 'all' ? images : images.filter((i) => i.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [filter, limit]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') setActive((v) => (v === null ? null : (v + 1) % items.length));
      if (event.key === 'ArrowLeft') setActive((v) => (v === null ? null : (v - 1 + items.length) % items.length));
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [active, items.length]);

  const image = active !== null ? items[active] : null;

  return (
    <div>
      <div className="flex flex-wrap gap-1.5 pb-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setFilter(f.id);
              setActive(null);
            }}
            className={`shrink-0 border px-3 py-2 font-ui text-[9.5px] uppercase tracking-[0.12em] transition-colors ${
              filter === f.id
                ? 'border-burgundy bg-burgundy text-cream'
                : 'border-gold/35 text-muted hover:border-burgundy hover:text-burgundy'
            }`}
            aria-pressed={filter === f.id}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setActive(index)}
            className={`gallery-item group relative overflow-hidden border border-gold/30 bg-paper/30 text-left ${
              item.category === 'portrait' ? 'row-span-2' : ''
            }`}
          >
            <div
              className={`relative overflow-hidden ${
                item.category === 'portrait' ? 'aspect-[3/4]' : item.category === 'map' ? 'aspect-[4/3]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-ui text-[8px] uppercase tracking-[0.18em] text-gold-light/90">
                  {categoryLabels[item.category]} · {item.date}
                </p>
                <p className="mt-1.5 font-display text-[19px] font-semibold leading-tight text-cream">
                  {item.title}
                </p>
                <p className="mt-1 font-body text-[11.5px] leading-snug text-cream/65">{item.creator}</p>
              </div>
              <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center border border-cream/35 bg-ink/25 text-cream/80 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <ZoomIn size={14} />
              </span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-deep/94 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={image.title}
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center border border-cream/30 text-cream transition-colors hover:border-gold-light"
              aria-label="Закрыть галерею"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActive((v) => (v === null ? null : (v - 1 + items.length) % items.length));
              }}
              className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center border border-cream/25 text-cream/80 transition-colors hover:border-gold-light hover:text-cream sm:left-5"
              aria-label="Предыдущее изображение"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActive((v) => (v === null ? null : (v + 1) % items.length));
              }}
              className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center border border-cream/25 text-cream/80 transition-colors hover:border-gold-light hover:text-cream sm:right-5"
              aria-label="Следующее изображение"
            >
              <ChevronRight size={22} />
            </button>

            <div
              className="grid max-h-full w-full max-w-6xl gap-5 overflow-y-auto lg:grid-cols-[1.35fr_0.65fr]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-center bg-ink/60 p-2 sm:p-4">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="border border-gold/25 bg-cream p-5 text-graphite sm:p-7">
                <p className="eyebrow">{categoryLabels[image.category]}</p>
                <h2 className="mt-3 font-display text-[30px] font-semibold leading-[1.05] text-ink">
                  {image.title}
                </h2>
                <dl className="mt-5 space-y-3 border-t border-gold/30 pt-4 text-[13.5px]">
                  <div>
                    <dt className="font-ui text-[8.5px] uppercase tracking-[0.16em] text-gold-dim">Автор</dt>
                    <dd className="mt-0.5 leading-snug">{image.creator}</dd>
                  </div>
                  <div>
                    <dt className="font-ui text-[8.5px] uppercase tracking-[0.16em] text-gold-dim">Дата</dt>
                    <dd className="mt-0.5 leading-snug">{image.date}</dd>
                  </div>
                  <div>
                    <dt className="font-ui text-[8.5px] uppercase tracking-[0.16em] text-gold-dim">Собрание</dt>
                    <dd className="mt-0.5 leading-snug">{image.institution}</dd>
                  </div>
                  <div>
                    <dt className="font-ui text-[8.5px] uppercase tracking-[0.16em] text-gold-dim">Лицензия</dt>
                    <dd className="mt-0.5 leading-snug">{image.license}</dd>
                  </div>
                </dl>
                <p className="mt-5 border-t border-gold/30 pt-4 font-body text-[13.5px] leading-relaxed text-graphite/85">
                  {image.note}
                </p>
                <a
                  href={image.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 border border-burgundy/40 px-4 py-2.5 font-ui text-[9.5px] uppercase tracking-[0.14em] text-burgundy transition-colors hover:bg-burgundy hover:text-cream"
                >
                  Страница источника <ExternalLink size={12} />
                </a>
                <p className="mt-4 font-ui text-[8.5px] uppercase tracking-[0.12em] text-muted">
                  {active !== null ? active + 1 : 0} / {items.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
