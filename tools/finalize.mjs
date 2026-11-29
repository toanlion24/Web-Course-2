import fs from 'node:fs';
import path from 'node:path';
import { editorMarkdown } from './learning-guide.mjs';

const base = path.resolve(import.meta.dirname, '..');
const root = process.env.PORTFOLIO_OUTPUT_DIR ? path.resolve(process.env.PORTFOLIO_OUTPUT_DIR) : path.join(base, 'dist');
if (root.toLowerCase() === path.join(base, 'dist').toLowerCase()) throw new Error('Use a separate staging output folder.');
const data = JSON.parse(fs.readFileSync(path.join(root, 'design-data.json')));
const nodes = [['4:108', '4:259'], ['5:286', '5:423'], ['5:730', '5:879'], ['7:663', '7:804'], ['7:1111', '7:1256']];
const url = 'https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ';
let assignment = fs.readFileSync(path.join(base, 'README.md'), 'utf8');
if (!assignment.includes('## Work without Visual Studio')) {
  assignment = assignment.replace('## Task 1', editorMarkdown + '\n## Task 1');
  fs.writeFileSync(path.join(base, 'README.md'), assignment);
}
// Downloaded templates need self-contained instructions and working links.
const portableAssignment = assignment
  .replace(/\]\(dist\/([^)]*)\)/g, '](https://github.com/toanlion24/Web-Course-2/tree/main/dist/$1)')
  .replace('](LICENSE)', '](https://github.com/toanlion24/Web-Course-2/blob/main/LICENSE)');
fs.writeFileSync(path.join(root, 'ASSIGNMENT.md'), portableAssignment);
let gallery = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const [i, d] of data.entries()) {
  const desktop = `${url}?node-id=${nodes[i][0].replace(':', '-')}`;
  const mobile = `${url}?node-id=${nodes[i][1].replace(':', '-')}`;
  const folder = path.join(root, d.slug);
  let readme = fs.readFileSync(path.join(folder, 'README.md'), 'utf8');
  readme += `\n## Figma frame links\n- Desktop: ${desktop}\n- Mobile: ${mobile}\n\nThe existing Figma file is an earlier visual reference. Its original names and language may differ from the English source.\n\n## Your complete assignment\nRead [ASSIGNMENT.md](ASSIGNMENT.md) for all eleven tasks, examples, submission requirements, and the assessment rubric.\n\n${editorMarkdown}`;
  fs.writeFileSync(path.join(folder, 'README.md'), readme);
  fs.writeFileSync(path.join(folder, 'ASSIGNMENT.md'), portableAssignment);
  fs.writeFileSync(path.join(folder, 'FIGMA.url'), `[InternetShortcut]\nURL=${desktop}\n`);
  fs.copyFileSync(path.join(base, 'LICENSE'), path.join(folder, 'LICENSE'));
  gallery = gallery.replace(`href="${url}" target="_blank" rel="noopener noreferrer">Open Figma</a>`, `href="${desktop}" target="_blank" rel="noopener noreferrer">Open Figma</a>`);
  d.figma = { desktop, mobile };
}
fs.writeFileSync(path.join(root, 'index.html'), gallery);
fs.writeFileSync(path.join(root, 'figma-links.json'), JSON.stringify(data.map(d => ({ name: d.name, ...d.figma })), null, 2));
fs.copyFileSync(path.join(base, 'LICENSE'), path.join(root, 'LICENSE'));
fs.writeFileSync(path.join(root, 'README.md'), `# Five Editable Student Portfolios\n\nOpen index.html to browse the collection, or open index.html inside any template folder. No installation or Internet connection is required.\n\n${data.map(d => `- ${d.slug}: ${d.concept}`).join('\n')}\n\nRead GUIDE.html for a quick start and ASSIGNMENT.md for the full eleven-task English assignment. Each template contains its own README.md and ASSIGNMENT.md.\n\nStudents may edit every HTML file, CSS rule, SVG illustration, and image in their own working copy. No generator or build command is needed.\n\n${editorMarkdown}\n## Figma references\n${url}\nThe existing file has ten editable desktop and mobile reference frames. It predates the English source, so some names and wording may differ. Cropping in the Khanh Linh frames may need manual adjustment.\n\nThe characters, projects, and email addresses are examples. A mailto link opens a local email app; the site has no messaging backend.\n\n## License and author\nOriginal code, documents, and SVG illustrations: MIT. Author: Mai Thanh Toàn (toanlion24). Fonts: SIL OFL; see assets/fonts.\n`);
console.log('Added English assignments, editor options, Figma links, and licenses to each template.');
