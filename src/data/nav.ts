export type ResearchSection = {
  path: string;
  roman: string;
  title: string;
  short: string;
  lead: string;
  image: string;
};

export const sections: ResearchSection[] = [
  {
    path: '/background',
    roman: 'I',
    title: 'Историческая обстановка',
    short: 'Обстановка',
    lead: 'Россия между Полтавой и Прутом: Северная война, османский двор и беглый шведский король.',
    image: 'poltava-engraving',
  },
  {
    path: '/causes',
    roman: 'II',
    title: 'Причины похода',
    short: 'Причины',
    lead: 'Война, объявленная 20 ноября 1710 года, и расчёт Петра I на поддержку христианских народов Балкан.',
    image: 'visscher-danube-map',
  },
  {
    path: '/campaign',
    roman: 'III',
    title: 'Начало похода',
    short: 'Начало похода',
    lead: 'От Москвы и Днестра к Пруту: маршрут, переправы, союз с Кантемиром и цена снабжения.',
    image: 'prut-river-engraving',
  },
  {
    path: '/prut',
    roman: 'IV',
    title: 'На реке Прут',
    short: 'На Пруте',
    lead: 'Сорок тысяч против армии, которая считалась вдвое-втрое больше: лагерь, бой и окружение.',
    image: 'visscher-stanilesti-map',
  },
  {
    path: '/peace',
    roman: 'V',
    title: 'Переговоры и Прутский мир',
    short: 'Прутский мир',
    lead: 'Как из окружения вышли с армией, но потеряли Азов, флот и плоды южных завоеваний.',
    image: 'funck-report-1711',
  },
  {
    path: '/aftermath',
    roman: 'VI',
    title: 'Итоги и значение',
    short: 'Итоги',
    lead: 'Цена спасения армии, место Прутского мира в политике Петра и споры историков.',
    image: 'azov-capture',
  },
];

export const sectionByPath = Object.fromEntries(sections.map((s) => [s.path, s]));

export type NavItem = { path: string; label: string };

export const mainNav: NavItem[] = [
  { path: '/map', label: 'Карта' },
  { path: '/people', label: 'Личности' },
  { path: '/gallery', label: 'Галерея' },
  { path: '/timeline', label: 'Хронология' },
  { path: '/quiz', label: 'Викторина' },
  { path: '/sources', label: 'Источники' },
];

export const otherProjects = [
  {
    title: 'Пётр I',
    subtitle: 'Личность и эпоха преобразователя',
    href: 'https://brevnocar.github.io/peter-the-great-website/',
  },
  {
    title: 'Азовские походы',
    subtitle: '1695–1696 · первый выход к морю',
    href: 'https://brevnocar.github.io/azov-campaigns/',
  },
  {
    title: 'Великое посольство',
    subtitle: '1697–1698 · Россия открывает Европу',
    href: 'https://brevnocar.github.io/grand-embassy/',
  },
  {
    title: 'Северная война',
    subtitle: '1700–1721 · борьба за Балтику',
    href: 'https://brevnocar.github.io/great-northern-war/',
  },
];

export const authorLine = '© 2026 · Прутский поход Петра I · Учебный проект · 8В · Иван Демидов';
