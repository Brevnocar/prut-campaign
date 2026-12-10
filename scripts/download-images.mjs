import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

const IMAGES = [
  { slug: 'peter-i-kneller', title: 'File:Sir Godfrey Kneller (1646-1723) - Peter the Great, Tsar of Russia (1672-1725) - RCIN 405645 - Royal Collection.jpg', width: 1200 },
  { slug: 'peter-i-nattier', title: 'File:J.-M. Nattier (d\'après) - Portrait de Pierre Ier (musée de l’Ermitage).jpg', width: 1200 },
  { slug: 'catherine-i-nattier', title: 'File:Catherine I of Russia by Nattier.jpg', width: 1200 },
  { slug: 'sheremetev', title: 'File:Boris P.Sheremetev by anonymous (1710, Kuskovo).jpg', width: 1200 },
  { slug: 'menshikov', title: 'File:John Simon, Portrait of Alexander Menshikov, Hermitage Museum ERG-14498.jpg', width: 1200 },
  { slug: 'cantemir', title: 'File:Dimitrie Cantemir - Portrait from Descriptio Moldaviae, 1716 (crop).jpg', width: 1200 },
  { slug: 'charles-xii', title: 'File:David von Krafft - King Charles XII of Sweden.jpg', width: 1200 },
  { slug: 'baltaci-mehmed', title: 'File:Baltacı Mehmet Pasha from William Hogarth (1697-1764) illustration Bataille du Prout.jpg', width: 900 },
  { slug: 'hogarth-battle-prut', title: 'File:Battle of Prut 1711 William Hogarth.jpg', width: 1400 },
  { slug: 'visscher-stanilesti-map', title: 'File:1711 map of the Battle of Stănileşti of the Pruth River Campaign by Nicolaes Visscher II.jpg', width: 2000 },
  { slug: 'visscher-danube-map', title: 'File:Exactissima Tabula qua tam Danubii Fluvii Pars Inferior.jpg', width: 1800 },
  { slug: 'azov-capture', title: 'File:Взятие крепости Азов (в 1696). Грав.Монталегре, кон.XVIIв. ГИ e1t.jpg', width: 1400 },
  { slug: 'charles-xii-bender', title: 'File:Charlex XII at Bender.jpg', width: 1000 },
  { slug: 'boulanger-prut-treaty', title: 'File:Gustave Boulanger, Catherine I of Russia negotiating the Treaty of Prut with the Turks, 1866, private collection.jpg', width: 900 },
  { slug: 'schonberg-catherine-prut', title: 'File:Johann N. Schönberg - Tzarin Catharina negotiating at the Pruth, 1711.jpg', width: 1400 },
  { slug: 'ivanov-peter-prut', title: 'File:Ivanov-Pruth.jpg', width: 1600 },
  { slug: 'poltava-engraving', title: 'File:The Battle of Poltava on 27 June 1709.jpg', width: 1600 },
  { slug: 'moldavia-map-1771', title: 'File:Tabvla Geographica Moldauiae - Descriptio antiqui et hodierni status Moldaviae, Frankfurt und Leipzig, 1771.jpg', width: 1400 },
  { slug: 'funck-report-1711', title: 'File:Перша сторінка звіту Томаса Функа про справжній перебіг битви біля річки Прут 01.jpg', width: 1000 },
  { slug: 'vienna-news-1711', title: 'File:Перша сторінка новин віденського уряду про капітуляцію царя 01.jpg', width: 900 },
  { slug: 'prut-river-engraving', title: 'File:Banks of the Pruth, the boundary between the Russian territory and Moldavia.jpg', width: 1600 },
  { slug: 'prut-river-19c', title: 'File:Moldavie, les bords du Pruth.jpg', width: 1600 },
  { slug: 'ottoman-army-huys', title: 'File:Frans Huys - The Ottoman army setting out.jpg', width: 1600 },
  { slug: 'janissaries-1558', title: 'File:Janissaries in 1558. Futūhāt-i jamīla of Arifi. Istanbul, Topkapi Palace Museum, H. 1592.jpg', width: 1200 },
  { slug: 'black-sea-map-1823', title: 'File:Карта Северного Причерноморья в начале XVIII века.png', width: 1800 },
  { slug: 'prut-battle-atlas-1911', title: 'File:Map of some battle in the Pruth Area.jpg', width: 1400 },
  { slug: 'prut-river-modern', title: 'File:Prut near Hoverla.jpg', width: 1400 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync('public/images', { recursive: true });
const meta = [];

for (const img of IMAGES) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', titles: img.title,
    prop: 'imageinfo', iiprop: 'url|extmetadata|size', iiurlwidth: String(img.width),
  });
  let data = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
      headers: { 'User-Agent': 'PrutCampaignSchoolProject/1.0 (educational)' },
    });
    const text = await res.text();
    try { data = JSON.parse(text); break; } catch { await sleep(4000); }
  }
  if (!data) { console.log('META FAIL', img.slug); continue; }
  const page = Object.values(data?.query?.pages ?? {})[0];
  const ii = page?.imageinfo?.[0];
  if (!ii) { console.log('IMAGEINFO MISSING', img.slug); continue; }
  const url = ii.thumburl || ii.url;
  const dest = `public/images/${img.slug}.jpg`;
  if (!existsSync(dest)) {
    const r = await fetch(url, { headers: { 'User-Agent': 'PrutCampaignSchoolProject/1.0 (educational)' } });
    if (!r.ok) { console.log('DOWNLOAD FAIL', img.slug, r.status); continue; }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 5000) { console.log('TOO SMALL', img.slug, buf.length); continue; }
    writeFileSync(dest, buf);
    console.log('OK', img.slug, Math.round(buf.length / 1024) + 'KB');
  } else {
    console.log('SKIP exists', img.slug);
  }
  const m = ii.extmetadata ?? {};
  const strip = (s) => (s || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  meta.push({
    slug: img.slug,
    file: `/images/${img.slug}.jpg`,
    title: page.title,
    artist: strip(m.Artist?.value),
    date: strip(m.DateTimeOriginal?.value),
    license: strip(m.LicenseShortName?.value),
    usage: strip(m.UsageTerms?.value),
    credit: strip(m.Credit?.value),
    description: strip(m.ImageDescription?.value),
    page: ii.descriptionurl,
    original: ii.url,
    width: ii.thumbwidth || ii.width,
    height: ii.thumbheight || ii.height,
  });
  await sleep(1800);
}
writeFileSync('scripts/images-meta.json', JSON.stringify(meta, null, 2), 'utf8');
console.log('TOTAL', meta.length);
