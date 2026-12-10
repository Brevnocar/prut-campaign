import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { ReadingProgress } from './ReadingProgress';
import { ScrollToTop } from './ScrollToTop';

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  useEffect(() => {
    const titleMap: Record<string, string> = {
      '/': 'Прутский поход Петра I · 1711',
      '/background': 'Историческая обстановка · Прутский поход',
      '/causes': 'Причины похода · Прутский поход',
      '/campaign': 'Начало похода · Прутский поход',
      '/prut': 'На реке Прут · Прутский поход',
      '/peace': 'Прутский мир · Прутский поход',
      '/aftermath': 'Итоги и значение · Прутский поход',
      '/map': 'Карта похода · Прутский поход',
      '/people': 'Исторические личности · Прутский поход',
      '/gallery': 'Галерея · Прутский поход',
      '/timeline': 'Хронология · Прутский поход',
      '/quiz': 'Викторина · Прутский поход',
      '/sources': 'Источники · Прутский поход',
    };
    document.title = titleMap[location.pathname] ?? 'Страница не найдена · Прутский поход';
  }, [location.pathname]);

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <ReadingProgress />
      <ScrollToTop />
      <Header />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
