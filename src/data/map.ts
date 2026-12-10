export type MapPointType = 'city' | 'battle' | 'fortress' | 'camp' | 'capital';

export type MapPoint = {
  id: string;
  name: string;
  lon: number;
  lat: number;
  type: MapPointType;
  date?: string;
  short: string;
  detail: string;
  side?: 'russian' | 'ottoman' | 'swedish' | 'moldavian' | 'neutral';
  labelDx?: number;
  labelDy?: number;
  anchor?: 'start' | 'middle' | 'end';
};

export const mapPoints: MapPoint[] = [
  {
    id: 'kiev',
    name: 'Киев',
    lon: 30.523,
    lat: 50.45,
    type: 'city',
    short: 'Исходный район сосредоточения',
    detail:
      'Через Киев и Правобережную Украину шли коммуникации русской армии. Главные силы собирались на Волыни и Подолии, а затем двигались к Днестру. Точная линия марша на карте показана условно.',
    side: 'russian',
    labelDx: 14,
    labelDy: 4,
    anchor: 'start',
  },
  {
    id: 'kamianets',
    name: 'Каменец-Подольский',
    lon: 26.58,
    lat: 48.68,
    type: 'fortress',
    short: 'Ключевой пункт Подолии',
    detail:
      'Крепость на Смотриче, важный узел дорог между Польшей, Молдавией и Османской империей. Через Подолию шли пути снабжения русской армии; здесь же ощущалась нехватка продовольствия и фуража.',
    side: 'neutral',
    labelDx: -14,
    labelDy: 4,
    anchor: 'end',
  },
  {
    id: 'soroca',
    name: 'Сороки',
    lon: 28.30,
    lat: 48.16,
    type: 'fortress',
    date: '27 июня 1711',
    short: 'Переправа через Днестр',
    detail:
      'В районе Сорокской крепости главные силы русской армии перешли Днестр и вступили в Молдавию. Переправа и последующий марш в жару сопровождались потерями от болезней и нехватки воды.',
    side: 'russian',
    labelDx: 14,
    labelDy: 4,
    anchor: 'start',
  },
  {
    id: 'hotin',
    name: 'Хотин',
    lon: 26.50,
    lat: 48.50,
    type: 'fortress',
    short: 'Османская крепость на Днестре',
    detail:
      'Хотин контролировал переправы на Днестре и северные подступы к Молдавии. В 1711 году здесь находился османский гарнизон, но главные события развернулись южнее, на Пруте.',
    side: 'ottoman',
    labelDx: -14,
    labelDy: 4,
    anchor: 'end',
  },
  {
    id: 'iasi',
    name: 'Яссы',
    lon: 27.60,
    lat: 47.16,
    type: 'capital',
    date: 'конец июня 1711',
    short: 'Столица Молдавии',
    detail:
      'Яссы — резиденция молдавских господарей. Пётр I прибыл сюда в конце июня 1711 года. Город стал базой снабжения, но запасов не хватило: османская армия и татары опустошали край.',
    side: 'moldavian',
    labelDx: -14,
    labelDy: 4,
    anchor: 'end',
  },
  {
    id: 'falciu',
    name: 'Фальчи',
    lon: 28.19,
    lat: 46.79,
    type: 'battle',
    date: '18 (7) июля 1711',
    short: 'Переправа османской армии',
    detail:
      'У Фальчи крупные османские силы переправились на западный берег Прута. Русский авангард был атакован и с боем отошёл к главным силам. С этого момента русская армия утратила инициативу.',
    side: 'ottoman',
    labelDx: 16,
    labelDy: -9,
    anchor: 'start',
  },
  {
    id: 'stanilesti',
    name: 'Станилешти',
    lon: 28.15,
    lat: 46.62,
    type: 'battle',
    date: '19–20 (8–9) июля 1711',
    short: 'Бой и окружение',
    detail:
      'Русская армия была блокирована в укреплённом лагере на правом берегу Прута, примерно в 75 км южнее Ясс. Штурм 19 июля был отбит, но запасы иссякали. 20 июля лагерь был полностью окружён, и Пётр I согласился на переговоры.',
    side: 'russian',
    labelDx: 16,
    labelDy: 11,
    anchor: 'start',
  },
  {
    id: 'husi',
    name: 'Хуши',
    lon: 28.06,
    lat: 46.67,
    type: 'city',
    short: 'Ближайший город к лагерю',
    detail:
      'Хуши находятся рядом со Станилешти. В историографии район боёв часто называют «Новые Станилешти» или «Станилешти (Хуши)».',
    side: 'neutral',
    labelDx: -14,
    labelDy: 12,
    anchor: 'end',
  },
  {
    id: 'braila',
    name: 'Браилов',
    lon: 27.97,
    lat: 45.27,
    type: 'fortress',
    date: 'июль 1711',
    short: 'Рейд отряда Ренне',
    detail:
      'Генерал К. Э. Ренне с драгунским отрядом был отправлен к Браилову, где османы хранили запасы. Город был взят после короткой осады, но удержать его русские не смогли. Отряд действовал отдельно от главных сил.',
    side: 'russian',
    labelDx: 14,
    labelDy: 4,
    anchor: 'start',
  },
  {
    id: 'galati',
    name: 'Галац',
    lon: 28.04,
    lat: 45.44,
    type: 'city',
    short: 'Дунайский порт',
    detail:
      'Галац стоит на Дунае ниже впадения Прута. Контроль над дунайскими переправами был одной из главных целей Петра: не дать османской армии перейти Дунай и соединиться с татарами.',
    side: 'ottoman',
    labelDx: -14,
    labelDy: 4,
    anchor: 'end',
  },
  {
    id: 'reni',
    name: 'Рени',
    lon: 28.28,
    lat: 45.45,
    type: 'city',
    short: 'Устье Прута',
    detail:
      'Прут впадает в Дунай в районе Рени. Именно к низовьям Дуная двигалась русская армия, когда была остановлена у Станилешти.',
    side: 'neutral',
    labelDx: 14,
    labelDy: -8,
    anchor: 'start',
  },
  {
    id: 'ismail',
    name: 'Измаил',
    lon: 28.84,
    lat: 45.35,
    type: 'fortress',
    short: 'Османская крепость на Дунае',
    detail:
      'Измаил — важная османская крепость в низовьях Дуная. Через этот район шли коммуникации османской армии, наступавшей к Пруту.',
    side: 'ottoman',
    labelDx: 12,
    labelDy: 14,
    anchor: 'start',
  },
  {
    id: 'bender',
    name: 'Бендеры',
    lon: 29.48,
    lat: 46.83,
    type: 'fortress',
    short: 'Лагерь Карла XII',
    detail:
      'После Полтавы Карл XII жил в Бендерах под защитой османской крепости. Отсюда он вёл переписку с султанским двором и добивался войны с Россией. В 1711 году король оставался здесь, а в 1713 году пережил вооружённое столкновение с янычарами.',
    side: 'swedish',
    labelDx: 14,
    labelDy: 4,
    anchor: 'start',
  },
  {
    id: 'ochakiv',
    name: 'Очаков',
    lon: 31.55,
    lat: 46.61,
    type: 'fortress',
    short: 'Османский форпост',
    detail:
      'Очаков контролировал устье Днепра и северо-западное побережье Чёрного моря. Крепость была важным звеном османской обороны региона.',
    side: 'ottoman',
    labelDx: 14,
    labelDy: 4,
    anchor: 'start',
  },
];

export type MapRoute = {
  id: string;
  name: string;
  color: string;
  dashed?: boolean;
  points: [number, number][];
  note: string;
};

export const mapRoutes: MapRoute[] = [
  {
    id: 'main',
    name: 'Главные силы русской армии',
    color: '#6b2131',
    points: [
      [30.523, 50.45],
      [29.0, 49.9],
      [28.0, 49.3],
      [27.0, 48.9],
      [26.58, 48.68],
      [27.79, 48.45],
      [28.30, 48.16],
      [27.95, 47.6],
      [27.60, 47.16],
      [28.0, 46.9],
      [28.15, 46.62],
    ],
    note:
      'Условная линия марша от Киева и Подолии через Днестр у Сорок к Яссам и Пруту. Точные ежедневные переходы армии источниками не зафиксированы; линия реконструирована по опорным пунктам.',
  },
  {
    id: 'renne',
    name: 'Отряд К. Э. Ренне к Браилову',
    color: '#b08d4f',
    dashed: true,
    points: [
      [27.60, 47.16],
      [28.0, 46.9],
      [28.15, 46.62],
      [28.1, 46.0],
      [27.97, 45.6],
      [27.97, 45.27],
    ],
    note:
      'Отдельный рейд драгунского отряда за фуражом и запасами. Показан схематически; отряд действовал в отрыве от главных сил.',
  },
];

export const mapLabels: {
  text: string;
  lon: number;
  lat: number;
  size: number;
  rotate?: number;
  kind?: 'region' | 'water' | 'country';
}[] = [
  { text: 'МОЛДАВИЯ', lon: 26.9, lat: 47.45, size: 22, rotate: -4 },
  { text: 'ВАЛАХИЯ', lon: 24.9, lat: 44.8, size: 19, rotate: -6 },
  { text: 'ПОДОЛИЯ', lon: 27.1, lat: 48.85, size: 16, rotate: -3 },
  { text: 'РЕЧЬ ПОСПОЛИТАЯ', lon: 24.4, lat: 49.9, size: 14, rotate: -2, kind: 'country' },
  { text: 'ОСМАНСКАЯ ИМПЕРИЯ', lon: 33.7, lat: 43.65, size: 15, rotate: -2, kind: 'country' },
  { text: 'КРЫМСКОЕ ХАНСТВО', lon: 33.8, lat: 46.1, size: 12, rotate: -8, kind: 'country' },
  { text: 'ЧЁРНОЕ МОРЕ', lon: 32.7, lat: 44.55, size: 24, rotate: -4, kind: 'water' },
  { text: 'ДУНАЙ', lon: 27.2, lat: 45.05, size: 13, rotate: 8, kind: 'water' },
  { text: 'ПРУТ', lon: 28.35, lat: 46.95, size: 13, rotate: 76, kind: 'water' },
  { text: 'ДНЕСТР', lon: 28.95, lat: 48.55, size: 12, rotate: 72, kind: 'water' },
];
