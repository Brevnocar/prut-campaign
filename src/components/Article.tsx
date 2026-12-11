import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Scale, Lightbulb } from 'lucide-react';
import type { ReactNode } from 'react';
import { sections } from '../data/nav';

export type TocItem = { id: string; label: string };

export function ArticleShell({
  toc,
  children,
  sectionPath,
  sourceLinks,
}: {
  toc: TocItem[];
  children: ReactNode;
  sectionPath: string;
  sourceLinks: { label: string; href: string }[];
}) {
  const index = sections.findIndex((s) => s.path === sectionPath);
  const prev = index > 0 ? sections[index - 1] : null;
  const next = index < sections.length - 1 ? sections[index + 1] : null;

  return (
    <div className="container-archive grid grid-cols-1 gap-12 py-14 lg:grid-cols-[200px_minmax(0,860px)] lg:justify-center lg:gap-16 lg:py-20 2xl:grid-cols-[200px_minmax(0,860px)_minmax(220px,1fr)] 2xl:justify-normal xl:gap-12">
      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <p className="eyebrow">В этом разделе</p>
        <nav className="mt-4 flex flex-wrap gap-2 pb-2 lg:flex-col lg:flex-nowrap lg:gap-0 lg:pb-0" aria-label="Содержание раздела">
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 border border-gold/25 px-3 py-2 font-ui text-[10px] uppercase tracking-[0.12em] leading-snug text-muted transition-colors hover:border-burgundy hover:text-burgundy lg:border-0 lg:border-l lg:border-gold/25 lg:px-4 lg:py-1.5 lg:text-[10.5px] lg:normal-case lg:tracking-[0.06em]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 hidden border-t border-gold/30 pt-5 lg:block 2xl:hidden">
          <p className="font-ui text-[9px] uppercase tracking-[0.18em] text-gold-dim">Источники раздела</p>
          <ul className="mt-3 space-y-2">
            {sourceLinks.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-[12.5px] leading-snug text-muted underline decoration-gold/40 underline-offset-2 transition-colors hover:text-burgundy"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <article className="article-content min-w-0">
        {children}

        <div className="mt-12 border-t border-gold/30 pt-5 lg:hidden">
          <p className="font-ui text-[9px] uppercase tracking-[0.18em] text-gold-dim">Источники раздела</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {sourceLinks.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-[13px] leading-snug text-muted underline decoration-gold/40 underline-offset-2 transition-colors hover:text-burgundy"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-t border-gold/35 pt-6">
          <p className="eyebrow">Проверка и продолжение</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link to="/sources" className="link-underline">
              Все источники <ArrowRight size={12} />
            </Link>
            <Link to="/gallery" className="link-underline">
              Исторические изображения <ArrowRight size={12} />
            </Link>
          </div>
        </div>

        <nav className="mt-12 grid gap-px border border-gold/30 bg-gold/25 sm:grid-cols-2" aria-label="Соседние разделы">
          {prev ? (
            <Link to={prev.path} className="group bg-cream/60 p-5 transition-colors hover:bg-paper/50">
              <span className="flex items-center gap-2 font-ui text-[9px] uppercase tracking-[0.18em] text-gold-dim">
                <ArrowLeft size={11} /> Предыдущий раздел
              </span>
              <span className="mt-2 block font-display text-[22px] font-semibold leading-tight text-ink group-hover:text-burgundy">
                {prev.roman}. {prev.title}
              </span>
            </Link>
          ) : (
            <div className="bg-cream/40 p-5" />
          )}
          {next ? (
            <Link to={next.path} className="group bg-cream/60 p-5 text-right transition-colors hover:bg-paper/50">
              <span className="flex items-center justify-end gap-2 font-ui text-[9px] uppercase tracking-[0.18em] text-gold-dim">
                Следующий раздел <ArrowRight size={11} />
              </span>
              <span className="mt-2 block font-display text-[22px] font-semibold leading-tight text-ink group-hover:text-burgundy">
                {next.roman}. {next.title}
              </span>
            </Link>
          ) : (
            <Link to="/quiz" className="group bg-cream/60 p-5 text-right transition-colors hover:bg-paper/50">
              <span className="flex items-center justify-end gap-2 font-ui text-[9px] uppercase tracking-[0.18em] text-gold-dim">
                Завершение <ArrowRight size={11} />
              </span>
              <span className="mt-2 block font-display text-[22px] font-semibold leading-tight text-ink group-hover:text-burgundy">
                Пройти викторину
              </span>
            </Link>
          )}
        </nav>
      </article>

      <aside className="hidden 2xl:block">
        <div className="sticky top-28 border-l border-gold/30 pl-7">
          <p className="font-ui text-[9px] uppercase tracking-[0.18em] text-gold-dim">Источники раздела</p>
          <ul className="mt-4 space-y-3">
            {sourceLinks.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-[13px] leading-snug text-muted underline decoration-gold/40 underline-offset-2 transition-colors hover:text-burgundy"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 border border-gold/30 bg-paper/25 p-4">
            <p className="font-ui text-[8.5px] uppercase tracking-[0.16em] text-burgundy">Как читать архив</p>
            <p className="mt-2 font-body text-[12.5px] leading-relaxed text-muted">
              Ссылки ведут к документам, исследованиям и музейным карточкам. Даты в источниках могут
              отличаться на 11 дней — это разница старого и нового стиля.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="drop-cap mb-8 font-body text-[clamp(18px,1.55vw,21px)] leading-[1.72] text-ink/90">
      {children}
    </p>
  );
}

export function KeyFacts({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <div className="my-8 grid gap-px border border-gold/35 bg-gold/25 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((f) => (
        <div key={f.label} className="bg-cream px-4 py-4">
          <p className="font-ui text-[9px] uppercase tracking-[0.18em] text-gold-dim">{f.label}</p>
          <p className="mt-1.5 font-display text-[20px] font-semibold leading-tight text-ink">{f.value}</p>
        </div>
      ))}
    </div>
  );
}

export function Callout({
  kind = 'note',
  title,
  children,
}: {
  kind?: 'note' | 'debate' | 'source';
  title: string;
  children: ReactNode;
}) {
  const Icon = kind === 'debate' ? Scale : kind === 'source' ? BookOpen : Lightbulb;
  const styles =
    kind === 'debate'
      ? 'border-burgundy/40 bg-burgundy/[0.045]'
      : kind === 'source'
        ? 'border-ink/25 bg-ink/[0.035]'
        : 'border-gold/45 bg-paper/25';
  const iconColor = kind === 'debate' ? 'text-burgundy' : kind === 'source' ? 'text-ink' : 'text-gold-dim';
  return (
    <div className={`my-8 border-l-2 ${styles} px-5 py-5 sm:px-6`}>
      <div className="flex items-center gap-2.5">
        <Icon size={15} className={iconColor} />
        <p className={`font-ui text-[9.5px] font-medium uppercase tracking-[0.18em] ${iconColor}`}>{title}</p>
      </div>
      <div className="mt-3 font-body text-[15px] leading-relaxed text-graphite/85">{children}</div>
    </div>
  );
}

export function SubTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 font-display text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.08] text-ink">
      {children}
    </h2>
  );
}
