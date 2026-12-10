export type Source = {
  id: string;
  title: string;
  author: string;
  year: string;
  publisher?: string;
  url: string;
  confirms: string;
  note?: string;
};

export type SourceGroup = {
  id: string;
  title: string;
  intro: string;
  sources: Source[];
};

export const sourceGroups: SourceGroup[] = [
  {
    id: 'documents',
    title: 'Документы и свидетельства современников',
    intro:
      'Первичный уровень проверки: тексты договоров, письма и записки людей, находившихся при армии или при дворе. Они не свободны от пристрастий, поэтому сопоставляются между собой.',
    sources: [
      {
        id: 'prut-treaty',
        title: 'Прутский мирный договор 1711 года (текст)',
        author: 'Русское царство и Османская империя',
        year: '12 (23) июля 1711',
        publisher: 'Викитека',
        url: 'https://ru.wikisource.org/wiki/Прутский_мирный_договор_(1711)',
        confirms:
          'Условия договора: возврат Азова, срытие крепостей, невмешательство в польские и запорожские дела, свободный проезд Карла XII, вывод русской армии.',
        note:
          'Датой подписания в русской традиции считается 12 (23) июля 1711 года. В османской историографии встречаются даты 21 и 23 июля — это связано с подписанием, утверждением и обменом грамотами.',
      },
      {
        id: 'prut-treaty-hrono',
        title: 'Прутский мирный договор 1711 г. (публикация текста)',
        author: 'ХРОНОС / архив публикаций',
        year: '1711 (публикация в сети)',
        publisher: 'ХРОНОС',
        url: 'https://www.hrono.ru/dokum/dog1711.html',
        confirms:
          'Дополнительная публикация текста договора для сверки формулировок об Азове, Таганроге и Каменном Затоне.',
      },
      {
        id: 'pisma',
        title: 'Письма и бумаги императора Петра Великого. Т. 11, вып. 1 (январь — 12 июля 1711)',
        author: 'Пётр I; Институт истории АН СССР',
        year: '1962',
        publisher: 'Издательство АН СССР; Электронная библиотека исторических документов',
        url: 'https://docs.historyrussia.org/ru/nodes/316882',
        confirms:
          'Инструкции Петра I, переписка о снабжении, решения военного совета, подготовка переговоров и распоряжения по армии.',
        note: 'Фундаментальная академическая публикация источников; том содержит 812 писем и грамот.',
      },
      {
        id: 'juel',
        title: 'Записки датского посланника в России Юста Юля',
        author: 'Юст Юль',
        year: '1709–1711 (издание XIX в.)',
        publisher: 'Восточная литература',
        url: 'https://www.vostlit.info/Texts/rus11/Jul/frametext10.htm',
        confirms:
          'Атмосфера при армии, трудности похода, поведение Екатерины Алексеевны, отношение европейских дипломатов к Прутскому миру.',
        note:
          'Именно Юль — важнейший свидетель против легенды о «драгоценностях Екатерины»: он пишет, что царица раздала украшения офицерам на сохранение, а потом собрала их.',
      },
      {
        id: 'moreau',
        title: 'Записки бригадира Моро де Бразе о турецком походе 1711 года',
        author: 'Жак Моро де Бразе; перевод и предисловие А. С. Пушкина',
        year: '1711 (публикация 1837)',
        publisher: '«Современник»; Русская виртуальная библиотека',
        url: 'https://rvb.ru/pushkin/01text/09petr/1183.htm',
        confirms:
          'Численность армии, потери, состав генералитета, настроения офицеров, обстоятельства отставки иностранных генералов после похода.',
        note:
          'Мемуары тенденциозны: Моро де Бразе был обижен отставкой и критически оценивал русское командование.',
      },
      {
        id: 'funck',
        title: 'Донесение Томаса Функа о битве на Пруте',
        author: 'Томас Функ',
        year: '12 августа 1711',
        publisher: 'Государственный архив Швеции (Riksarkivet)',
        url: 'https://sok.riksarkivet.se/bildvisning/40006087_00276',
        confirms:
          'Как известие о капитуляции русской армии воспринималось в Европе; хронология и терминология современников.',
        note: 'Рукописный источник, оцифровка доступна на сайте Riksarkivet.',
      },
      {
        id: 'vienna-news',
        title: 'Венская газета о капитуляции русского царя',
        author: 'Неизвестный автор',
        year: '29 августа 1711',
        publisher: 'Государственный архив Швеции (Riksarkivet)',
        url: 'https://sok.riksarkivet.se/bildvisning/40006087_00276',
        confirms:
          'Европейская пресса лета 1711 года: как в Вене описывали окружение и «капитуляцию» русской армии.',
        note: 'Газетная страница из шведского архива; помогает увидеть разницу между юридическим договором и публичным восприятием.',
      },
    ],
  },
  {
    id: 'research',
    title: 'Научные исследования',
    intro:
      'Современная и классическая историография. Там, где оценки расходятся, на сайте показаны разные позиции, а не одна «окончательная» версия.',
    sources: [
      {
        id: 'artamonov',
        title: 'Турецко-русская война 1710–1713 гг.',
        author: 'В. А. Артамонов',
        year: '2019',
        publisher: 'Институт востоковедения РАН / «Кучково поле»',
        url: 'https://iriran.ru/sites/default/files/2024-09/Artamonov_V_A_Turetsko-russkaya_voyna_1710_1713.pdf',
        confirms:
          'Подробная хронология кампании, численность и потери, дипломатическая история, тезис о том, что русская армия не потерпела военного поражения, а была вынуждена к миру.',
        note:
          'Одна из самых полных современных монографий. Автор опирается на русские, турецкие и европейские источники.',
      },
      {
        id: 'vodarsky-book',
        title: 'Загадки Прутского похода Петра I. 1711 год',
        author: 'Я. Е. Водарский',
        year: '2004',
        publisher: 'Институт российской истории РАН / «Наука»',
        url: 'https://search.rsl.ru/ru/record/01002568306',
        confirms:
          'Критический разбор численности армий, потерь и легенд о Прутском походе; анализ причин неудачи.',
        note: 'Библиографическая запись в Российской государственной библиотеке.',
      },
      {
        id: 'vodarsky-article',
        title: 'Легенды Прутского похода',
        author: 'Я. Е. Водарский',
        year: '2004',
        publisher: 'Научная публикация (PDF)',
        url: 'https://www.reenactor.ru/ARH/PDF/Vodarskiy.pdf',
        confirms:
          'Происхождение и недостоверность ряда легенд: о «предательстве» визиря, о драгоценностях Екатерины, о масштабах потерь.',
      },
      {
        id: 'kafengauz',
        title: 'Северная война и Ништадтский мир (1700–1721)',
        author: 'Б. Б. Кафенгауз',
        year: '1944',
        publisher: 'Издательство АН СССР',
        url: 'https://www.booksite.ru/fulltext/185739/text.pdf',
        confirms:
          'Классические оценки численности: около 120 тыс. османов и 70 тыс. татар против примерно 38,2 тыс. русских; место похода в Северной войне.',
        note:
          'Работа середины XX века; цифры требуют сверки с современными исследованиями, но фактическая канва изложена подробно.',
      },
      {
        id: 'soloviev',
        title: 'История России с древнейших времён. Т. XVI, гл. II',
        author: 'С. М. Соловьёв',
        year: '1851–1879',
        publisher: 'Викитека (по изданию Товарищества «Общественная польза»)',
        url: 'https://ru.wikisource.org/wiki/История_России_с_древнейших_времён_(Соловьёв)/Том_XVI/Глава_II',
        confirms:
          'Дипломатическая подготовка, Луцкий договор с Кантемиром, переписка о переправах, условия мира и последующие переговоры 1711–1713 годов.',
        note:
          'Классический труд XIX века. Содержит большие фрагменты источников, но его оценки отражают историографию своего времени.',
      },
      {
        id: 'enc-russian-history',
        title: 'Pruth River, Campaign and Treaty of',
        author: 'Jean K. Berger',
        year: '2004',
        publisher: 'Encyclopedia of Russian History (Macmillan Reference USA)',
        url: 'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/pruth-river-campaign-and-treaty',
        confirms:
          'Краткое академическое изложение кампании и условий договора: Азов, Таганрог, крепости на Днепре, вывод войск из Польши, свобода Карла XII.',
      },
      {
        id: 'aksan',
        title: 'Ottoman Wars 1700–1870: An Empire Besieged',
        author: 'Virginia H. Aksan',
        year: '2007',
        publisher: 'Pearson / Routledge',
        url: 'https://search.worldcat.org/search?q=Ottoman+Wars+1700-1870',
        confirms:
          'Османский взгляд на войну, логистику, роль визиря и янычар, ограничения османской армии в дальнем походе.',
        note: 'Ссылка ведёт на библиографический поиск WorldCat.',
      },
      {
        id: 'massie',
        title: 'Peter the Great: His Life and World',
        author: 'Robert K. Massie',
        year: '1980',
        publisher: 'Alfred A. Knopf / Ballantine',
        url: 'https://search.worldcat.org/search?q=Peter+the+Great+Massie',
        confirms:
          'Биографический контекст, драматические обстоятельства окружения, роль Петра и Екатерины, последующая борьба вокруг договора.',
        note:
          'Популярная биография, отмеченная Пулитцеровской премией; художественные детали следует проверять по академическим работам.',
      },
      {
        id: 'hughes',
        title: 'Peter the Great: A Biography',
        author: 'Lindsey Hughes',
        year: '2002',
        publisher: 'Yale University Press',
        url: 'https://yalebooks.yale.edu/book/9780300103007/peter-the-great/',
        confirms:
          'Политика Петра в 1710–1711 годах, соотношение балтийского и южного направлений, придворный и дипломатический контекст.',
      },
      {
        id: 'bushkovitch',
        title: 'Peter the Great: The Struggle for Power, 1671–1725',
        author: 'Paul Bushkovitch',
        year: '2001',
        publisher: 'Cambridge University Press',
        url: 'https://search.worldcat.org/search?q=Peter+the+Great+Bushkovitch',
        confirms:
          'Политическая история и механизмы принятия решений, роль приближённых царя, отношения с Османской империей и Швецией.',
      },
      {
        id: 'baltaci-letter',
        title: 'Baltacı Mehmed Paşa’dan Leh Memleketine Mektup: 1711 Prut Antlaşması’nın Osmanlı, Rus, İsveç ve Leh İlişkilerine Yansımaları',
        author: 'Karadeniz İncelemeleri Dergisi',
        year: '2024',
        publisher: 'Karadeniz İncelemeleri Dergisi',
        url: 'https://dergipark.org.tr/tr/pub/kid/article/1680151',
        confirms:
          'Османская перспектива на договор 1711 года, письмо визиря и его политические последствия; полезно для проверки турецкой историографии.',
      },
    ],
  },
  {
    id: 'encyclopedias',
    title: 'Энциклопедии и справочники',
    intro:
      'Справочный уровень: используется для дат, имён и базовых формулировок, которые затем сверяются с исследованиями и источниками.',
    sources: [
      {
        id: 'bre',
        title: 'Прутский поход 1711',
        author: 'Энциклопедия России (сводка по БРЭ/БСЭ)',
        year: '2020-е',
        publisher: 'encyclopaedia-russia.ru',
        url: 'https://encyclopaedia-russia.ru/article/prutskij-pohod-1711',
        confirms:
          'Общую канву кампании, силы сторон и итоги. Цифры сверены с БРЭ (т. 27, с. 664) и исследованием В. А. Артамонова; в разных изданиях численность русских варьируется от 38 до 80 тыс.',
        note:
          'Сайт БРЭ может быть недоступен из-за защиты от автоматических запросов. Поэтому ссылка ведёт на доступную энциклопедическую сводку, а печатные данные БРЭ указаны в библиографии.',
      },
      {
        id: 'britannica',
        title: 'Treaty of the Pruth',
        author: 'Encyclopaedia Britannica',
        year: '2026 (онлайн-версия)',
        publisher: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/event/Treaty-of-the-Pruth',
        confirms:
          'Общая характеристика договора 1711 года и его значения: возврат Азова, отказ России от южных завоеваний.',
        note: 'Британская энциклопедия даёт сжатое изложение; детали сверены с академическими работами.',
      },
      {
        id: 'tdv',
        title: 'Prut Antlaşması',
        author: 'Kemal Beydilli',
        year: '2007',
        publisher: 'TDV İslâm Ansiklopedisi, cilt 34, s. 359–362',
        url: 'https://islamansiklopedisi.org.tr/prut-antlasmasi',
        confirms:
          'Османская датировка и условия договора, оценка его как крупного успеха Османской империи, задержка выхода России к Чёрному морю, обстоятельства отставки визиря.',
        note:
          'Важнейший турецкий справочник. Помогает увидеть событие глазами другой стороны, а не только русской историографии.',
      },
      {
        id: 'esbe',
        title: 'Турецкие войны России',
        author: 'Энциклопедический словарь Брокгауза и Ефрона',
        year: '1890–1907',
        publisher: 'Викитека',
        url: 'https://ru.wikisource.org/wiki/ЭСБЕ/Турецкие_войны_России',
        confirms:
          'Ход русско-турецкой войны 1710–1713 годов, продолжение переговоров после Прута, Адрианопольский мир 1713 года.',
        note:
          'Устаревшая по методологии, но полезная для проверки фактической канвы и историографических оценок XIX века.',
      },
      {
        id: 'novitsky',
        title: 'Прутский поход 1711 года: итоги архивных розысков',
        author: 'Е. Ф. Новицкий (о сообщении А. З. Мышлаевского)',
        year: '1899',
        publisher: 'Президентская библиотека имени Б. Н. Ельцина',
        url: 'https://www.prlib.ru/item/441130',
        confirms:
          'Ранняя архивная реконструкция похода, состав войск, документы о переправах и переговорах.',
        note: 'Оцифрованное издание из фондов Президентской библиотеки.',
      },
    ],
  },
  {
    id: 'archives',
    title: 'Архивы и музейные собрания',
    intro:
      'Использованы для проверки изображений и поиска документов. Музейная атрибуция важна не меньше, чем подпись под картинкой в интернете.',
    sources: [
      {
        id: 'prlib-peter',
        title: 'Пётр I (1672–1725): электронная коллекция',
        author: 'Президентская библиотека имени Б. Н. Ельцина',
        year: '2022',
        publisher: 'ПБ',
        url: 'https://www.prlib.ru/section/682010',
        confirms:
          'Коллекция документов, карт, гравюр и книг петровской эпохи; используется для проверки исторического контекста и изображений.',
      },
      {
        id: 'hermitage',
        title: 'Портрет А. Д. Меншикова (гравюра Джона Саймона)',
        author: 'Государственный Эрмитаж',
        year: 'около 1709',
        publisher: 'Эрмитаж',
        url: 'https://www.hermitagemuseum.org/',
        confirms:
          'Атрибуция и датировка гравюры, происхождение изображения; сама гравюра воспроизведена по оцифровке Эрмитажа.',
        note:
          'Прямая ссылка на карточку предмета может меняться; на сайте указан общий вход в цифровую коллекцию.',
      },
      {
        id: 'royal-collection',
        title: 'Peter the Great, Tsar of Russia (RCIN 405645)',
        author: 'Royal Collection Trust',
        year: '1698',
        publisher: 'Royal Collection Trust',
        url: 'https://www.rct.uk/collection/405645',
        confirms:
          'Атрибуция портрета Петра I Готфриду Кнеллеру, датировка 1698 годом, происхождение из королевского собрания.',
      },
      {
        id: 'rijksmuseum',
        title: 'Portret van Karel XII, koning van Zweden (SK-A-982)',
        author: 'Rijksmuseum',
        year: '1700–1750',
        publisher: 'Rijksmuseum, Amsterdam',
        url: 'https://www.rijksmuseum.nl/en/collection/SK-A-982',
        confirms:
          'Атрибуция портрета Карла XII (копия с оригинала Давида фон Крафта), датировка и музейный номер.',
      },
      {
        id: 'loc',
        title: 'Charles XII at Bender',
        author: 'Augustus Tholey; Library of Congress',
        year: '1894',
        publisher: 'Library of Congress',
        url: 'https://www.loc.gov/item/92504120/',
        confirms:
          'Поздняя гравюра, изображающая пребывание Карла XII в Бендерах; используется как иллюстрация, а не как источник 1711 года.',
      },
      {
        id: 'riksarkivet',
        title: 'Riksarkivet: документы о Прутском походе',
        author: 'Государственный архив Швеции',
        year: '1711',
        publisher: 'Riksarkivet',
        url: 'https://sok.riksarkivet.se/bildvisning/40006087_00276',
        confirms:
          'Шведские материалы и европейские газеты 1711 года; оцифровки донесения Т. Функа и венской газеты.',
      },
      {
        id: 'commons',
        title: 'Wikimedia Commons',
        author: 'Сообщество Wikimedia',
        year: '2001–2026',
        publisher: 'Wikimedia Foundation',
        url: 'https://commons.wikimedia.org/',
        confirms:
          'Репозиторий оцифровок и лицензионной информации. Для каждого изображения на сайте указана конкретная страница файла и лицензия.',
        note:
          'Commons — не научное издание, а агрегатор. Перед использованием изображения мы проверяли его описание, автора и лицензию.',
      },
    ],
  },
  {
    id: 'maps',
    title: 'Картографические материалы',
    intro:
      'Интерактивная карта построена на открытых географических данных, а исторические карты используются как отдельные экспонаты. Это разные вещи, и мы их не смешиваем.',
    sources: [
      {
        id: 'visscher-1711',
        title: 'Plan très exact de la bataille donnée entre les Turcs et les Moscovites…',
        author: 'Nicolaes Visscher II',
        year: '1711',
        publisher: 'Rare Maps / Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/File:1711_map_of_the_Battle_of_St%C4%83nile%C5%9Fti_of_the_Pruth_River_Campaign_by_Nicolaes_Visscher_II.jpg',
        confirms:
          'Прижизненный печатный план сражения; показывает, как современники представляли расположение лагерей.',
        note:
          'Не является точной топографической схемой: расположение частей условно и подчинено задачам гравюры.',
      },
      {
        id: 'visscher-danube',
        title: 'Exactissima Tabula qua tam Danubii Fluvii Pars Inferior…',
        author: 'Nicolaes Visscher',
        year: 'около 1700',
        publisher: 'Stanford University Libraries',
        url: 'https://purl.stanford.edu/qk819ph8444',
        confirms:
          'География нижнего Дуная, Молдавии и Валахии на рубеже XVII–XVIII веков.',
      },
      {
        id: 'buturlin',
        title: 'Карта Северного Причерноморья в начале XVIII века',
        author: 'Д. П. Бутурлин',
        year: '1823',
        publisher: '«Планы и карты к военной истории походов россиян в XVIII столетии»',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D1%80%D1%82%D0%B0_%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D0%BD%D0%BE%D0%B3%D0%BE_%D0%9F%D1%80%D0%B8%D1%87%D0%B5%D1%80%D0%BD%D0%BE%D0%BC%D0%BE%D1%80%D1%8C%D1%8F_%D0%B2_%D0%BD%D0%B0%D1%87%D0%B0%D0%BB%D0%B5_XVIII_%D0%B2%D0%B5%D0%BA%D0%B0.png',
        confirms:
          'Историческая карта театра действий, составленная в XIX веке; помогает понять масштаб пространства.',
      },
      {
        id: 'natural-earth',
        title: 'Natural Earth 1:10m physical vectors',
        author: 'Natural Earth',
        year: '2026 (актуальная версия)',
        publisher: 'naturalearthdata.com',
        url: 'https://www.naturalearthdata.com/',
        confirms:
          'Географическая основа интерактивной карты: береговая линия, реки, озёра. Данные находятся в общественном достоянии.',
        note:
          'Маршруты и расположение войск на интерактивной карте — учебная реконструкция по опорным пунктам, а не GPS-треки 1711 года.',
      },
    ],
  },
];

export const sources = sourceGroups.flatMap((g) => g.sources);
