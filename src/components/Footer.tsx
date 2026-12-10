import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { authorLine, mainNav, otherProjects, sections } from '../data/nav';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/25 bg-ink-deep text-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #d6b87c 0.6px, transparent 0.8px), radial-gradient(circle at 70% 60%, #d6b87c 0.5px, transparent 0.7px)',
          backgroundSize: '44px 44px, 66px 66px',
        }}
      />
      <div className="container-archive relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr_1fr]">
          <div>
            <p className="eyebrow eyebrow-light">Цифровой исторический архив</p>
            <p className="mt-5 max-w-md font-display text-[34px] font-semibold leading-[1.02] text-cream sm:text-[42px]">
              Прутский поход
              <span className="block italic text-gold-light">Петра I · 1711</span>
            </p>
            <p className="mt-5 max-w-sm font-body text-[14px] leading-relaxed text-cream/60">
              Учебное исследование о кампании, которая сохранила армию, но стоила России Азова и
              выхода к Азовскому морю. Все исторические утверждения снабжены ссылками на источники.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/sources"
                className="inline-flex items-center gap-2 border border-gold/45 px-4 py-3 font-ui text-[10px] uppercase tracking-[0.14em] text-gold-light transition-colors hover:bg-gold/10"
              >
                Источники
                <ArrowUpRight size={12} />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 border border-cream/20 px-4 py-3 font-ui text-[10px] uppercase tracking-[0.14em] text-cream/75 transition-colors hover:border-gold/50 hover:text-cream"
              >
                Галерея
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Разделы исследования</p>
            <ul className="mt-5 space-y-2.5">
              {sections.map((s) => (
                <li key={s.path}>
                  <Link
                    to={s.path}
                    className="group inline-flex items-baseline gap-2.5 font-body text-[14px] text-cream/65 transition-colors hover:text-cream"
                  >
                    <span className="font-display text-[12px] italic text-gold/70">{s.roman}</span>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Навигация</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              <li>
                <Link to="/" className="font-body text-[14px] text-cream/65 hover:text-cream">
                  Главная
                </Link>
              </li>
              {mainNav.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="font-body text-[14px] text-cream/65 hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 border border-gold/25 p-4">
              <p className="font-ui text-[9px] uppercase tracking-[0.2em] text-gold-light/80">
                Дата в фокусе
              </p>
              <p className="mt-2 font-display text-[22px] leading-none text-cream">
                12 (23) июля 1711
              </p>
              <p className="mt-2 font-body text-[12.5px] leading-snug text-cream/55">
                Подписан Прутский мирный договор
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gold/25 pt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[30px] font-semibold leading-none text-cream sm:text-[38px]">
              Другие исторические исследования
            </h2>
            <p className="max-w-sm font-body text-[13px] leading-snug text-cream/45">
              Серия школьных проектов об эпохе Петра Великого. Сайты открываются в новых вкладках.
            </p>
          </div>
          <div className="grid gap-px border border-gold/20 bg-gold/20 sm:grid-cols-2 lg:grid-cols-4">
            {otherProjects.map((project, index) => (
              <a
                key={project.href}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group relative bg-ink px-5 py-6 transition-colors duration-300 hover:bg-ink-soft"
              >
                <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-gold/70">
                  0{index + 1}
                </span>
                <p className="mt-4 font-display text-[22px] font-semibold leading-tight text-cream group-hover:text-gold-light">
                  {project.title}
                </p>
                <p className="mt-1 font-body text-[12px] leading-snug text-cream/45">
                  {project.subtitle}
                </p>
                <ArrowUpRight
                  size={16}
                  className="absolute right-4 top-5 text-gold/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-light"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-ui text-[10px] uppercase tracking-[0.17em] text-cream/50">{authorLine}</p>
          <div className="flex items-center gap-5">
            <Link
              to="/sources"
              className="font-ui text-[10px] uppercase tracking-[0.14em] text-cream/50 hover:text-gold-light"
            >
              Библиография
            </Link>
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-[0.14em] text-gold-light/80 hover:text-gold-light"
            >
              Наверх <ArrowUp size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
