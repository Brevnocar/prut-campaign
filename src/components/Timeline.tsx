import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoryNames, timeline, type TimelineCategory } from '../data/timeline';

const filters: { id: 'all' | TimelineCategory; label: string }[] = [
  { id: 'all', label: 'Все события' },
  { id: 'diplomacy', label: 'Дипломатия' },
  { id: 'campaign', label: 'Поход' },
  { id: 'war', label: 'Бои' },
  { id: 'treaty', label: 'Договоры' },
  { id: 'aftermath', label: 'Последствия' },
];

export function Timeline({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<'all' | TimelineCategory>('all');
  const [openId, setOpenId] = useState<string | null>('treaty');
  const events = compact ? timeline.slice(0, 9) : timeline.filter((e) => filter === 'all' || e.category === filter);

  if (compact) {
    return (
      <div>
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
          {events.map((event, index) => (
            <Link
              key={event.id}
              to="/timeline"
              className="group relative w-[260px] shrink-0 snap-start border border-gold/30 bg-cream/60 p-5 transition-colors hover:bg-paper/50 sm:w-[290px]"
            >
              <div className="flex items-center justify-between">
                <span className="font-ui text-[9px] uppercase tracking-[0.16em] text-gold-dim">
                  {categoryNames[event.category]}
                </span>
                <span className="font-display text-[13px] italic text-burgundy/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-3 font-ui text-[10px] uppercase tracking-[0.1em] text-burgundy">
                {event.date}
              </p>
              <h3 className="mt-2 font-display text-[23px] font-semibold leading-tight text-ink">
                {event.title}
              </h3>
              <p className="mt-2 font-body text-[13px] leading-snug text-muted">{event.short}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-ui text-[9px] uppercase tracking-[0.12em] text-burgundy opacity-0 transition-opacity group-hover:opacity-100">
                Подробнее <ArrowRight size={11} />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="font-ui text-[9px] uppercase tracking-[0.12em] text-muted">
            Прокрутите, чтобы увидеть больше
          </p>
          <Link to="/timeline" className="link-underline">
            Вся хронология <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-1.5 pb-1">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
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

      <div className="mt-8">
        {events.map((event, index) => {
          const open = openId === event.id;
          return (
            <div key={event.id} className="relative grid gap-4 pb-6 pl-8 sm:grid-cols-[150px_1fr] sm:gap-8 sm:pl-10">
              <div className="absolute bottom-0 left-[5px] top-3 w-px bg-gold/35 sm:left-[7px]" aria-hidden="true" />
              <span
                className={`absolute left-0 top-2.5 h-[11px] w-[11px] border sm:left-[2px] ${
                  open ? 'border-burgundy bg-burgundy' : 'border-gold bg-cream'
                }`}
                aria-hidden="true"
              />
              <div className="sm:pt-1">
                <p className="font-ui text-[9.5px] uppercase tracking-[0.12em] text-burgundy">{event.date}</p>
                {event.place && (
                  <p className="mt-1 font-body text-[12px] leading-snug text-muted">{event.place}</p>
                )}
              </div>
              <div className="border-b border-gold/25 pb-6">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : event.id)}
                  className="group flex w-full items-start justify-between gap-4 text-left"
                  aria-expanded={open}
                >
                  <span>
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-ui text-[8px] uppercase tracking-[0.16em] text-gold-dim">
                        {categoryNames[event.category]}
                      </span>
                      <span className="font-ui text-[8px] uppercase tracking-[0.12em] text-muted">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </span>
                    <span className="mt-1.5 block font-display text-[24px] font-semibold leading-tight text-ink group-hover:text-burgundy sm:text-[28px]">
                      {event.title}
                    </span>
                    <span className="mt-1.5 block font-body text-[14px] leading-relaxed text-muted">
                      {event.short}
                    </span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`mt-7 shrink-0 text-burgundy transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 border-l border-gold/40 pl-4">
                        <p className="font-body text-[14.5px] leading-relaxed text-graphite/85">{event.detail}</p>
                        {event.link && (
                          <Link to={event.link} className="link-underline mt-3">
                            Перейти к разделу <ArrowRight size={11} />
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
        {events.length === 0 && (
          <p className="py-10 text-center font-body text-muted">В этой категории пока нет событий.</p>
        )}
      </div>
    </div>
  );
}
