import { PageHeader } from '../components/PageHero';
import { CampaignMap } from '../components/CampaignMap';
import { Figure } from '../components/Figure';
import { imageBySlug } from '../data/images';
import { mapPoints, mapRoutes } from '../data/map';
import { ArrowRight, Info } from 'lucide-react';

export function MapPage() {
  const visscher = imageBySlug['visscher-stanilesti-map'];
  const danube = imageBySlug['visscher-danube-map'];

  return (
    <>
      <PageHeader
        kicker="Карта · учебная реконструкция"
        title="Театр Прутского похода"
        lead="Интерактивная карта Молдавии, Подолии и нижнего Дуная. Маршруты и расположение войск восстановлены по опорным пунктам и обозначены как реконструкция — мы не выдаём их за точные данные 1711 года."
        meta={['Приближение и перетаскивание', '18 точек с пояснениями', 'Natural Earth 1:10m']}
        image="images/visscher-danube-map.jpg"
      />

      <section className="py-12 lg:py-16">
        <div className="container-archive">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Интерактивная карта</p>
              <h2 className="mt-2 font-display text-[28px] font-semibold text-ink sm:text-[34px]">
                Прут, Дунай и путь армии
              </h2>
            </div>
            <p className="max-w-md font-body text-[13px] leading-relaxed text-muted">
              Нажмите на точку, чтобы прочитать справку. Масштаб меняется колесом мыши или
              кнопками. На мобильном карту можно перетаскивать пальцем.
            </p>
          </div>

          <CampaignMap />

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="border-l-2 border-burgundy/60 pl-4">
              <p className="eyebrow">Маршруты</p>
              {mapRoutes.map((route) => (
                <div key={route.id} className="mt-3">
                  <p className="font-display text-[19px] font-semibold text-ink">{route.name}</p>
                  <p className="mt-1 font-body text-[13px] leading-relaxed text-muted">{route.note}</p>
                </div>
              ))}
            </div>
            <div className="border-l-2 border-gold/60 pl-4">
              <p className="eyebrow">Условные обозначения</p>
              <ul className="mt-3 space-y-2 font-body text-[13px] leading-snug text-graphite/85">
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-burgundy" /> Русские пункты и войска
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3d5a45]" /> Османские крепости
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2e4a6b]" /> Шведский лагерь
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8b6d3b]" /> Молдавская столица
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3b3630]" /> Нейтральные пункты
                </li>
              </ul>
            </div>
            <div className="border-l-2 border-ink/30 pl-4">
              <p className="eyebrow">Честно о точности</p>
              <p className="mt-3 font-body text-[13px] leading-relaxed text-muted">
                Мы знаем, что армия прошла через Киев, Подолию, Сороки, Яссы и вышла к Пруту. Но
                точная линия ежедневных переходов, места стоянок и расположение обозов в источниках
                не зафиксированы. Поэтому маршрут на карте — учебная реконструкция.
              </p>
              <a
                href="https://www.naturalearthdata.com/"
                target="_blank"
                rel="noreferrer"
                className="link-underline mt-4"
              >
                Геоданные Natural Earth <ArrowRight size={11} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-gold/25 bg-cream-deep/40 py-12 lg:py-16">
        <div className="container-archive">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Точки на карте</p>
              <h2 className="mt-2 font-display text-[28px] font-semibold text-ink sm:text-[34px]">
                Что происходило в этих местах
              </h2>
            </div>
            <p className="font-ui text-[9px] uppercase tracking-[0.12em] text-muted">
              {mapPoints.length} пунктов · даты по новому стилю
            </p>
          </div>
          <div className="mt-7 grid gap-px border border-gold/30 bg-gold/25 sm:grid-cols-2 lg:grid-cols-3">
            {mapPoints.map((point) => (
              <div key={point.id} className="bg-cream p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-[22px] font-semibold leading-tight text-ink">{point.name}</h3>
                  {point.date && (
                    <span className="shrink-0 font-ui text-[8px] uppercase tracking-[0.1em] text-burgundy">
                      {point.date}
                    </span>
                  )}
                </div>
                <p className="mt-1 font-ui text-[8.5px] uppercase tracking-[0.12em] text-gold-dim">{point.short}</p>
                <p className="mt-2 font-body text-[12.5px] leading-relaxed text-muted">{point.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-archive grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Figure
            image={visscher}
            caption="Прижизненный план сражения на Пруте, 1711 год. Показывает, как современники представляли расположение лагерей; это исторический памятник, а не точная схема."
            ratio="map"
          />
          <Figure
            image={danube}
            caption="Карта нижнего Дуная около 1700 года. Интерактивная карта построена на современных геоданных, а эта карта показывает, как регион видели в эпоху Петра."
            ratio="map"
          />
        </div>
        <div className="container-archive mt-6 flex items-start gap-3 border border-gold/35 bg-paper/25 p-4">
          <Info size={16} className="mt-0.5 shrink-0 text-gold-dim" />
          <p className="font-body text-[13px] leading-relaxed text-muted">
            Исторические карты и интерактивная карта — разные инструменты. Первые передают
            представления эпохи, вторая помогает ориентироваться в географии. Не стоит искать на
            старинной гравюре точные координаты: их там нет.
          </p>
        </div>
      </section>
    </>
  );
}
