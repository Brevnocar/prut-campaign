// Fetch metadata for an explicit list of Commons files.
const titles = process.argv.slice(2);
const strip = (s) => (s || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const title of titles) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', titles: title,
    prop: 'imageinfo', iiprop: 'url|extmetadata|size', iiurlwidth: '1600',
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': 'PrutCampaignSchoolProject/1.0 (educational)' },
  });
  const data = await res.json();
  for (const p of Object.values(data?.query?.pages ?? {})) {
    const ii = p.imageinfo?.[0];
    if (!ii) { console.log('MISSING', title); continue; }
    const m = ii.extmetadata ?? {};
    console.log('\nTITLE:', p.title);
    console.log('SIZE:', ii.width + 'x' + ii.height);
    console.log('LIC:', strip(m.LicenseShortName?.value), '|', strip(m.UsageTerms?.value));
    console.log('ART:', strip(m.Artist?.value).slice(0, 200));
    console.log('DATE:', strip(m.DateTimeOriginal?.value).slice(0, 120));
    console.log('CREDIT:', strip(m.Credit?.value).slice(0, 160));
    console.log('DESC:', strip(m.ImageDescription?.value).slice(0, 400));
    console.log('PAGE:', ii.descriptionurl);
    console.log('THUMB:', ii.thumburl);
  }
  await sleep(1600);
}
