import fs from 'node:fs';
import path from 'node:path';
const base=path.resolve(import.meta.dirname,'..');
const sourceRoot = process.env.PORTFOLIO_OUTPUT_DIR || path.join(base, 'dist');
const data=JSON.parse(fs.readFileSync(path.join(sourceRoot,'design-data.json')));
const template=fs.readFileSync(path.join(base,'tools/figma-template.js'),'utf8');
data.forEach((d,i)=>{
  d.art=['hero', 'project-1', 'project-2', 'project-3'].map(a=>fs.readFileSync(path.join(sourceRoot,d.slug,'assets',`${a}.svg`),'utf8'));
  const script=`const D=${JSON.stringify(d)};\nconst DESKTOP_X=${i*1900};\nconst MAIN_X=${11000+i*1900};\n${template}`;
  fs.writeFileSync(path.join(base,'tools',`figma-${i+1}.js`),script);
});
console.log('Five Figma scripts are ready.');
