const urls = [
  'https://old.bigenc.ru/military_science/text/3170415',
  'https://iriran.ru/sites/default/files/2024-09/Artamonov_V_A_Turetsko-russkaya_voyna_1710_1713.pdf',
  'https://search.rsl.ru/ru/record/01002568306',
  'https://www.reenactor.ru/ARH/PDF/Vodarskiy.pdf',
  'https://www.prlib.ru/item/441130',
  'https://www.vostlit.info/Texts/rus11/Jul/frametext10.htm',
  'https://rvb.ru/pushkin/01text/09petr/1183.htm',
  'https://www.booksite.ru/fulltext/185739/text.pdf',
  'https://www.britannica.com/event/Treaty-of-the-Pruth',
  'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/pruth-river-campaign-and-treaty',
  'https://islamansiklopedisi.org.tr/prut-antlasmasi',
  'https://www.rijksmuseum.nl/en/collection/SK-A-982',
  'https://www.rct.uk/collection/405645',
  'https://hermitagemuseum.org/wps/portal/hermitage/digital-collection/04.%20engraving/1510421',
  'https://purl.stanford.edu/qk819ph8444',
  'https://www.raremaps.com/gallery/detail/62821op/plan-tres-exact-de-la-battaille-donnee-entre-les-turcs-et-visscher-ii',
  'https://sok.riksarkivet.se/bildvisning/40006087_00276',
  'https://www.loc.gov/item/92504120/',
  'https://www.prlib.ru/section/682010',
  'https://www.runivers.ru/lib/book3253/10470/',
  'https://ru.wikisource.org/wiki/%D0%9F%D1%80%D1%83%D1%82%D1%81%D0%BA%D0%B8%D0%B9_%D0%BC%D0%B8%D1%80%D0%BD%D1%8B%D0%B9_%D0%B4%D0%BE%D0%B3%D0%BE%D0%B2%D0%BE%D1%80_(1711)',
  'https://www.hrono.ru/dokum/dog1711.html',
  'https://www.routledge.com/Ottoman-Wars-1700-1870-An-Empire-Besieged/Aksan/p/book/9780582308077',
  'https://yalebooks.yale.edu/book/9780300103007/peter-the-great/',
  'https://www.cambridge.org/core/books/peter-the-great/2A0B7A7E3A6E5F6D6A0B7A7E3A6E5F6D',
];
for (const u of urls) {
  try {
    const res = await fetch(u, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0' } });
    const ct = res.headers.get('content-type') || '';
    console.log(res.status, ct.split(';')[0], u.slice(0, 110));
  } catch (e) {
    console.log('ERR', u.slice(0, 110), e.message);
  }
}
