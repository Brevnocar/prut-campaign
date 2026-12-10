import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-ink py-20 text-cream">
      <div className="pointer-events-none absolute inset-0 hairline-grid opacity-20" />
      <div className="container-archive relative">
        <Compass size={28} className="text-gold/70" />
        <p className="eyebrow eyebrow-light mt-6">Ошибка 404</p>
        <h1 className="display mt-3 text-[clamp(48px,8vw,96px)] text-cream">
          Страница не найдена
        </h1>
        <p className="mt-5 max-w-lg font-body text-[16px] leading-relaxed text-cream/60">
          Похоже, этот документ не сохранился в архиве. Вернитесь на главную или откройте карту
          похода.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn-primary">
            <ArrowLeft size={14} /> На главную
          </Link>
          <Link to="/map" className="btn-ghost">
            Карта похода
          </Link>
        </div>
      </div>
    </section>
  );
}
