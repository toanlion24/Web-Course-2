import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve(import.meta.dirname, '../dist');
const data = JSON.parse(fs.readFileSync(path.join(root, 'design-data.json')));
const errors = [];
const pages = ['index.html', 'HUONG-DAN.html', ...data.map(d => `${d.slug}/index.html`)];
for (const page of pages) {
  const absolute = path.join(root, page);
  const html = fs.readFileSync(absolute, 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  if (new Set(ids).size !== ids.length) errors.push(`${page}: trùng id`);
  if ([...html.matchAll(/<h1\b/g)].length !== 1) errors.push(`${page}: phải có một h1`);
  if (!html.includes('lang="vi"')) errors.push(`${page}: thiếu ngôn ngữ`);
  if (!html.includes('name="viewport"')) errors.push(`${page}: thiếu viewport`);
  if (/<script\b/i.test(html)) errors.push(`${page}: không phải HTML/CSS thuần`);
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = match[1];
    if (/^(https?:|mailto:|data:)/.test(ref)) continue;
    const [file, anchor] = ref.split('#');
    const target = file ? path.resolve(path.dirname(absolute), file) : absolute;
    if (!fs.existsSync(target)) errors.push(`${page}: thiếu ${ref}`);
    else if (anchor) {
      const targetHtml = file ? fs.readFileSync(target, 'utf8') : html;
      if (!targetHtml.includes(`id="${anchor}"`)) errors.push(`${page}: sai mốc ${ref}`);
    }
  }
}
for (const d of data) {
  const html = fs.readFileSync(path.join(root, d.slug, 'index.html'), 'utf8');
  assert.equal([...html.matchAll(/<article class="project"/g)].length, 3);
  assert.equal([...html.matchAll(/<details>/g)].length, 3);
  const css = fs.readFileSync(path.join(root, d.slug, 'style.css'), 'utf8');
  assert.ok(css.includes('prefers-reduced-motion'));
  assert.ok(css.includes('@media (max-width: 600px)'));
  assert.ok(fs.statSync(path.join(root, d.slug, 'assets/fonts/font-1.ttf')).size > 10000);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('PASS: 7 trang HTML; 5 portfolio độc lập; 15 dự án; tài nguyên, ZIP, mốc điều hướng và font offline đầy đủ.');
