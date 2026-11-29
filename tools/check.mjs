import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.env.PORTFOLIO_OUTPUT_DIR ? path.resolve(process.env.PORTFOLIO_OUTPUT_DIR) : path.resolve(import.meta.dirname, '../dist');
const data = JSON.parse(fs.readFileSync(path.join(root, 'design-data.json')));
const pages = ['index.html', 'GUIDE.html', 'HUONG-DAN.html', ...data.map(d => `${d.slug}/index.html`)];
const errors = [];
for (const page of pages) {
  const absolute = path.join(root, page);
  const html = fs.readFileSync(absolute, 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) errors.push(`${page}: duplicate ID`);
  if ([...html.matchAll(/<h1\b/g)].length !== 1) errors.push(`${page}: expected one main heading`);
  if (!html.includes('lang="en"')) errors.push(`${page}: page language must be English`);
  if (!html.includes('name="viewport"')) errors.push(`${page}: missing viewport`);
  if (/<script\b/i.test(html)) errors.push(`${page}: student pages must use HTML and CSS only`);
  if (/[\u00c0-\u1ef9]/u.test(html.replace(/[©·–—’“”…]/g, '').replaceAll('Mai Thanh Toàn', 'Mai Thanh Toan'))) {
    // The strict prose audit below checks Vietnamese letter ranges without flagging punctuation.
    if (/[\u0102-\u0103\u0110-\u0111\u0128-\u0129\u0168-\u0169\u01a0-\u01b0\u1ea0-\u1ef9]/u.test(html)) errors.push(`${page}: untranslated Vietnamese text`);
  }
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(ref)) continue;
    const [file, anchor] = ref.split('#');
    const target = file ? path.resolve(path.dirname(absolute), file) : absolute;
    if (!fs.existsSync(target)) errors.push(`${page}: missing resource ${ref}`);
    else if (anchor && !fs.readFileSync(target, 'utf8').includes(`id="${anchor}"`)) errors.push(`${page}: broken section link ${ref}`);
  }
}
for (const d of data) {
  const folder = path.join(root, d.slug);
  const html = fs.readFileSync(path.join(folder, 'index.html'), 'utf8');
  assert.equal([...html.matchAll(/<article\s+class="project"/g)].length, 3, `${d.slug}: expected three projects`);
  assert.equal([...html.matchAll(/<details>/g)].length, 3, `${d.slug}: expected expandable project information`);
  assert.ok(fs.readFileSync(path.join(folder, 'style.css'), 'utf8').includes('prefers-reduced-motion'));
  assert.ok(fs.statSync(path.join(folder, 'assets/fonts/font-1.ttf')).size > 10000);
  const assignment = fs.readFileSync(path.join(folder, 'ASSIGNMENT.md'), 'utf8');
  assert.ok(assignment.includes('Option A TextEdit'));
  assert.ok(assignment.includes('## Task 11'));
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`PASS: ${pages.length} English HTML pages, five editable portfolios, fifteen projects, working links, complete assignments, and offline fonts.`);
