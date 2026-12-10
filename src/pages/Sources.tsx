import { PageHeader } from '../components/PageHero';
import { sourceGroups } from '../data/sources';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Scale, BookMarked } from 'lucide-react';

export function Sources() {
  return (
    <>
      <PageHeader
        kicker="Библиография"
        title="Источники"
        lead="Документы, исследования, энциклопедии, архивы и карты, на которых основан сайт. Для каждого источника указано, какие сведения он подтверждает. Там, где историки расходятся, мы показываем разные позиции."
        meta={[`${sourceGroups.reduce((n, g) => n + g.sources.length, 0)} источников`, 'Проверка ссылок', 'Разные историографические традиции']}
        image="images/visscher-danube-map.jpg"
      />

      <section className="py-10 lg:py-14">
        <div className="container-archive">
          <div className="grid gap-8 border-b border-gold/30 pb-9 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <p className="eyebrow">Как мы работали</p>
              <p className="mt-3 max-w-2xl font-body text-[16px] leading-relaxed text-graphite/85">
                Сначала мы собирали факты по академическим публикациям и документам, затем
                сверяли даты и цифры по нескольким источникам. Если данные расходились, в тексте
                появлялся диапазон или оговорка, а не «удобная» цифра. Изображения проверялись по
                музейным карточкам и страницам Wikimedia Commons: автор, дата, собрание, лицензия.
              </p>
            </div>
            <div className="border border-gold/35 bg-paper/20 p-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-gold-dim" />
                <p className="font-ui text-[9px] uppercase tracking-[0.16em] text-gold-dim">Принципы</p>
              </div>
              <ul className="mt-3 space-y-2 font-body text-[12.5px] leading-snug text-muted">
                <li>Не выдавать позднюю картину за документ эпохи.</li>
                <li>Не придумывать речи и диалоги.</li>
                <li>Указывать, где источник противоречит другому.</li>
                <li>Не считать учебную реконструкцию точной картой.</li>
              </ul>
            </div>
          </div>

          <nav className="mt-6 flex flex-wrap gap-2" aria-label="Группы источников">
            {sourceGroups.map((group, index) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="border border-gold/35 px-3 py-2 font-ui text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-burgundy hover:text-burgundy"
              >
                {String(index + 1).padStart(2, '0')} · {group.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="pb-12 lg:pb-16">
        <div className="container-archive space-y-14">
          {sourceGroups.map((group, groupIndex) => (
            <div key={group.id} id={group.id} className="scroll-mt-28">
              <div className="grid gap-4 border-b border-gold/35 pb-5 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div>
                  <p className="font-display text-[44px] italic leading-none text-burgundy/45">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-1 font-display text-[28px] font-semibold leading-tight text-ink">
                    {group.title}
                  </h2>
                </div>
                <p className="max-w-2xl font-body text-[14px] leading-relaxed text-muted">{group.intro}</p>
              </div>

              <div className="mt-6 grid gap-3">
                {group.sources.map((source) => (
                  <article
                    key={source.id}
                    className="group grid gap-3 border border-gold/25 bg-cream/55 p-4 transition-colors hover:bg-paper/35 sm:grid-cols-[1fr_auto] sm:p-5"
                  >
                    <div>
                      <h3 className="font-display text-[22px] font-semibold leading-tight text-ink">
                        {source.title}
                      </h3>
                      <p className="mt-1 font-ui text-[9px] uppercase tracking-[0.12em] text-burgundy">
                        {source.author} · {source.year}
                        {source.publisher ? ` · ${source.publisher}` : ''}
                      </p>
                      <p className="mt-2 font-body text-[13.5px] leading-relaxed text-graphite/80">
                        <span className="font-bold text-ink">Что подтверждает: </span>
                        {source.confirms}
                      </p>
                      {source.note && (
                        <p className="mt-2 border-l border-gold/50 pl-3 font-body text-[12.5px] leading-relaxed text-muted">
                          {source.note}
                        </p>
                      )}
                    </div>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-fit items-center gap-2 self-start border border-burgundy/35 px-3.5 py-2.5 font-ui text-[9px] uppercase tracking-[0.12em] text-burgundy transition-colors hover:bg-burgundy hover:text-cream"
                    >
                      Открыть <ArrowUpRight size={12} />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-gold/25 bg-cream-deep/40 py-12 lg:py-16">
        <div className="container-archive grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="flex items-center gap-2.5">
              <Scale size={17} className="text-burgundy" />
              <p className="eyebrow">Расхождения, которые мы не скрываем</p>
            </div>
            <div className="mt-5 space-y-4">
              <div className="border-l-2 border-burgundy/50 pl-4">
                <p className="font-display text-[20px] font-semibold text-ink">Численность армий</p>
                <p className="mt-1 font-body text-[13.5px] leading-relaxed text-muted">
                  От 38 до 80 тысяч русских, от 120 тысяч османов и 70 тысяч татар — разные
                  источники считают по-разному. Мы приводим диапазоны и указываем, откуда взята
                  цифра.
                </p>
              </div>
              <div className="border-l-2 border-burgundy/50 pl-4">
                <p className="font-display text-[20px] font-semibold text-ink">Дата договора</p>
                <p className="mt-1 font-body text-[13.5px] leading-relaxed text-muted">
                  12 (23) июля — русская традиция; в османских источниках встречаются 21 и 23 июля.
                  Причина — подписание, утверждение и обмен грамотами.
                </p>
              </div>
              <div className="border-l-2 border-burgundy/50 pl-4">
                <p className="font-display text-[20px] font-semibold text-ink">Оценка исхода</p>
                <p className="mt-1 font-body text-[13.5px] leading-relaxed text-muted">
                  Военное поражение, спасение армии или политическая победа Османов? Мы показываем
                  все три позиции, потому что они опираются на разные критерии.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2.5">
              <BookMarked size={17} className="text-gold-dim" />
              <p className="eyebrow">Как цитировать</p>
            </div>
            <div className="mt-5 border border-gold/35 bg-cream p-5">
              <p className="font-body text-[13.5px] leading-relaxed text-graphite/85">
                Если вы используете материалы сайта в школьной работе, укажите:
              </p>
              <p className="mt-3 border-l-2 border-gold pl-3 font-body text-[13px] italic leading-relaxed text-muted">
                Прутский поход Петра I · 1711: учебный цифровой исторический архив. 2026. URL:
                https://brevnocar.github.io/prut-campaign/ (дата обращения).
              </p>
              <p className="mt-3 font-body text-[12.5px] leading-relaxed text-muted">
                Для фактов лучше ссылаться на первоисточники и исследования из этого списка, а не
                только на сайт.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-5">
              <Link to="/gallery" className="link-underline">
                Изображения и лицензии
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
