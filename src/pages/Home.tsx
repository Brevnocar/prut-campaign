import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Map, Shield, Compass, ScrollText } from 'lucide-react';
import { asset } from '../lib/asset';
import { imageBySlug } from '../data/images';
import { sections } from '../data/nav';
import { CampaignMap } from '../components/CampaignMap';
import { Timeline } from '../components/Timeline';
import { PeopleGrid } from '../components/People';
import { Gallery } from '../components/Gallery';
import { Reveal } from '../components/Reveal';

const heroFacts = [
  { label: 'Договор', value: '12 (23) июля 1711' },
  { label: 'Русские силы', value: '≈ 38–47 тыс.' },
  { label: 'Османы и татары', value: 'до 190 тыс.' },
  { label: 'Главная потеря', value: 'Азов и флот' },
];

const keyDates = [
  { year: '1709', text: 'Полтава. Карл XII бежит в османские владения.' },
  { year: '1710', text: '20 ноября Османская империя объявляет войну России.' },
  { year: '1711', text: 'Поход к Пруту, окружение и Прутский мир.' },
  { year: '1713', text: 'Адрианопольский мир подтверждает условия.' },
  { year: '1739', text: 'Азов возвращается России по Белградскому миру.' },
];

export function Home() {
  const peter = imageBySlug['peter-i-kneller'];
  const ivanov = imageBySlug['ivanov-peter-prut'];
  const mapImage = imageBySlug['visscher-stanilesti-map'];

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-cream">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.24]"
          style={{
            backgroundImage: `url(${asset('images/visscher-danube-map.jpg')})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 42%',
            filter: 'sepia(0.45) saturate(0.55) contrast(0.92)',
            mixBlendMode: 'luminosity',
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/94 to-ink/55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-25" />

        <div className="container-archive relative grid min-h-[620px] items-center gap-12 py-12 lg:min-h-[calc(100svh-190px)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-14">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="border border-gold/45 px-2.5 py-1 font-ui text-[8.5px] uppercase tracking-[0.2em] text-gold-light">
                Цифровой исторический архив
              </span>
              <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-cream/45">
                Выпуск I · 1709–1713
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08 }}
              className="display mt-6 text-[clamp(54px,8.6vw,150px)] text-cream"
            >
              Прутский
              <span className="block italic text-gold-light">поход</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-5 flex items-center gap-4"
            >
              <span className="font-display text-[22px] font-medium tracking-[0.04em] text-cream/90">Пётр I</span>
              <span className="h-px w-14 bg-gold/60" />
              <span className="font-display text-[22px] font-medium tracking-[0.14em] text-cream/90">1711</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-7 max-w-xl font-body text-[clamp(15.5px,1.3vw,18.5px)] leading-relaxed text-cream/68"
            >
              Поход, который поставил Российское государство перед одним из самых сложных
              дипломатических испытаний эпохи Петра Великого.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link to="/background" className="btn-primary">
                Начать исследование <ArrowRight size={15} />
              </Link>
              <Link to="/map" className="btn-ghost">
                <Map size={15} /> Карта похода
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-ui text-[9px] uppercase tracking-[0.14em] text-cream/40"
            >
              <span className="inline-flex items-center gap-2">
                <ScrollText size={12} className="text-gold/70" /> Документы и источники
              </span>
              <span className="inline-flex items-center gap-2">
                <Shield size={12} className="text-gold/70" /> Проверенные факты
              </span>
              <span className="inline-flex items-center gap-2">
                <Compass size={12} className="text-gold/70" /> Учебная реконструкция
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[430px] lg:ml-auto lg:mr-0 lg:max-w-[640px]"
          >
            <div className="relative">
              <div className="frame-portrait frame-portrait-dark">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={peter.src}
                    alt={peter.alt}
                    className="h-full w-full object-cover object-[50%_22%]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="font-ui text-[8px] uppercase tracking-[0.2em] text-gold-light/85">
                      Готфрид Кнеллер · 1698
                    </p>
                    <p className="mt-1 font-display text-[19px] italic leading-tight text-cream/90">
                      Пётр I, царь и реформатор
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 -top-4 z-10 hidden border border-gold/50 bg-cream px-3 py-2 text-ink shadow-lg sm:block">
                <p className="font-ui text-[7.5px] uppercase tracking-[0.18em] text-gold-dim">Ключевая дата</p>
                <p className="font-display text-[17px] font-semibold leading-none">12 · VII · 1711</p>
              </div>

              <div className="stamp absolute -right-5 -top-5 hidden h-[92px] w-[92px] -rotate-8 bg-cream/90 text-[9px] sm:grid">
                <span className="text-center leading-tight">
                  Прут
                  <br />
                  <span className="font-display text-[19px] leading-none">1711</span>
                  <br />
                  архив
                </span>
              </div>

              <div className="absolute -right-3 -top-3 hidden h-16 w-16 border-r border-t border-gold/40 lg:block" />
              <div className="absolute -bottom-3 -right-3 hidden h-16 w-16 border-b border-r border-gold/40 lg:block" />
            </div>
            <p className="mt-5 text-right font-ui text-[8.5px] uppercase tracking-[0.14em] text-cream/35">
              Портрет написан за 13 лет до похода
            </p>
          </motion.div>
        </div>

        <div className="relative border-t border-cream/15">
          <div className="container-archive grid grid-cols-2 gap-px bg-cream/10 sm:grid-cols-4">
            {heroFacts.map((fact) => (
              <div key={fact.label} className="bg-ink/90 px-4 py-4 lg:px-6">
                <p className="font-ui text-[8px] uppercase tracking-[0.18em] text-gold-light/65">{fact.label}</p>
                <p className="mt-1.5 font-display text-[19px] font-medium leading-tight text-cream lg:text-[22px]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-b border-gold/20 py-16 lg:py-24">
        <div className="container-archive grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Пролог</p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(32px,4.3vw,58px)] font-semibold leading-[1.03] text-ink">
              Лето 1711 года: армия, река и <span className="italic text-burgundy">дипломатия</span>
            </h2>
            <div className="mt-7 max-w-2xl font-body text-[clamp(16px,1.2vw,18px)] leading-[1.82] text-graphite/90">
              <p className="drop-cap">
                После Полтавской победы Россия казалась сильнее, чем когда-либо. Но война со Швецией
                продолжалась, а побеждённый Карл XII не собирался сдаваться. Он укрылся в османских
                Бендерах и стал добиваться, чтобы султан выступил против Петра. В ноябре 1710 года
                Османская империя объявила России войну.
              </p>
              <p>
                Пётр решил не ждать удара, а самому идти к Дунаю — навстречу христианским народам
                Балкан и в обход сильных крепостей. Расчёт на союзников и быстрое снабжение не
                оправдался. На реке Прут русская армия оказалась в окружении, и исход кампании
                решили не залпы, а переговоры.
              </p>
            </div>
            <Link to="/causes" className="link-underline mt-6">
              Почему началась война <ArrowRight size={12} />
            </Link>
          </Reveal>

          <Reveal delay={0.12}>
            <figure>
              <div className="frame-portrait">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={ivanov.src} alt={ivanov.alt} className="h-full w-full object-cover" loading="lazy" />
                </div>
              </div>
              <figcaption className="mt-3 border-l border-gold/50 pl-4">
                <p className="font-body text-[13px] leading-relaxed text-graphite/85">
                  «Пётр I на Пруте». М. М. Иванов, 1804. Художественная реконструкция, созданная
                  почти через сто лет после события.
                </p>
                <p className="mt-1.5 font-ui text-[8.5px] uppercase tracking-[0.12em] text-muted">
                  Русский музей · общественное достояние
                </p>
              </figcaption>
            </figure>
            <div className="mt-6 border border-gold/35 bg-paper/20 p-5">
              <p className="eyebrow">Архивная справка</p>
              <dl className="mt-3 space-y-2.5 text-[13px]">
                <div className="flex justify-between gap-4 border-b border-gold/20 pb-2">
                  <dt className="text-muted">Датировка</dt>
                  <dd className="font-bold text-ink">март — август 1711</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-gold/20 pb-2">
                  <dt className="text-muted">Театр</dt>
                  <dd className="font-bold text-ink">Молдавия, Прут, Дунай</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Итог</dt>
                  <dd className="font-bold text-ink">Прутский мир</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-gold/20 bg-cream-deep/40 py-12">
        <div className="container-archive">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Опорные даты</p>
              <h2 className="mt-2 font-display text-[28px] font-semibold text-ink sm:text-[34px]">
                Пять дат, без которых не понять поход
              </h2>
            </div>
            <Link to="/timeline" className="link-underline">
              Вся хронология <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid gap-px border border-gold/30 bg-gold/25 sm:grid-cols-5">
            {keyDates.map((item) => (
              <Link
                key={item.year}
                to="/timeline"
                className="group bg-cream px-4 py-4 transition-colors hover:bg-paper/50"
              >
                <p className="font-display text-[30px] font-semibold leading-none text-burgundy/80 transition-colors group-hover:text-burgundy">
                  {item.year}
                </p>
                <p className="mt-2 font-body text-[12.5px] leading-snug text-muted">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-archive">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="eyebrow">Хронология</p>
                <h2 className="mt-3 font-display text-[clamp(32px,4vw,52px)] font-semibold leading-none text-ink">
                  От Полтавы до Прута
                </h2>
              </div>
              <p className="max-w-md font-body text-[14px] leading-relaxed text-muted">
                Девять ключевых эпизодов. Нажмите на событие, чтобы увидеть подробности и перейти
                в соответствующий раздел исследования.
              </p>
            </div>
          </Reveal>
          <div className="mt-9">
            <Timeline compact />
          </div>
        </div>
      </section>

      <section className="border-y border-gold/25 bg-ink py-16 text-cream lg:py-24">
        <div className="container-archive grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow eyebrow-light">Карта</p>
            <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,56px)] font-semibold leading-[1.02] text-cream">
              География, которая решила исход
            </h2>
            <p className="mt-5 max-w-md font-body text-[15px] leading-relaxed text-cream/60">
              Интерактивная карта показывает маршрут главных сил, рейд Ренне к Браилову, Прут,
              Дунай и ключевые пункты кампании. Линии маршрута — учебная реконструкция по опорным
              точкам, а не точная запись переходов.
            </p>
            <div className="mt-6 space-y-2.5 font-body text-[13px] text-cream/55">
              <p className="flex items-center gap-2.5">
                <span className="h-2 w-2 bg-burgundy" /> Русская армия
              </p>
              <p className="flex items-center gap-2.5">
                <span className="h-2 w-2 bg-gold" /> Отдельный отряд
              </p>
              <p className="flex items-center gap-2.5">
                <span className="h-2 w-2 bg-[#3d5a45]" /> Османские пункты
              </p>
            </div>
            <Link to="/map" className="btn-ghost mt-7">
              Открыть полную карту <ArrowUpRight size={14} />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <CampaignMap compact dark />
            <p className="mt-3 font-ui text-[8.5px] uppercase tracking-[0.12em] text-cream/35">
              Нажмите на точку, чтобы прочитать справку
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-archive">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Исследование</p>
                <h2 className="mt-3 font-display text-[clamp(32px,4vw,52px)] font-semibold leading-none text-ink">
                  Шесть разделов
                </h2>
              </div>
              <p className="max-w-md font-body text-[14px] leading-relaxed text-muted">
                От международной обстановки до исторической оценки. Каждый раздел — с картами,
                документами и ссылками на источники.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, index) => {
              const image = imageBySlug[section.image];
              return (
                <Reveal key={section.path} delay={index * 0.05}>
                  <Link
                    to={section.path}
                    className="group relative flex h-full flex-col border border-gold/30 bg-cream/50 transition-colors hover:bg-paper/35"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                      <span className="absolute left-4 top-4 font-display text-[28px] italic leading-none text-cream/85">
                        {section.roman}
                      </span>
                      <span className="absolute bottom-3 right-4 font-ui text-[8px] uppercase tracking-[0.16em] text-cream/55">
                        Раздел {section.roman}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-[26px] font-semibold leading-tight text-ink group-hover:text-burgundy">
                        {section.title}
                      </h3>
                      <p className="mt-2 flex-1 font-body text-[13px] leading-relaxed text-muted">
                        {section.lead}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 font-ui text-[9px] uppercase tracking-[0.14em] text-burgundy">
                        Читать <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-gold/30 bg-ink py-16 text-cream lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `url(${mapImage.src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'sepia(0.5)',
          }}
        />
        <div className="container-archive relative">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <p className="eyebrow eyebrow-light">Итоги</p>
                <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,56px)] font-semibold leading-[1.02] text-cream">
                  Армия спасена.
                  <span className="block italic text-gold-light">Цена — южный флот.</span>
                </h2>
                <p className="mt-5 max-w-lg font-body text-[15.5px] leading-relaxed text-cream/65">
                  Прутский мир не был военной катастрофой: Россия сохранила армию и продолжила
                  Северную войну. Но Азов, Таганрог и азовский флот пришлось отдать. Южное
                  направление было отложено почти на два десятилетия.
                </p>
                <Link to="/aftermath" className="btn-ghost mt-7">
                  Итоги и значение <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid gap-px border border-cream/15 bg-cream/15 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  { label: 'Сохранено', value: 'Армия и артиллерия', note: 'Русские вышли из окружения с оружием и знамёнами.' },
                  { label: 'Потеряно', value: 'Азов и Таганрог', note: 'Крепости и флот на Азовском море ликвидированы.' },
                  { label: 'Отложено', value: 'Выход к южным морям', note: 'К азовской проблеме вернулись только в 1730-е годы.' },
                ].map((item) => (
                  <div key={item.label} className="bg-ink/85 px-5 py-4">
                    <p className="font-ui text-[8px] uppercase tracking-[0.18em] text-gold-light/70">{item.label}</p>
                    <p className="mt-1.5 font-display text-[22px] font-semibold leading-tight text-cream">{item.value}</p>
                    <p className="mt-1.5 font-body text-[12px] leading-snug text-cream/50">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-archive">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Участники</p>
                <h2 className="mt-3 font-display text-[clamp(32px,4vw,52px)] font-semibold leading-none text-ink">
                  Люди у Прута
                </h2>
              </div>
              <Link to="/people" className="link-underline">
                Все семь портретов <ArrowRight size={12} />
              </Link>
            </div>
          </Reveal>
          <div className="mt-9">
            <PeopleGrid compact />
          </div>
          <p className="mt-5 max-w-2xl font-body text-[13px] leading-relaxed text-muted">
            Среди карточек есть и те, кто в походе не участвовал. Мы показываем это прямо, а не
            приписываем знаменитым соратникам Петра чужие действия.
          </p>
        </div>
      </section>

      <section className="border-y border-gold/25 bg-cream-deep/40 py-16 lg:py-24">
        <div className="container-archive">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Галерея</p>
                <h2 className="mt-3 font-display text-[clamp(32px,4vw,52px)] font-semibold leading-none text-ink">
                  Подлинные свидетельства
                </h2>
              </div>
              <Link to="/gallery" className="link-underline">
                Все изображения <ArrowRight size={12} />
              </Link>
            </div>
          </Reveal>
          <div className="mt-9">
            <Gallery limit={6} />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-archive">
          <Reveal>
            <div className="grid items-center gap-8 border border-gold/35 bg-burgundy p-7 text-cream sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:p-12">
              <div>
                <p className="eyebrow text-gold-light/85">Проверка знаний</p>
                <h2 className="mt-3 font-display text-[clamp(32px,4vw,48px)] font-semibold leading-none">
                  Десять вопросов о Прутском походе
                </h2>
                <p className="mt-4 max-w-lg font-body text-[15px] leading-relaxed text-cream/70">
                  Даты, участники, условия мира и распространённые заблуждения. После каждого
                  ответа — объяснение и ссылка на источник.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <Link
                  to="/quiz"
                  className="inline-flex items-center gap-2 border border-cream/60 bg-cream px-6 py-4 font-ui text-[11px] uppercase tracking-[0.14em] text-burgundy transition-colors hover:bg-gold-light"
                >
                  Пройти викторину <ArrowRight size={14} />
                </Link>
                <Link
                  to="/sources"
                  className="font-ui text-[9px] uppercase tracking-[0.14em] text-cream/55 underline underline-offset-4 hover:text-cream"
                >
                  Сначала посмотреть источники
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
