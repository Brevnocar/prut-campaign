import { mkdirSync, writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const url = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=PT+Serif:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600&display=swap';
const css = await (await fetch(url, { headers: { 'User-Agent': UA } })).text();

mkdirSync('src/assets/fonts', { recursive: true });
const blocks = css.split('@font-face').slice(1);
const out = [];
const seen = new Set();
for (const block of blocks) {
  const family = block.match(/font-family:\s*'([^']+)'/)?.[1];
  const style = block.match(/font-style:\s*(\w+)/)?.[1];
  const weight = block.match(/font-weight:\s*(\d+)/)?.[1];
  const range = block.match(/unicode-range:\s*([^;]+);/)?.[1] ?? '';
  const src = block.match(/url\((https:[^)]+\.woff2)\)/)?.[1];
  if (!family || !style || !weight || !src) continue;
  // Keep only the basic Cyrillic and Latin subsets.
  let subset = null;
  if (range.includes('U+0301') && range.includes('U+0400-045F')) subset = 'cyrillic';
  else if (range.includes('U+0000-00FF')) subset = 'latin';
  if (!subset) continue;
  const slug = `${family.toLowerCase().replace(/\s+/g, '-')}-${weight}-${style}-${subset}`;
  if (seen.has(slug)) continue;
  seen.add(slug);
  const file = `${slug}.woff2`;
  const buf = Buffer.from(await (await fetch(src, { headers: { 'User-Agent': UA } })).arrayBuffer());
  writeFileSync(`src/assets/fonts/${file}`, buf);
  out.push({ family, style, weight, subset, file, bytes: buf.length });
}

let fontCss = '/* Local subsets of Google Fonts (SIL Open Font License). */\n';
for (const f of out) {
  fontCss += `@font-face{font-family:'${f.family}';font-style:${f.style};font-weight:${f.weight};font-display:swap;src:url('../assets/fonts/${f.file}') format('woff2');}\n`;
}
writeFileSync('src/styles/fonts.css', fontCss);
console.log(out.map((f) => `${f.family} ${f.weight} ${f.style} ${f.subset} ${Math.round(f.bytes / 1024)}KB`).join('\n'));
console.log('total', out.length);

