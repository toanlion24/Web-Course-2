import fs from 'node:fs';
import path from 'node:path';
const outputArgument = process.argv.find(value => value.startsWith('--output='));
if (!outputArgument) throw new Error('Supply --output=PATH to a separate staging folder. Existing student files are never regenerated in place.');
const root = path.resolve(outputArgument.slice('--output='.length));
if (root.toLowerCase() === path.resolve(import.meta.dirname, '../dist').toLowerCase()) throw new Error('Refusing to overwrite the live dist folder. Generate a separate staging copy.');
const write = (file, content) => { fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true }); fs.writeFileSync(path.join(root, file), content.trimStart()); };
const figma = 'https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ';
import data from "./portfolio-data.mjs";
import { guideHtml } from "./learning-guide.mjs";
// Original vector illustrations. Edit their colors directly in the SVG.
function art(kind, c='#7354bb', bg='#e9e1fa') {
  const start=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="${bg}"/>`;
  const end='</svg>';
  const shadow='<ellipse cx="400" cy="505" rx="245" ry="24" fill="#15212b" opacity=".08"/>';
  const drawings={
    books:`${shadow}<rect x="180" y="158" width="142" height="318" rx="8" fill="${c}" transform="rotate(-9 180 158)"/><rect x="340" y="120" width="150" height="360" rx="8" fill="#f8bd86"/><rect x="503" y="196" width="122" height="283" rx="8" fill="#456b68" transform="rotate(8 503 196)"/><path d="M371 161h88m-88 15h65m-65 253h88" stroke="#5d3625" stroke-width="6"/><circle cx="414" cy="294" r="47" fill="#fff1cc"/><path d="M390 302q24-61 48 0q-24 34-48 0" fill="${c}"/><path d="M216 223v177m322-156 64 9" stroke="#fff" stroke-width="7" opacity=".7"/><circle cx="657" cy="122" r="30" fill="#fff"/>`,
    planner:`${shadow}<rect x="145" y="105" width="510" height="385" rx="20" fill="#fbfbff" stroke="#273948" stroke-width="3"/><path d="M145 185h510" stroke="#273948" stroke-width="3"/><circle cx="181" cy="145" r="8" fill="${c}"/><rect x="209" y="138" width="135" height="12" rx="6" fill="#273948"/><path d="M247 212v244m102-244v244m102-244v244m102-244v244M172 280h455M172 361h455" stroke="#d9deeb" stroke-width="2"/><rect x="178" y="223" width="53" height="42" rx="5" fill="${c}"/><rect x="266" y="301" width="68" height="43" rx="5" fill="#f6be82"/><rect x="466" y="384" width="68" height="43" rx="5" fill="#86b9a7"/><rect x="365" y="223" width="68" height="42" rx="5" fill="#b5a0e4"/>`,
    school:`<circle cx="655" cy="110" r="55" fill="#f5c959"/><path d="M0 445q200-110 400 0t400 0v155H0" fill="#94bfa1"/><rect x="210" y="240" width="380" height="250" fill="#fff6d8"/><path d="m170 250 230-150 230 150" fill="${c}"/><rect x="357" y="370" width="86" height="120" rx="40" fill="#597776"/><g fill="#eab477"><rect x="250" y="285" width="54" height="54"/><rect x="373" y="285" width="54" height="54"/><rect x="496" y="285" width="54" height="54"/></g><path d="M400 100V55h78v47h-78" fill="#ef8b72"/><path d="M0 517h800" stroke="#6a9875" stroke-width="5"/>`,
    poster:`<rect x="195" y="65" width="410" height="475" fill="#ff6e85" stroke="#202020" stroke-width="5" transform="rotate(-5 400 300)"/><circle cx="365" cy="245" r="90" fill="#ffe15b" stroke="#202020" stroke-width="5"/><path d="m430 275 120 180H310Z" fill="#5666c6" stroke="#202020" stroke-width="5"/><path d="M275 125h250m-250 31h160M270 482h115" stroke="#202020" stroke-width="12"/><path d="m622 100 12 35 37 2-29 23 9 35-29-21-30 21 11-35-29-23 37-2Z" fill="#ffe15b" stroke="#202020" stroke-width="4"/>`,
    shapes:`<circle cx="268" cy="280" r="135" fill="#ff7b8f" stroke="#202020" stroke-width="5"/><rect x="400" y="203" width="220" height="250" rx="35" fill="#8997f3" stroke="#202020" stroke-width="5" transform="rotate(12 510 330)"/><path d="m430 82 13 42 45 2-36 27 12 42-35-26-36 26 14-42-36-27 44-2Z" fill="#ffe15b" stroke="#202020" stroke-width="4"/><g fill="#202020"><ellipse cx="224" cy="270" rx="10" ry="17"/><ellipse cx="302" cy="270" rx="10" ry="17"/><ellipse cx="476" cy="319" rx="10" ry="17"/><ellipse cx="548" cy="332" rx="10" ry="17"/></g><path d="M229 317q35 37 71-1M470 369q30 33 61 9" fill="none" stroke="#202020" stroke-width="5" stroke-linecap="round"/>`,
    studio:`<rect x="120" y="100" width="560" height="400" rx="12" fill="#fff" stroke="#202020" stroke-width="5"/><path d="M120 160h560" stroke="#202020" stroke-width="4"/><circle cx="151" cy="132" r="7" fill="#ff7b8f"/><circle cx="179" cy="132" r="7" fill="#ffe15b"/><rect x="160" y="202" width="200" height="250" rx="95" fill="#8997f3"/><path d="m175 430 85-160 85 160" fill="#ffe15b"/><path d="M405 222h215m-215 32h160m-160 82h215m-215 30h180" stroke="#202020" stroke-width="12"/><rect x="405" y="412" width="125" height="36" rx="18" fill="#ff7b8f"/>`,
    code:`<rect x="112" y="100" width="576" height="400" rx="14" fill="#15252f" stroke="#63818f" stroke-width="3"/><path d="M112 158h576" stroke="#344b59" stroke-width="2"/><circle cx="148" cy="130" r="8" fill="#f08c88"/><circle cx="176" cy="130" r="8" fill="#f5c86b"/><circle cx="204" cy="130" r="8" fill="#78f0bf"/><g fill="none" stroke-width="10" stroke-linecap="round"><path d="m266 235-65 65 65 65m268-130 65 65-65 65" stroke="#78f0bf"/><path d="m438 210-76 180" stroke="#a0b6ff"/><path d="M268 440h260" stroke="#344b59"/></g>`,
    space:`<circle cx="400" cy="280" r="140" fill="#8494e7"/><ellipse cx="400" cy="280" rx="246" ry="60" transform="rotate(-25 400 280)" fill="none" stroke="#78f0bf" stroke-width="27"/><path d="M306 200q89-72 178 12M290 291q97-53 220 26" fill="none" stroke="#6472c1" stroke-width="25"/><g fill="#e6edf6"><circle cx="142" cy="140" r="5"/><circle cx="645" cy="143" r="5"/><circle cx="156" cy="449" r="5"/><circle cx="613" cy="463" r="5"/><circle cx="549" cy="77" r="4"/></g><circle cx="655" cy="365" r="27" fill="#f6bd83"/>`,
    sea:`<rect width="800" height="600" fill="#c0e0ed"/><circle cx="565" cy="165" r="78" fill="#f9ad6e"/><path d="M0 310h800v290H0" fill="#4f95a5"/><path d="M0 392q180-80 400 0t400 0v208H0" fill="#247788"/><path d="M0 510q250-120 500-28t300-32v150H0" fill="#eecda3"/><path d="m168 420 66-140 66 140Z" fill="#fff6dc"/><path d="M227 280v163m-79-5h163l-25 25H173Z" fill="#244d60" stroke="#244d60" stroke-width="5"/>`,
    city:`<rect width="800" height="600" fill="#f5d6b7"/><circle cx="627" cy="130" r="71" fill="#f29f77"/><path d="M0 450h800v150H0" fill="#263e51"/><path d="M85 450V200h145v250m35 0V120h150v330m35 0V240h135v210m30 0V180h120v270" fill="#688c9a"/><path d="M265 120h150v330H265" fill="#ba6e53"/><g fill="#ffe8b4"><path d="M107 238h32v44h-32Zm0 80h32v44h-32Zm64-80h32v44h-32Zm0 80h32v44h-32ZM296 164h32v44h-32Zm58 0h32v44h-32Zm-58 80h32v44h-32Zm58 0h32v44h-32ZM478 281h30v42h-30Zm52 0h30v42h-30Z"/></g><path d="M340 450v150" stroke="#edc798" stroke-width="7"/>`,
    garden:`<circle cx="650" cy="118" r="63" fill="#f3cf73"/><path d="M0 440q140-130 310-42t490-70v272H0" fill="#9ec18a"/><path d="M0 530q270-180 800-52v122H0" fill="#659972"/><path d="M406 445V194" stroke="#315e43" stroke-width="12" stroke-linecap="round"/><path d="M402 300Q230 300 254 154q148 3 148 146m9 64Q577 360 556 212q-145-1-145 152" fill="#387b51"/><path d="m305 419 28 140h151l30-140Z" fill="#d58b62"/><path d="M293 419h231v28H293" fill="#b86f4f"/><path d="m278 187 125 113m134-56L414 361" stroke="#a0c68c" stroke-width="5"/>`,
    eco:`${shadow}<path d="M273 223h253l-30 274H305Z" fill="#fbfaf0" stroke="#356c50" stroke-width="7"/><path d="M331 226v-61a68 68 0 0 1 136 0v61" fill="none" stroke="#356c50" stroke-width="15"/><path d="M400 417q-99-8-73-105 97-11 73 105m5-50q-8-86 76-88 29 86-76 88" fill="#67965f"/><path d="M401 418v-70" stroke="#356c50" stroke-width="6"/><circle cx="629" cy="160" r="47" fill="#edc873"/><path d="m604 161 16 16 31-33" fill="none" stroke="#356c50" stroke-width="7"/>`,
    portrait:`<circle cx="400" cy="285" r="210" fill="${bg}"/><path d="M175 600v-88c0-115 98-171 225-171s225 56 225 171v88" fill="${c}"/><path d="M354 327v70q46 35 92 0v-70" fill="#d99774"/><ellipse cx="400" cy="244" rx="110" ry="130" fill="#f2ba91"/><path d="M290 245q-42-177 113-176 148 6 108 191l-34-105q-80 66-168 25Z" fill="#2c303b"/><ellipse cx="360" cy="248" rx="7" ry="10" fill="#2c303b"/><ellipse cx="442" cy="248" rx="7" ry="10" fill="#2c303b"/><path d="M371 295q29 24 59 0" fill="none" stroke="#874b3d" stroke-width="6" stroke-linecap="round"/><path d="m330 422 70 63 70-63" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/><circle cx="143" cy="159" r="27" fill="#efbd76"/><path d="m647 296 10 31 32 1-26 20 9 30-25-18-26 18 10-30-26-20 32-1Z" fill="#fff"/>`
  };
  return start + (drawings[kind] || drawings.portrait) + end;
}
const baseCss=`/* 1. Base styles. Edit the color variables in :root to personalize this template. */
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 6rem; }
body { margin: 0; color: var(--ink); background: var(--bg); font-family: 'DM Sans', Arial, sans-serif; font-size: 1rem; line-height: 1.7; }
img, svg { display: block; width: 100%; height: auto; }
a { color: inherit; text-underline-offset: .25em; }
button, input, textarea { font: inherit; }
::selection { background: var(--accent); color: var(--ink); }
:focus-visible { outline: 3px solid var(--color); outline-offset: 5px; }
.container { width: min(1120px, calc(100% - 3rem)); margin-inline: auto; }
.skip-link { position: fixed; z-index: 100; top: -6rem; left: 1rem; padding: .8rem 1rem; background: var(--bg); }
.skip-link:focus { top: 1rem; }
.site-header { border-bottom: 1px solid var(--line); }
.nav { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; min-height: 94px; }
.brand { font-weight: 700; font-size: 1.3rem; text-decoration: none; letter-spacing: -.04em; }
.nav-links { display: flex; gap: 2rem; align-items: center; }
.nav-links a { text-decoration: none; font-size: .9rem; padding-block: .7rem; }
.nav-links a:hover { color: var(--color); text-decoration: underline; }
.eyebrow { font-size: .85rem; font-weight: 700; letter-spacing: .13em; margin: 0 0 1.4rem; }
h1, h2, h3, p { margin-top: 0; }
h1 { font-size: clamp(2.6rem, 5.2vw, 4.5rem); line-height: 1.17; letter-spacing: -.055em; margin-bottom: 1.6rem; }
h1 em { font-style: normal; color: var(--color); }
h2 { font-size: clamp(2rem, 3.3vw, 3rem); line-height: 1.25; letter-spacing: -.045em; margin-bottom: 1.5rem; }
h3 { font-size: 1.4rem; line-height: 1.4; letter-spacing: -.025em; margin-bottom: .6rem; }
p { max-width: 65ch; }
.intro { font-size: 1.13rem; max-width: 46ch; color: var(--muted); margin-bottom: 2rem; }
.hero { display: grid; grid-template-columns: 1.15fr 1fr; gap: 3.5rem; align-items: center; padding-block: 5rem; }
.hero-art { position: relative; margin: 0; min-width: 0; }
.hero-art svg { aspect-ratio: 4/3; border-radius: var(--radius); }
.hero-art figcaption { margin-top: 1rem; color: var(--muted); font-size: .9rem; }
.button { display: inline-flex; min-height: 48px; padding: .8rem 1.4rem; align-items: center; justify-content: center; border: 1px solid var(--color); border-radius: var(--button-radius); color: var(--button-text); background: var(--color); text-decoration: none; font-weight: 700; }
.button:hover { filter: brightness(.9); }
.button.secondary { color: var(--ink); background: transparent; border-color: var(--line); }
.actions { display: flex; flex-wrap: wrap; gap: .8rem; }
.section { padding-block: 5rem; border-top: 1px solid var(--line); }
.section-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 2rem; margin-bottom: 2rem; }
.section-heading h2 { margin-bottom: 0; }
.section-heading p { color: var(--muted); margin: 0; font-size: .9rem; }
.about { display: grid; grid-template-columns: .85fr 1.15fr; gap: 5rem; }
.about p { color: var(--muted); }
.tags { display: flex; flex-wrap: wrap; gap: .6rem; padding: 0; list-style: none; margin: 1.5rem 0 0; }
.tags li { border: 1px solid var(--line); border-radius: 30px; padding: .45rem .9rem; font-size: .9rem; }
.projects { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }
.project { min-width: 0; }
.project-art { overflow: hidden; border-radius: var(--radius); margin-bottom: 1.4rem; }
.project-art svg { transition: transform .3s; }
.project:hover .project-art svg { transform: scale(1.03); }
.project .category { font-size: .8rem; letter-spacing: .1em; color: var(--muted); margin: 0 0 .55rem; }
.project p { color: var(--muted); font-size: .95rem; }
details { border-top: 1px solid var(--line); padding-block: .85rem; font-size: .9rem; }
summary { cursor: pointer; font-weight: 700; padding: .3rem 0; }
details p { margin: .8rem 0 .2rem; }
.journey { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.5rem; list-style: none; padding: 0; margin-bottom: 0; }
.journey li { border-top: 2px solid var(--color); padding-top: 1.5rem; }
.journey p { color: var(--muted); margin-bottom: 0; }
.contact { margin-block: 0 4rem; padding: 4rem; background: var(--accent); border-radius: var(--radius); display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
.contact h2 { margin-bottom: 1rem; }
.contact p { margin: 0; color: var(--muted); }
.email { overflow-wrap: anywhere; }
.site-footer { border-top: 1px solid var(--line); padding-block: 1.5rem; }
.footer-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; color: var(--muted); font-size: .85rem; }
.footer-row p { margin: 0; }
.footer-row a { padding-block: .5rem; }
.demo-note { font-size: .85rem; margin-top: .9rem; color: var(--muted); }
/* 3. Responsive layouts for tablets and phones. */
@media (max-width: 800px) {
  .hero { gap: 2rem; padding-block: 3.5rem; }
  .projects { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .about { gap: 2rem; }
  .contact { padding: 2.5rem; }
}
@media (max-width: 600px) {
  html { scroll-padding-top: 1rem; }
  .container { width: calc(100% - 2.5rem); }
  .nav { min-height: 110px; flex-direction: column; justify-content: center; gap: .25rem; padding-block: 1rem; }
  .nav-links { gap: 1.4rem; }
  .hero, .about, .projects, .journey { grid-template-columns: 1fr; }
  .hero { padding-block: 3rem; gap: 2rem; }
  .hero-art { max-width: 440px; width: 100%; justify-self: center; }
  .section { padding-block: 3rem; }
  .section-heading { display: block; }
  .section-heading p { margin-top: 1rem; }
  .about { gap: 1rem; }
  .project { margin-bottom: 1rem; }
  .journey { gap: 2rem; }
  .contact { padding: 2rem 1.5rem; flex-direction: column; align-items: flex-start; margin-bottom: 2rem; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition: none !important; animation: none !important; }
}
`;
const themeCss={
minimal:`h1, h2 { font-family: 'Lora', Georgia, serif; font-weight: 400; letter-spacing: -.05em; }
h1 em { font-style: italic; }
.hero-art svg { border-radius: 50% 50% 6px 6px; }
.hero-art { padding: 1.5rem; background: #efeafa; border-radius: 48% 48% 4px 4px; transform: rotate(2deg); }
.hero-art figcaption { text-align: center; }
.hero { padding-block: 5.5rem; }
.eyebrow { color: var(--color); }
@media(max-width:600px) { .hero { padding-block: 3rem; } .hero-art { max-width: 340px; } }`,
creative:`h1 { font-weight: 800; font-size: clamp(3rem, 5.7vw, 5rem); }
h1 em { color: #be3553; }
.site-header { border-bottom: 2px solid var(--ink); }
.brand { font-size: 1.1rem; letter-spacing: -.02em; }
.hero-art svg { border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--ink); transform: rotate(3deg); }
.hero-art figcaption { text-align: center; padding-top: .8rem; }
.eyebrow { display: inline-block; background: var(--accent); padding: .35rem .65rem; letter-spacing: .07em; }
.button { border: 2px solid var(--ink); box-shadow: 4px 4px 0 var(--ink); }
.button.secondary { border: 2px solid var(--ink); }
.section { border-top: 2px solid var(--ink); }
.about { background: var(--accent); padding: 3rem; margin-bottom: 3rem; border: 2px solid var(--ink); }
.projects { grid-template-columns: 1fr; gap: 2rem; }
.project { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; align-items: center; border: 2px solid var(--ink); padding: 1.5rem; background: #fff; box-shadow: 6px 6px 0 var(--ink); }
.project:nth-child(2) { background: #ffe9ef; }
.project:nth-child(3) { background: #edf0ff; }
.project-art { margin: 0; }
.contact { border: 2px solid var(--ink); }
.tags li { border-color: var(--ink); background: #fffdf4; }
@media(max-width:600px) { .about { padding: 1.5rem; } .project { grid-template-columns: 1fr; gap: 1rem; padding: 1rem; } }`,
coder:`.brand, .eyebrow, .category, .tags, .hero-art figcaption { font-family: 'Space Mono', Consolas, monospace; }
.eyebrow { color: var(--color); font-size: .8rem; }
.hero { position: relative; }
.hero-art { padding: 1rem; border: 1px solid #38515d; border-radius: 16px; background: #15232c; }
.hero-art figcaption { padding: .5rem 1rem 0; font-size: .8rem; color: #9bcec2; }
.project { background: #16242e; padding: 1rem; border: 1px solid var(--line); border-radius: 12px; }
.project-body { padding: .4rem; }
.project-art { border-radius: 6px; }
.about { grid-template-columns: 1fr 1fr; }
.tags li { border-radius: 6px; background: #1b2c35; color: #b9e9dd; }
.contact { border: 1px solid #38515d; }
::selection { background: #78f0bf; color: #101820; }
@media(max-width:600px) { .about { grid-template-columns: 1fr; } }`,
photo:`h1, h2 { font-family: 'Lora', Georgia, serif; font-weight: 400; }
h1 em { font-style: italic; }
.brand { font-size: .95rem; letter-spacing: .08em; }
.hero { grid-template-columns: 1fr; text-align: center; gap: 2rem; padding-bottom: 3rem; }
.hero .intro { margin-inline: auto; max-width: 55ch; }
.hero .actions { justify-content: center; }
.hero h1 { font-size: clamp(2.8rem, 5.8vw, 5rem); }
.hero-art { width: 100%; }
.hero-art svg { max-height: 470px; object-fit: cover; aspect-ratio: 16/7; }
.hero-art figcaption { display: flex; justify-content: space-between; }
.projects { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3rem 2rem; }
.project:first-child { grid-row: span 2; }
.project:first-child .project-art svg { aspect-ratio: 4/5; object-fit: cover; }
.project:nth-child(n+2) .project-art svg { aspect-ratio: 16/7; object-fit: cover; }
.project-art { margin-bottom: 1rem; }
.project h3 { font-family: 'Lora', Georgia, serif; font-weight: 400; font-size: 1.65rem; }
.contact { border-block: 1px solid var(--line); background: transparent; padding-inline: 0; }
@media(max-width:600px) { .projects { grid-template-columns: 1fr; gap: 2rem; } .hero-art svg { aspect-ratio: 4/3; } .hero-art figcaption { display: block; } .project:first-child .project-art svg, .project:nth-child(n+2) .project-art svg { aspect-ratio: 4/3; } }`,
nature:`h1, h2 { font-family: 'Lora', Georgia, serif; font-weight: 400; }
h1 em { font-style: italic; }
.brand { font-family: 'Lora', Georgia, serif; font-size: 1.15rem; font-weight: 400; }
.hero-art svg { border-radius: 48% 48% 10px 10px; }
.hero-art figcaption { text-align: center; }
.eyebrow { color: var(--color); }
.about { background: var(--accent); padding: 3rem; border-radius: 20px; margin-bottom: 2rem; border: none; }
.project { background: #fffef9; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
.project-art { border-radius: 0; margin-bottom: 0; }
.project-body { padding: 1.6rem; }
.journey li { border: 0; padding: 1.5rem; border-radius: 12px; background: #e4eddb; }
.contact { border-radius: 20px 70px 20px 20px; }
@media(max-width:600px) { .about { padding: 1.5rem; } }`
};
function projects(d) {return d.projects.map((p,i)=>`
        <!-- Project ${i+1}: replace the title, description, and artwork here. -->
        <article class="project">
          <div class="project-art" role="img" aria-label="Illustration for ${p[0]}">${art(p[3],d.color,d.accent)}</div>
          <div class="project-body">
            <p class="category">${p[1]}</p>
            <h3>${p[0]}</h3>
            <p>${p[2]}</p>
            <details>
              <summary>Read About This Project</summary>
              <p><strong>Goal:</strong> ${p[2]}</p>
              <p><strong>Process:</strong> sketch the layout on paper, write the content in HTML, style it with CSS, and test it on a phone.</p>
              <p><strong>What I learned:</strong> ${d.skills[i]} and how to explain an idea clearly.</p>
            </details>
          </div>
        </article>`).join('\n');}
for (const d of data) {
  const heroKind={minimal:'portrait',creative:'shapes',coder:'code',photo:'sea',nature:'garden'}[d.theme];
  write(`${d.slug}/assets/hero.svg`,art(heroKind,d.color,d.accent));
  d.projects.forEach((p,i)=>write(`${d.slug}/assets/project-${i+1}.svg`,art(p[3],d.color,d.accent)));
  write(`${d.slug}/style.css`, `@import url('assets/fonts/fonts.css');\n\n/* 2. Color palette for ${d.name}. */\n:root {\n  --bg: ${d.bg};\n  --ink: ${d.ink};\n  --color: ${d.color};\n  --accent: ${d.accent};\n  --muted: ${d.theme==='coder'?'#b2c3ce':d.theme==='nature'?'#526b58':'#5c5c6a'};\n  --line: ${d.theme==='coder'?'#344754':d.theme==='nature'?'#c7d7bc':'#d8d8df'};\n  --button-text: ${d.theme==='coder'?'#101820':'#ffffff'};\n  --radius: ${d.theme==='creative'||d.theme==='photo'?'0px':'12px'};\n  --button-radius: ${['minimal','nature'].includes(d.theme)?'40px':d.theme==='creative'?'0px':'6px'};\n}\n\n${baseCss}\n/* 4. Layout and details specific to this template. */\n${themeCss[d.theme]}\n`);
  const about=`
    <!-- ABOUT: replace this example with your own story. -->
    <section class="section about container" id="about" aria-labelledby="about-title">
      <div><p class="eyebrow">A LITTLE ABOUT ME</p><h2 id="about-title">${d.about}</h2></div>
      <div><p>${d.bio}</p><h3>Skills I Am Practicing</h3><ul class="tags">${d.skills.map(s=>`<li>${s}</li>`).join('')}</ul></div>
    </section>`;
  const works=`
    <!-- PROJECTS: details and summary open content using HTML only. No JavaScript is needed. -->
    <section class="section container" id="projects" aria-labelledby="work-title">
      <div class="section-heading"><h2 id="work-title">${d.theme==='photo'?'Little Frames':d.theme==='creative'?'Things I Have Made':'A Few Small Projects'}</h2><p>${d.theme==='photo'?'Example collection · SVG landscape illustrations':'Example ideas for a learning journey'}</p></div>
      <div class="projects">${projects(d)}</div>
    </section>`;
  write(`${d.slug}/index.html`,`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="An example portfolio for ${d.name}: an introduction, skills, projects, and a learning journey. An editable HTML and CSS student template.">
  <meta name="theme-color" content="${d.bg}">
  <title>${d.name} | Portfolio</title>
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <link rel="stylesheet" href="style.css">
</head>
<body id="top">
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <nav class="nav container" aria-label="Main navigation">
      <a class="brand" href="#top" aria-label="${d.name} — back to top">${d.brand.replaceAll('<','&lt;').replaceAll('>','&gt;')}</a>
      <div class="nav-links"><a href="#about">About Me</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
    </nav>
  </header>
  <main id="main-content">
    <!-- HERO: change the name, introduction, and portrait to make this page yours. -->
    <section class="hero container" aria-labelledby="hero-title">
      <div>
        <p class="eyebrow">${d.eyebrow}</p>
        <h1 id="hero-title">${d.title}</h1>
        <p class="intro">${d.intro}</p>
        <div class="actions"><a class="button" href="#projects">Explore My Projects</a><a class="button secondary" href="#about">About Me</a></div>
      </div>
      <figure class="hero-art">
        <div role="img" aria-label="${d.theme==='minimal'?'Illustrated portrait of Alex':d.theme==='photo'?'A vector illustration of a seaside landscape':d.theme==='coder'?'An illustrated code editor window':d.theme==='nature'?'An illustration of a green potted plant':'Colorful shapes and friendly characters'}">${art(heroKind,d.color,d.accent)}</div>
        <figcaption>${d.note}${d.theme==='photo'?'<span> SVG illustration · Replace it with your own image</span>':''}</figcaption>
      </figure>
    </section>
${['photo','creative','coder'].includes(d.theme)?works+about:about+works}
    <section class="section container" id="journey" aria-labelledby="journey-title">
      <div class="section-heading"><h2 id="journey-title">${d.theme==='nature'?'Small Steps for a Greener World':'My Learning Journey'}</h2><p>Learning by making.</p></div>
      <ol class="journey">${d.activities.map(a=>`<li><h3>${a[0]}</h3><p>${a[1]}</p></li>`).join('')}</ol>
    </section>
    <!-- CONTACT: example.com addresses are placeholders. Use an appropriate contact address before sharing. -->
    <section class="contact container" id="contact" aria-labelledby="contact-title">
      <div><p class="eyebrow">LET US SHARE IDEAS</p><h2 id="contact-title">${d.theme==='nature'?'Have a Green Idea?':'Have an Idea to Share?'}</h2><p>I enjoy learning from others and working on creative projects together.</p><p class="demo-note">Example portfolio · Placeholder email</p></div>
      <a class="button email" href="mailto:${d.mail}">${d.mail}</a>
    </section>
  </main>
  <footer class="site-footer"><div class="container footer-row"><p>© 2026 ${d.name} · A little space with plenty to explore.</p><a href="#top">Back to Top</a></div></footer>
</body>
</html>
`);
  write(`${d.slug}/assets/favicon.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${d.color}"/><circle cx="32" cy="32" r="15" fill="${d.theme==='coder'?'#101820':'#fff'}"/></svg>`);
  write(`${d.slug}/README.md`,`# ${d.name} — ${d.concept}

An independent HTML and CSS portfolio. Open **index.html** in your browser. No installation is needed.

## Files
- index.html: content, semantic HTML, projects, and contact links.
- style.css: color variables, base styles, responsive layouts, and template details. Comments are in English.
- assets/: original SVG illustrations and offline fonts. Inline SVG is editable in the HTML; separate SVG files are also provided.

## Quick customization
1. Replace ${d.name}, the introduction, and the project content in index.html.
2. Change --color, --bg, and --accent near the top of style.css.
3. Replace the artwork block in .hero-art or .project-art with an img element. Set its src and alt, and keep your images in assets/.
4. Replace ${d.mail}. example.com is a placeholder. A mailto link opens an email app; the website does not send messages.
5. Test a wide screen and a 390px phone layout. Check Tab navigation, links, buttons, and expandable project details.

## Practice tasks
- Level 1: change the personal information and main colors.
- Level 2: add a fourth project and another skill.
- Level 3: adjust the phone layout in @media (max-width: 600px).

## Figma
${figma}
Use the frame links below. Navigation, Hero, Projects, About, Journey, and Contact correspond to the HTML sections. Figma is a visual reference; HTML includes additional expandable project details.

The characters and projects are fictional classroom examples. ${d.theme==='photo'?'Landscape SVG illustrations are placeholders that students can replace with their own photos.':''}
`);
}
write('assets/favicon.svg','<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="15" fill="#243a53"/><path d="M15 20h8v24h-8zm13 0h8v24h-8zm13 0h8v24h-8z" fill="#f9ca82"/></svg>');
write('style.css',`@import url('assets/fonts/fonts.css');
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f6f8fb;color:#23354b;font:1rem/1.7 'DM Sans',Arial,sans-serif}a{color:inherit;text-underline-offset:4px}a:focus-visible{outline:3px solid #a73d31;outline-offset:5px}h1,h2,h3,p{margin-top:0}.wrap{width:min(1160px,calc(100% - 3rem));margin:auto}.top{border-bottom:1px solid #dce2eb}.top .wrap{min-height:88px;display:flex;align-items:center;justify-content:space-between;gap:20px}.logo{font-weight:700;font-size:1.3rem;text-decoration:none;letter-spacing:-.04em}.top nav{display:flex;gap:24px;font-size:.9rem}.top nav a{padding:12px 0}.intro{padding:72px 0 48px;display:grid;grid-template-columns:1.3fr 1fr;gap:48px;align-items:end}.eyebrow{text-transform:uppercase;letter-spacing:.13em;font-size:.82rem;font-weight:700;color:#82603d}h1{font-size:clamp(2.8rem,5vw,4.7rem);line-height:1.13;letter-spacing:-.055em;margin-bottom:24px}h1 em{font-family:'Lora',Georgia,serif;font-weight:400;color:#a73d31}.lead{max-width:53ch;color:#55657a;font-size:1.05rem}.intro-side{padding:28px;border-left:3px solid #e5b675}.intro-side p{margin-bottom:14px}.pill{display:inline-block;border:1px solid #c6d0dc;padding:5px 11px;border-radius:30px;margin:4px 4px 0 0;font-size:.83rem}.button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 20px;border:1px solid #23354b;border-radius:6px;text-decoration:none;font-weight:700;background:#23354b;color:#fff}.button.light{background:transparent;color:#23354b}.links{display:flex;flex-wrap:wrap;gap:12px;margin-top:25px}.section-head{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #dce2eb;padding-top:28px;margin-bottom:24px;gap:20px}.section-head h2{font-size:1.5rem;letter-spacing:-.03em;margin:0}.section-head p{font-size:.9rem;color:#55657a;margin:0}.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:24px}.card{grid-column:span 3;border:1px solid #dce2eb;border-radius:12px;overflow:hidden;background:#fff}.card:last-child{grid-column:span 6;display:grid;grid-template-columns:1fr 1fr}.preview{display:block;position:relative;overflow:hidden;aspect-ratio:16/10;padding:32px;isolation:isolate;text-decoration:none}.preview:hover .mini{transform:translateY(-5px)}.mini{position:relative;z-index:1;width:100%;height:100%;display:grid;grid-template-columns:1.1fr 1fr;gap:20px;align-items:center;transition:transform .25s}.mini .art{min-width:0}.mini svg{width:100%;height:auto;display:block}.mini .mini-name{font-size:.7rem;margin-bottom:15px;font-weight:700}.mini h3{font-size:clamp(1.3rem,2.1vw,1.85rem);line-height:1.25;letter-spacing:-.04em}.mini em{font-weight:400}.mini .mini-line{height:5px;width:80%;background:currentColor;opacity:.2;margin-top:8px}.mini .mini-button{display:block;width:90px;height:19px;background:currentColor;margin-top:16px;border-radius:20px}.card-body{padding:25px 28px}.card-body h3{font-size:1.5rem;letter-spacing:-.03em;margin-bottom:8px}.card-body p{color:#55657a}.card-top{display:flex;justify-content:space-between;align-items:center;gap:10px}.badge{font-size:.78rem;border:1px solid #c6d0dc;padding:3px 10px;border-radius:20px;white-space:nowrap}.card .links{margin-top:18px}.small-link{font-size:.9rem;padding:10px 0}.guide{display:grid;grid-template-columns:1fr 1fr;gap:50px;background:#e9eff6;border-radius:12px;padding:40px;margin:50px 0}.guide h2{font:400 2rem/1.3 'Lora',Georgia,serif}.guide ol{margin:0;padding-left:22px}.guide li{padding:6px 0}.footer{padding:24px 0;border-top:1px solid #dce2eb;font-size:.88rem;color:#55657a;display:flex;justify-content:space-between;gap:24px}.minimal .preview{background:#eae4f5;color:#493969}.minimal .art{background:#d9cdef;border-radius:50% 50% 3px 3px}.creative .preview{background:#ffe15b;color:#202020}.creative .art{border:2px solid #202020;box-shadow:5px 5px 0 #202020;transform:rotate(4deg)}.coder .preview{background:#101820;color:#78f0bf}.photo .preview{background:#e2eff5;color:#234658}.nature .preview{background:#deebd5;color:#27634a}.nature .art{border-radius:50% 50% 4px 4px;overflow:hidden}.card:last-child .preview{aspect-ratio:auto;min-height:300px}.callout{font-size:.85rem;color:#55657a}.mini h3 br{display:none}.mini .mini-name br{display:none}@media(max-width:700px){.intro{grid-template-columns:1fr;gap:20px;padding-top:40px}.intro-side{padding:15px 20px}.grid{grid-template-columns:1fr}.card,.card:last-child{grid-column:auto;display:block}.guide{grid-template-columns:1fr;padding:25px;gap:10px}.section-head{display:block}.section-head p{margin-top:8px}.top .wrap{padding:14px 0;flex-wrap:wrap;gap:0}.top nav{gap:20px}.preview{padding:25px}.mini h3{font-size:1.5rem}.footer{display:block}.card:last-child .preview{min-height:0;aspect-ratio:16/10}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
`);
write('index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Five editable HTML and CSS portfolios for middle school students, with source code, Figma references, responsive layouts, and practice tasks."><title>5 Portfolios | Student Web Studio</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="style.css"></head>
<body><header class="top"><div class="wrap"><a href="index.html" class="logo">student web studio / portfolio</a><nav aria-label="Navigation"><a href="#collection">Collection</a><a href="#getting-started">Getting Started</a><a href="${figma}" target="_blank" rel="noopener noreferrer">Figma</a></nav></div></header>
<main class="wrap"><section class="intro"><div><p class="eyebrow">For young creators</p><h1>One portfolio.<br><em>Make it your own.</em></h1><p class="lead">Five website templates to tell your own story. Choose a style, open the source files, and start turning your ideas into a personal website.</p><div class="links"><a class="button" href="#collection">Explore the Templates</a><a class="button light" href="downloads/5-portfolio-html-css.zip" download>Download All Source Files</a></div></div><aside class="intro-side"><p><strong>Designed and ready to customize.</strong></p><p>Each template includes desktop and mobile layouts, Figma references, and editing instructions in English.</p><span class="pill">Plain HTML + CSS</span><span class="pill">Works offline</span><span class="pill">No installation needed</span></aside></section>
<section id="collection" aria-labelledby="collection-title"><div class="section-head"><h2 id="collection-title">Choose Your Style</h2><p>Five styles · Five ways to tell your story</p></div><div class="grid">${data.map(d=>`<article class="card ${d.theme}"><a href="${d.slug}/index.html" class="preview" aria-label="View portfolio ${d.name}"><div class="mini"><div><p class="mini-name">${d.name.toUpperCase()}</p><h3>${d.title}</h3><div class="mini-line"></div><div class="mini-line"></div><span class="mini-button"></span></div><div class="art">${art({minimal:'portrait',creative:'shapes',coder:'code',photo:'sea',nature:'garden'}[d.theme],d.color,d.accent)}</div></div></a><div class="card-body"><div class="card-top"><h3>${d.name}</h3><span class="badge">${d.level}</span></div><p>${d.concept}. ${d.intro}</p><div class="links"><a class="button" href="${d.slug}/index.html">View Template</a><a class="small-link" href="downloads/${d.slug}.zip" download>Download Source</a><a class="small-link" href="${figma}" target="_blank" rel="noopener noreferrer">Open Figma</a></div></div></article>`).join('')}</div></section>
<section class="guide" id="getting-started" aria-labelledby="start-title"><div><p class="eyebrow">Get started in minutes</p><h2>From a starting template<br>to a space of your own.</h2><p>All you need is a browser and a plain text editor. No account, framework, or build tool is required.</p><a href="GUIDE.html">Read the Guide and Assignment</a></div><ol><li><strong>Choose and download a template.</strong> Unzip the downloaded folder.</li><li><strong>Open index.html.</strong> View the page in your browser.</li><li><strong>Edit the HTML and CSS.</strong> Change the name, projects, images, and colors.</li><li><strong>Resize the browser window.</strong> Check the layout at a phone size.</li><li><strong>Share your work.</strong> Show your class one thing you changed yourself.</li></ol></section><p class="callout">The characters and projects are examples. All SVG artwork is included in the source; replace it with your own images.</p></main>
<footer class="wrap footer"><p>Student Web Studio · Learning by making.</p><a href="${figma}" target="_blank" rel="noopener noreferrer">Figma Design Collection</a></footer></body></html>`);
write('GUIDE.html',guideHtml(figma));
write('HUONG-DAN.html','<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="0;url=GUIDE.html"><title>Portfolio Guide</title></head><body><h1>Portfolio Guide</h1><p><a href="GUIDE.html">Open the English project guide</a></p></body></html>');
write('design-data.json',JSON.stringify(data,null,2));
write('FIGMA.txt',`Figma Design Collection: ${figma}\nFive templates, each with desktop and mobile references.\n`);
console.log('Created five portfolios and the collection page.');
