import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { mainNav, sections } from '../data/nav';

export function Header() {
  const [open, setOpen] = useState(false);
  const [researchOpen, setResearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const researchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setResearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (researchRef.current && !researchRef.current.contains(event.target as Node)) {
        setResearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const isResearch = sections.some((s) => s.path === location.pathname);

  return (
    <>
      <div className="relative z-50 hidden h-[30px] items-center justify-between border-b border-gold/15 bg-ink-deep px-[clamp(20px,5vw,76px)] text-cream/55 md:flex">
        <p className="hidden font-ui text-[9px] uppercase tracking-[0.24em] lg:block">
          Цифровой исторический архив · выпуск I · фонд 1711
        </p>
        <p className="ml-auto font-ui text-[9px] uppercase tracking-[0.2em]">
          Учебное исследование · 8В · Иван Демидов
        </p>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? 'border-gold/25 bg-ink/97 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.9)] backdrop-blur-md'
            : 'border-gold/15 bg-ink'
        }`}
      >
        <div className="container-archive flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="group flex items-center gap-3.5" aria-label="На главную">
            <span className="relative grid h-10 w-10 place-items-center border border-gold/60 text-gold-light">
              <span className="font-display text-[15px] leading-none">1711</span>
              <span className="absolute -bottom-1 left-1/2 h-2 w-px -translate-x-1/2 bg-gold/60" />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-[19px] font-semibold leading-none tracking-[0.02em] text-cream">
                Прутский поход
              </span>
              <span className="mt-1 font-ui text-[8.5px] uppercase tracking-[0.3em] text-gold-light/75">
                Пётр I · 1711
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Основная навигация">
            <div className="relative" ref={researchRef}>
              <button
                type="button"
                onClick={() => setResearchOpen((v) => !v)}
                className="nav-link flex items-center gap-1.5"
                data-active={isResearch || researchOpen}
                aria-expanded={researchOpen}
                aria-haspopup="true"
              >
                Исследование
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-300 ${researchOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {researchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22 }}
                    className="absolute left-1/2 top-[calc(100%+16px)] w-[540px] -translate-x-1/2 border border-gold/35 bg-cream p-2 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.55)]"
                  >
                    <div className="mb-2 flex items-center justify-between border-b border-gold/25 px-3 py-2">
                      <span className="eyebrow">Шесть разделов исследования</span>
                      <Link
                        to="/timeline"
                        className="font-ui text-[9px] uppercase tracking-[0.14em] text-burgundy hover:text-gold-dim"
                      >
                        Вся хронология
                      </Link>
                    </div>
                    <div className="grid grid-cols-2">
                      {sections.map((s) => (
                        <Link
                          key={s.path}
                          to={s.path}
                          className="group flex gap-3 border-b border-gold/15 px-3 py-3 transition-colors hover:bg-paper/40"
                        >
                          <span className="mt-0.5 font-display text-[15px] italic text-burgundy/70">
                            {s.roman}
                          </span>
                          <span>
                            <span className="block font-display text-[18px] font-semibold leading-tight text-ink">
                              {s.title}
                            </span>
                            <span className="mt-1 block font-body text-[12px] leading-snug text-muted">
                              {s.lead}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {mainNav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className="nav-link"
                data-active={location.pathname === item.path}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/quiz"
              className="hidden items-center gap-2 border border-gold/60 bg-gold/10 px-4 py-2.5 font-ui text-[10px] uppercase tracking-[0.14em] text-gold-light transition-colors hover:border-gold-light hover:bg-gold/20 hover:text-cream lg:inline-flex"
            >
              Проверить себя
              <ArrowUpRight size={12} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center border border-gold/40 text-cream transition-colors hover:border-gold-light xl:hidden"
              aria-label="Открыть меню"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink text-cream xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Мобильное меню"
          >
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-gold/20 px-5">
              <span className="font-display text-[20px] font-semibold">Прутский поход · 1711</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center border border-gold/40 text-cream hover:border-gold-light"
                aria-label="Закрыть меню"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 px-5 py-7">
              <p className="eyebrow eyebrow-light mb-4">Исследование</p>
              <div className="flex flex-col">
                {sections.map((s) => (
                  <Link
                    key={s.path}
                    to={s.path}
                    className="group flex items-baseline gap-4 border-b border-cream/10 py-3.5"
                  >
                    <span className="w-6 font-display text-[15px] italic text-gold-light/80">{s.roman}</span>
                    <span className="font-display text-[25px] font-medium leading-tight text-cream transition-colors group-hover:text-gold-light">
                      {s.title}
                    </span>
                  </Link>
                ))}
              </div>

              <p className="eyebrow eyebrow-light mb-4 mt-9">Навигация</p>
              <div className="grid grid-cols-2 gap-x-4">
                {mainNav.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="border-b border-cream/10 py-3 font-ui text-[11px] uppercase tracking-[0.16em] text-cream/85"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/"
                  className="border-b border-cream/10 py-3 font-ui text-[11px] uppercase tracking-[0.16em] text-cream/85"
                >
                  Главная
                </Link>
              </div>

              <Link
                to="/quiz"
                className="mt-8 flex items-center justify-between border border-gold/40 px-5 py-4 font-ui text-[11px] uppercase tracking-[0.14em] text-gold-light"
              >
                Пройти викторину
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="shrink-0 border-t border-gold/20 px-5 py-5">
              <p className="font-ui text-[9px] uppercase tracking-[0.18em] text-cream/45">
                © 2026 · Учебный проект · 8В · Иван Демидов
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
