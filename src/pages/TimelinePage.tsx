import { PageHeader } from '../components/PageHero';
import { Timeline } from '../components/Timeline';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';

export function TimelinePage() {
  return (
    <>
      <PageHeader
        kicker="Хронология · 1709–1739"
        title="Хронология похода"
        lead="Более двадцати событий от Полтавы до возвращения Азова. Фильтруйте по категориям, раскрывайте подробности и переходите в разделы исследования."
        meta={['1709–1739', 'Фильтры по темам', 'Две системы дат']}
        image="images/visscher-stanilesti-map.jpg"
      />

      <section className="py-12 lg:py-16">
        <div className="container-archive grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <Timeline />
          </div>
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="border border-gold/35 bg-paper/20 p-5">
              <p className="eyebrow">Как читать даты</p>
              <p className="mt-3 font-body text-[13.5px] leading-relaxed text-muted">
                В 1711 году юлианский календарь отставал от григорианского на 11 дней. Поэтому
                договор датируется 12 июля по старому стилю и 23 июля — по новому. В хронологии
                мы указываем обе даты там, где это важно.
              </p>
            </div>
            <div className="mt-5 flex items-start gap-3 border-l-2 border-burgundy/50 pl-4">
              <Info size={15} className="mt-0.5 shrink-0 text-burgundy" />
              <p className="font-body text-[13px] leading-relaxed text-muted">
                Не все события имеют точную дату в источниках. Если день неизвестен, указан месяц
                или сезон; это не ошибка, а честная передача состояния источников.
              </p>
            </div>
            <div className="mt-8 border-t border-gold/30 pt-5">
              <p className="eyebrow">Перейти к разделам</p>
              <div className="mt-3 flex flex-col gap-2">
                <Link to="/background" className="font-body text-[13.5px] text-burgundy underline underline-offset-2">
                  Историческая обстановка
                </Link>
                <Link to="/prut" className="font-body text-[13.5px] text-burgundy underline underline-offset-2">
                  На реке Прут
                </Link>
                <Link to="/peace" className="font-body text-[13.5px] text-burgundy underline underline-offset-2">
                  Переговоры и мир
                </Link>
                <Link to="/aftermath" className="font-body text-[13.5px] text-burgundy underline underline-offset-2">
                  Итоги и значение
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
