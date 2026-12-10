// Search Wikimedia Commons for candidate images and print metadata.
// Usage: node scripts/commons-search.mjs "query" [limit]
const query = process.argv[2];
const limit = process.argv[3] || '12';
const params = new URLSearchParams({
  action: 'query',
  format: 'json',
  generator: 'search',
  gsrsearch: `filetype:bitmap ${query}`,
  gsrnamespace: '6',
  gsrlimit: limit,
  prop: 'imageinfo',
  iiprop: 'url|extmetadata|size',
  iiurlwidth: '1000',
});

const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
  headers: { 'User-Agent': 'PrutCampaignSchoolProject/1.0 (educational)' },
});
const data = await res.json();
const pages = data?.query?.pages ?? {};
for (const p of Object.values(pages)) {
  const ii = p.imageinfo?.[0];
  if (!ii) continue;
  const m = ii.extmetadata ?? {};
  const strip = (s) => (s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  console.log('---');
  console.log('TITLE:', p.title);
  console.log('SIZE:', ii.width, 'x', ii.height, '|', Math.round((ii.size || 0) / 1024), 'KB');
  console.log('LICENSE:', strip(m.LicenseShortName?.value));
  console.log('ARTIST:', strip(m.Artist?.value).slice(0, 160));
  console.log('DATE:', strip(m.DateTimeOriginal?.value).slice(0, 80));
  console.log('DESC:', strip(m.ImageDescription?.value).slice(0, 260));
  console.log('URL:', ii.url);
  console.log('PAGE:', ii.descriptionurl);
}
