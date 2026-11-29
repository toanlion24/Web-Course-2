import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '../dist');
const data = JSON.parse(fs.readFileSync(path.join(root, 'design-data.json')));
const css = await fetch('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Lora:ital,wght@0,400;1,400&family=Space+Mono:wght@400;700').then(r => { if (!r.ok) throw new Error('Font CSS'); return r.text(); });
const files = [];
let local = css;
for (const [i, match] of [...css.matchAll(/url\((https:[^)]+)\)/g)].entries()) {
  const name = `font-${i + 1}.ttf`;
  const response = await fetch(match[1]);
  if (!response.ok) throw new Error(`Font ${i}`);
  files.push([name, Buffer.from(await response.arrayBuffer())]);
  local = local.replace(match[1], name);
}
local = local.replaceAll("src:", "font-display: swap;\n  src:");
for (const family of ['dmsans', 'lora', 'spacemono']) {
  const response = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/OFL.txt`);
  if (!response.ok) throw new Error(`License ${family}`);
  files.push([`${family}-OFL.txt`, Buffer.from(await response.text())]);
}
for (const folder of ['assets/fonts', ...data.map(d => `${d.slug}/assets/fonts`)]) {
  const target = path.join(root, folder);
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(path.join(target, 'fonts.css'), local);
  for (const [name, buffer] of files) fs.writeFileSync(path.join(target, name), buffer);
}
console.log(`Saved ${files.length - 3} fonts and three OFL licenses in each template.`);
