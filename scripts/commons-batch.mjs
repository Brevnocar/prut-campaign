import { writeFileSync } from 'node:fs';

const queries = process.argv.slice(2);
const strip = (s) => (s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let out = '';

async function fetchQuery(query) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const params = new URLSearchParams({
      action: 'query', format: 'json', generator: 'search',
      gsrsearch: `filetype:bitmap ${query}`, gsrnamespace: '6', gsrlimit: '8',
      prop: 'imageinfo', iiprop: 'url|extmetadata|size', iiurlwidth: '900',
    });
    const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
      headers: { 'User-Agent': 'PrutCampaignSchoolProject/1.0 (educational; contact: student)' },
    });
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      await sleep(4000 * (attempt + 1));
    }
  }
  return null;
}

for (const query of queries) {
  const data = await fetchQuery(query);
  out += `\n\n######## ${query}\n`;
  for (const p of Object.values(data?.query?.pages ?? {})) {
    const ii = p.imageinfo?.[0];
    if (!ii) continue;
    const m = ii.extmetadata ?? {};
    out += `---\nTITLE: ${p.title}\nSIZE: ${ii.width}x${ii.height}\nLIC: ${strip(m.LicenseShortName?.value)}\nART: ${strip(m.Artist?.value).slice(0, 120)}\nDATE: ${strip(m.DateTimeOriginal?.value).slice(0, 60)}\nDESC: ${strip(m.ImageDescription?.value).slice(0, 200)}\nURL: ${ii.url.split('?')[0]}\nPAGE: ${ii.descriptionurl}\n`;
  }
  await sleep(2200);
}
writeFileSync('scripts/commons-results.txt', out, 'utf8');
console.log('done', queries.length);
