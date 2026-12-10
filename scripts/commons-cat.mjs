const cats = process.argv.slice(2);
const strip = (s) => (s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const cat of cats) {
  console.log(`\n######## ${cat}`);
  const params = new URLSearchParams({
    action: 'query', format: 'json', generator: 'categorymembers',
    gcmtitle: `Category:${cat}`, gcmtype: 'file', gcmlimit: '50',
    prop: 'imageinfo', iiprop: 'url|extmetadata|size', iiurlwidth: '600',
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': 'PrutCampaignSchoolProject/1.0 (educational)' },
  });
  const data = await res.json();
  for (const p of Object.values(data?.query?.pages ?? {})) {
    const ii = p.imageinfo?.[0];
    if (!ii) continue;
    const m = ii.extmetadata ?? {};
    console.log(`- ${p.title} | ${ii.width}x${ii.height} | ${strip(m.LicenseShortName?.value)}`);
  }
  await sleep(2000);
}
