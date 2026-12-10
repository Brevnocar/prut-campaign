import { PageHeader } from '../components/PageHero';
import { PeopleGrid } from '../components/People';
import { people } from '../data/people';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export function PeoplePage() {
  return (
    <>
      <PageHeader
        kicker="Исторические личности"
        title="Люди у Прута"
        lead="Семь портретов и семь разных ролей: царь, его жена, полководцы, молдавский господарь, шведский король и османский визирь. Мы отделяем участие в походе от позднейших легенд."
        meta={['7 биографий', 'Портреты с атрибуцией', 'Без вымышленных диалогов']}
        image="images/cantemir.jpg"
      />

      <section className="border-b border-gold/25 bg-cream-deep/40 py-6">
        <div className="container-archive flex flex-wrap items-center gap-2">
          <span className="mr-2 font-ui text-[9px] uppercase tracking-[0.14em] text-muted">Перейти:</span>
          {people.map((person) => (
            <a
              key={person.slug}
              href={`#${person.slug}`}
              className="border border-gold/30 px-2.5 py-1.5 font-ui text-[9px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-burgundy hover:text-burgundy"
            >
              {person.name}
            </a>
          ))}
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-archive">
          <div className="mb-10 grid gap-6 border-b border-gold/30 pb-8 lg:grid-cols-[1.2fr_0.8fr]">
            <p className="max-w-2xl font-body text-[16px] leading-relaxed text-graphite/85">
              Биография каждого участника дана в контексте эпохи, а не только похода. Это важно:
              Пётр был царём-реформатором, Кантемир — учёным и политиком, Карл XII — королём,
              потерявшим армию, а Балтаджи Мехмед — сановником, чьё решение до сих пор вызывает
              споры. Мы не приписываем им речей, которых нет в источниках.
            </p>
            <div className="flex items-start gap-3 border-l-2 border-burgundy/50 pl-4">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-burgundy" />
              <p className="font-body text-[13px] leading-relaxed text-muted">
                Обратите внимание: А. Д. Меншиков в Прутском походе <strong className="font-bold text-ink">не участвовал</strong>.
                Его карточка добавлена, чтобы развеять распространённое заблуждение.
              </p>
            </div>
          </div>

          <PeopleGrid />

          <div className="mt-14 border-t border-gold/30 pt-6">
            <p className="font-body text-[14px] leading-relaxed text-muted">
              Все портреты взяты из музейных и архивных собраний; под каждым указаны автор, дата,
              собрание и лицензия. Если портрет создан позже события, это специально отмечено.
            </p>
            <div className="mt-4 flex flex-wrap gap-5">
              <Link to="/gallery" className="link-underline">
                Все изображения
              </Link>
              <Link to="/sources" className="link-underline">
                Источники биографий
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
