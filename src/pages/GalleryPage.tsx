import { PageHeader } from '../components/PageHero';
import { Gallery } from '../components/Gallery';
import { images } from '../data/images';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Исторические изображения"
        title="Галерея архива"
        lead="Портреты, карты, гравюры и документы. Для каждого материала указаны автор, дата, собрание, лицензия и ссылка на источник. Поздние реконструкции отмечены отдельно."
        meta={[`${images.length} материалов`, 'Музейные собрания', 'Проверенные лицензии']}
        image="images/hogarth-battle-prut.jpg"
      />

      <section className="py-12 lg:py-16">
        <div className="container-archive">
          <div className="mb-8 grid gap-6 border-b border-gold/30 pb-7 lg:grid-cols-[1.2fr_0.8fr]">
            <p className="max-w-2xl font-body text-[16px] leading-relaxed text-graphite/85">
              Галерея собрана из оцифровок Wikimedia Commons, музейных коллекций и архивов. Мы
              проверяли не только «красивость» картинки, но и её отношение к теме: например,
              османская миниатюра XVI века полезна как иллюстрация, но не может считаться
              изображением событий 1711 года.
            </p>
            <div className="flex items-start gap-3 border-l-2 border-gold/60 pl-4">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-gold-dim" />
              <p className="font-body text-[13px] leading-relaxed text-muted">
                Картины XIX века (Буланже, Шёнберг, Иванов) — это <strong className="font-bold text-ink">художественные реконструкции</strong>,
                а не свидетельства очевидцев. Мы показываем их как памятники исторического
                воображения.
              </p>
            </div>
          </div>

          <Gallery />

          <div className="mt-12 border-t border-gold/30 pt-6">
            <p className="font-body text-[14px] leading-relaxed text-muted">
              Полный список изображений с лицензиями и ссылками — в файле{' '}
              <span className="font-bold text-ink">IMAGE_SOURCES.md</span> в репозитории, а также на
              странице источников.
            </p>
            <div className="mt-4 flex flex-wrap gap-5">
              <Link to="/sources" className="link-underline">
                Страница источников
              </Link>
              <a
                href="https://commons.wikimedia.org/"
                target="_blank"
                rel="noreferrer"
                className="link-underline"
              >
                Wikimedia Commons
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
