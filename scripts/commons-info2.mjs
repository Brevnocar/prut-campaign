const titles = [
  'File:Prut near Hoverla.jpg',
  'File:Banks of the Pruth, the boundary between the Russian territory and Moldavia.jpg',
  'File:Moldavie, les bords du Pruth.jpg',
  'File:Frans Huys - The Ottoman army setting out.jpg',
  'File:Janissaries in 1558. Futūhāt-i jamīla of Arifi. Istanbul, Topkapi Palace Museum, H. 1592.jpg',
  'File:Перша сторінка новин віденського уряду про капіталізацію царя 01.jpg',
  'File:Перша сторінка новин віденського уряду про капітуляцію царя 01.jpg'
];
const strip = (s) => (s || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
for (const title of titles) {
  const params = new URLSearchParams({ action: 'query', format: 'json', titles: title, prop: 'imageinfo', iiprop: 'extmetadata|url', iiurlwidth: '600' });
  const data = await (await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { 'User-Agent': 'PrutCampaignSchoolProject/1.0' } })).json();
  const p = Object.values(data.query.pages)[0];
  const ii = p.imageinfo?.[0];
  if (!ii) { console.log('MISSING', title); continue; }
  const m = ii.extmetadata;
  console.log('\n' + p.title);
  console.log('LIC:', strip(m.LicenseShortName?.value), '|', strip(m.UsageTerms?.value));
  console.log('ART:', strip(m.Artist?.value).slice(0, 180));
  console.log('DATE:', strip(m.DateTimeOriginal?.value).slice(0, 80));
  console.log('CREDIT:', strip(m.Credit?.value).slice(0, 140));
  console.log('DESC:', strip(m.ImageDescription?.value).slice(0, 220));
}
