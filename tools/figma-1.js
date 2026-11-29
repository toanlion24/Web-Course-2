const D={"slug":"01-an-nhien","theme":"minimal","name":"Alex","brand":"Alex.","title":"Small things.<br><em>Big dreams.</em>","plain":"Small things. Big dreams.","eyebrow":"HELLO, I'M ALEX","intro":"A student who enjoys reading, drawing friendly characters, and turning ideas into websites.","note":"Learning something new every day.","about":"Growing through curiosity.","bio":"I believe a small idea can bring a little joy. After school, I like reading stories, collecting interesting observations, and trying a new design. This is my space to share what I am learning and creating.","skills":["Learning HTML","CSS and Color","Creative Writing","Teamwork"],"level":"Getting started","concept":"Minimal · Lavender","color":"#7354bb","bg":"#f8f7fc","ink":"#252035","accent":"#e9e1fa","mail":"alex@example.com","projects":[["My Reading Corner","HTML · CSS","A website about three favorite books, with cover illustrations, short introductions, and personal recommendations.","books"],["A Colorful Week","DESIGN","A visual weekly planner that makes room for schoolwork, reading, and the activities I enjoy.","planner"],["Our Class Website","HTML · CSS","A class website with our story, shared guidelines, and memorable activities.","school"]],"activities":[["Start with Curiosity","Find out how a website is put together."],["Learn by Making","Write HTML and try different colors with CSS."],["Share and Improve","Ask friends for feedback and improve one detail at a time."]],"art":["<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"600\" viewBox=\"0 0 800 600\"><rect width=\"800\" height=\"600\" fill=\"#e9e1fa\"/><circle cx=\"400\" cy=\"285\" r=\"210\" fill=\"#e9e1fa\"/><path d=\"M175 600v-88c0-115 98-171 225-171s225 56 225 171v88\" fill=\"#7354bb\"/><path d=\"M354 327v70q46 35 92 0v-70\" fill=\"#d99774\"/><ellipse cx=\"400\" cy=\"244\" rx=\"110\" ry=\"130\" fill=\"#f2ba91\"/><path d=\"M290 245q-42-177 113-176 148 6 108 191l-34-105q-80 66-168 25Z\" fill=\"#2c303b\"/><ellipse cx=\"360\" cy=\"248\" rx=\"7\" ry=\"10\" fill=\"#2c303b\"/><ellipse cx=\"442\" cy=\"248\" rx=\"7\" ry=\"10\" fill=\"#2c303b\"/><path d=\"M371 295q29 24 59 0\" fill=\"none\" stroke=\"#874b3d\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"m330 422 70 63 70-63\" fill=\"none\" stroke=\"#fff\" stroke-width=\"8\" opacity=\".8\"/><circle cx=\"143\" cy=\"159\" r=\"27\" fill=\"#efbd76\"/><path d=\"m647 296 10 31 32 1-26 20 9 30-25-18-26 18 10-30-26-20 32-1Z\" fill=\"#fff\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"600\" viewBox=\"0 0 800 600\"><rect width=\"800\" height=\"600\" fill=\"#e9e1fa\"/><ellipse cx=\"400\" cy=\"505\" rx=\"245\" ry=\"24\" fill=\"#15212b\" opacity=\".08\"/><rect x=\"180\" y=\"158\" width=\"142\" height=\"318\" rx=\"8\" fill=\"#7354bb\" transform=\"rotate(-9 180 158)\"/><rect x=\"340\" y=\"120\" width=\"150\" height=\"360\" rx=\"8\" fill=\"#f8bd86\"/><rect x=\"503\" y=\"196\" width=\"122\" height=\"283\" rx=\"8\" fill=\"#456b68\" transform=\"rotate(8 503 196)\"/><path d=\"M371 161h88m-88 15h65m-65 253h88\" stroke=\"#5d3625\" stroke-width=\"6\"/><circle cx=\"414\" cy=\"294\" r=\"47\" fill=\"#fff1cc\"/><path d=\"M390 302q24-61 48 0q-24 34-48 0\" fill=\"#7354bb\"/><path d=\"M216 223v177m322-156 64 9\" stroke=\"#fff\" stroke-width=\"7\" opacity=\".7\"/><circle cx=\"657\" cy=\"122\" r=\"30\" fill=\"#fff\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"600\" viewBox=\"0 0 800 600\"><rect width=\"800\" height=\"600\" fill=\"#e9e1fa\"/><ellipse cx=\"400\" cy=\"505\" rx=\"245\" ry=\"24\" fill=\"#15212b\" opacity=\".08\"/><rect x=\"145\" y=\"105\" width=\"510\" height=\"385\" rx=\"20\" fill=\"#fbfbff\" stroke=\"#273948\" stroke-width=\"3\"/><path d=\"M145 185h510\" stroke=\"#273948\" stroke-width=\"3\"/><circle cx=\"181\" cy=\"145\" r=\"8\" fill=\"#7354bb\"/><rect x=\"209\" y=\"138\" width=\"135\" height=\"12\" rx=\"6\" fill=\"#273948\"/><path d=\"M247 212v244m102-244v244m102-244v244m102-244v244M172 280h455M172 361h455\" stroke=\"#d9deeb\" stroke-width=\"2\"/><rect x=\"178\" y=\"223\" width=\"53\" height=\"42\" rx=\"5\" fill=\"#7354bb\"/><rect x=\"266\" y=\"301\" width=\"68\" height=\"43\" rx=\"5\" fill=\"#f6be82\"/><rect x=\"466\" y=\"384\" width=\"68\" height=\"43\" rx=\"5\" fill=\"#86b9a7\"/><rect x=\"365\" y=\"223\" width=\"68\" height=\"42\" rx=\"5\" fill=\"#b5a0e4\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"600\" viewBox=\"0 0 800 600\"><rect width=\"800\" height=\"600\" fill=\"#e9e1fa\"/><circle cx=\"655\" cy=\"110\" r=\"55\" fill=\"#f5c959\"/><path d=\"M0 445q200-110 400 0t400 0v155H0\" fill=\"#94bfa1\"/><rect x=\"210\" y=\"240\" width=\"380\" height=\"250\" fill=\"#fff6d8\"/><path d=\"m170 250 230-150 230 150\" fill=\"#7354bb\"/><rect x=\"357\" y=\"370\" width=\"86\" height=\"120\" rx=\"40\" fill=\"#597776\"/><g fill=\"#eab477\"><rect x=\"250\" y=\"285\" width=\"54\" height=\"54\"/><rect x=\"373\" y=\"285\" width=\"54\" height=\"54\"/><rect x=\"496\" y=\"285\" width=\"54\" height=\"54\"/></g><path d=\"M400 100V55h78v47h-78\" fill=\"#ef8b72\"/><path d=\"M0 517h800\" stroke=\"#6a9875\" stroke-width=\"5\"/></svg>"]};
const DESKTOP_X=0;
const MAIN_X=11000;
// Run in Figma MCP use_figma. make-figma.mjs supplies D, DESKTOP_X, and MAIN_X.
const d = D;
const dark = d.theme === 'coder';
const tokens = $fig.varCollection({ name: `Portfolio / ${d.name}`, modes: ['Default'] });
const col = (name, value, scopes=['FRAME_FILL','SHAPE_FILL','TEXT_FILL']) => tokens.colorVar({name,values:{Default:value},scopes});
const bg=col('background',d.bg), ink=col('text',d.ink), brand=col('brand',d.color), accent=col('accent',d.accent);
const colWhite=col('button/text','#ffffff',['TEXT_FILL']);
const muted=col('muted',dark?'#b2c3ce':d.theme==='nature'?'#526b58':'#5c5c6a',['TEXT_FILL']);
const border=col('border',dark?'#344754':d.theme==='nature'?'#c7d7bc':'#d8d8df',['FRAME_FILL','SHAPE_FILL','STROKE_COLOR']);
const radius=tokens.numVar({name:'radius/card',values:{Default:['creative','photo'].includes(d.theme)?0:12},scopes:['CORNER_RADIUS']});
const gap=tokens.numVar({name:'space/section',values:{Default:32},scopes:['GAP']});
const paint = c => [{type:'SOLID',color:c}];
const bodyFont={family:'DM Sans',style:'Regular'};
const strongFont={family:'DM Sans',style:'Bold'};
const headingFamily=['minimal','photo','nature'].includes(d.theme)?'Lora':'DM Sans';
const T=(s,size=16,opts={})=>$fig.text({name:s.slice(0,42),characters:s,fontName:bodyFont,fontSize:size,lineHeight:{unit:'PERCENT',value:165},fills:paint(ink),textAutoResize:'HEIGHT',layoutSizingHorizontal:'FILL',...opts});
const H=(s,size=44,opts={})=>T(s,size,{fontName:{family:headingFamily,style:headingFamily==='Lora'?'Regular':'Bold'},lineHeight:{unit:'PERCENT',value:125},letterSpacing:{unit:'PERCENT',value:-3},...opts});
const V=(name,children,opts={})=>$fig.autoLayout({name,layoutMode:'VERTICAL',layoutSizingHorizontal:'FILL',itemSpacing:16,...opts},children);
const R=(name,children,opts={})=>$fig.autoLayout({name,layoutMode:'HORIZONTAL',layoutSizingHorizontal:'FILL',itemSpacing:24,...opts},children);
const line=()=> $fig.rectangle({name:'Divider',height:1,layoutSizingHorizontal:'FILL',fills:paint(border)});
const eyebrow=s=>T(s,14,{fontName:strongFont,letterSpacing:{unit:'PERCENT',value:9},fills:paint(d.theme==='creative'?ink:brand)});
const artComponents=d.art.map((svg,i)=>$fig.svgComponent(svg,{name:`${d.name} / Illustration ${i}`,x:MAIN_X+i*210,y:0,width:200,height:150}));
const tag=$fig.component({name:`${d.name} / Skill tag`,x:MAIN_X,y:250,layoutMode:'HORIZONTAL',layoutSizingVertical:'HUG',paddingLeft:14,paddingRight:14,paddingTop:8,paddingBottom:8,cornerRadius:dark?6:28,strokes:paint(border),strokeWeight:1,fills:paint(bg)},[T('Learning HTML',14,{layoutSizingHorizontal:'HUG',fontName:dark?{family:'Space Mono',style:'Regular'}:bodyFont}).textProp('Label')]);
// Reuse the original Button from Simple Design System.
function button(label,secondary=false) {
  return $fig.instance('3:319',{name:`Button / ${label}`,props:{Label:label,Variant:secondary?'Neutral':'Primary',State:'Default',Size:'Medium'},fills:paint(secondary?bg:brand),cornerRadius:['minimal','nature'].includes(d.theme)?32:d.theme==='creative'?0:6,paddingTop:14,paddingBottom:14,paddingLeft:20,paddingRight:20});
}
const navItem=$fig.component({name:`${d.name} / Navigation link`,x:MAIN_X+300,y:250,layoutMode:'HORIZONTAL',layoutSizingVertical:'HUG',paddingTop:8,paddingBottom:8},[T('About Me',14,{layoutSizingHorizontal:'HUG'}).textProp('Label')]);
const step=$fig.component({name:`${d.name} / Journey step`,x:MAIN_X+600,y:250,width:330,layoutMode:'VERTICAL',itemSpacing:12,paddingTop:24,paddingBottom:d.theme==='nature'?24:0,paddingLeft:d.theme==='nature'?24:0,paddingRight:d.theme==='nature'?24:0,fills:d.theme==='nature'?paint(accent):[],cornerRadius:12},[H('Start with Curiosity',22).textProp('Title'),T('Find out how a website is put together.',16,{fills:paint(muted)}).textProp('Description')]);
function makeCard(mobile,featured=false) {
  const horizontal=d.theme==='creative'&&!mobile;
  const w=mobile?350:d.theme==='creative'?1120:d.theme==='photo'?544:357;
  const aw=horizontal?510:w-(dark?32:d.theme==='creative'?32:0);
  const art=$fig.instance(artComponents[1],{name:'Project artwork',width:aw,height:horizontal?350:mobile?262:d.theme==='photo'?featured?680:238:aw*.75}).instanceSwapProp('Artwork');
  const text=V('Project content',[
    T('HTML · CSS',13,{fills:paint(muted),letterSpacing:{unit:'PERCENT',value:8}}).textProp('Category'),
    H('My Reading Corner',24).textProp('Title'),
    T('A page about favorite books and my personal recommendations.',16,{fills:paint(muted)}).textProp('Description'),
    line(),T('Read About This Project',14,{fontName:strongFont})
  ],{itemSpacing:10,...(horizontal?{width:510,layoutSizingHorizontal:'FIXED'}:{}),paddingLeft:d.theme==='nature'?24:0,paddingRight:d.theme==='nature'?24:0,paddingBottom:d.theme==='nature'?24:0});
  return $fig.component({name:`${d.name} / Project card / ${mobile?'Mobile':featured?'Featured':'Desktop'}`,x:MAIN_X+(mobile?1180:0),y:featured?1600:650,width:w,layoutMode:horizontal?'HORIZONTAL':'VERTICAL',itemSpacing:horizontal?40:20,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',paddingTop:dark||d.theme==='creative'?16:0,paddingBottom:dark||d.theme==='creative'?16:0,paddingLeft:dark||d.theme==='creative'?16:0,paddingRight:dark||d.theme==='creative'?16:0,cornerRadius:radius,strokes:['creative','nature','coder'].includes(d.theme)?paint(d.theme==='creative'?ink:border):[],strokeWeight:d.theme==='creative'?2:1,fills:dark?[figma.util.solidPaint('#16242e')]:d.theme==='nature'?[figma.util.solidPaint('#fffef9')]:[]},[art,text]);
}
const desktopCard=makeCard(false),mobileCard=makeCard(true);
const featuredCard=d.theme==='photo'?makeCard(false,true):desktopCard;
function view(mobile) {
  const width=mobile?390:1280,pad=mobile?20:80,cw=width-2*pad;
  const section=(name,content,opts={})=>V(name,content,{itemSpacing:gap,paddingTop:mobile?48:80,paddingBottom:mobile?48:80,...opts});
  const nav=mobile?V('Navigation',[
    T(d.brand,19,{layoutSizingHorizontal:'HUG',fontName:strongFont}),
    R('Navigation links',['About Me','Projects','Contact'].map(s=>$fig.instance(navItem,{props:{Label:s}})),{layoutSizingHorizontal:'HUG'})
  ],{counterAxisAlignItems:'CENTER',paddingTop:22,paddingBottom:22,itemSpacing:8}):R('Navigation',[
    T(d.brand,20,{fontName:strongFont}),
    R('Navigation links',['About Me','Projects','Contact'].map(s=>$fig.instance(navItem,{props:{Label:s}})),{layoutSizingHorizontal:'HUG'})
  ],{paddingTop:30,paddingBottom:30,counterAxisAlignItems:'CENTER'});
  const title=d.plain.split(/(?<=\.) |(?<=!) /);
  const first=d.title.split('<br>')[0].replace(/<[^>]+>/g,'');
  const second=d.title.split('<br>')[1].replace(/<[^>]+>/g,'');
  const photo=d.theme==='photo';
  const textWidth=mobile?cw:photo?cw:570;
  const heading=V('Hero copy',[
    eyebrow(d.eyebrow),
    V('Main heading',[H(first,mobile?42:photo?72:64),H(second,mobile?42:photo?72:64,{fills:paint(brand),fontName:{family:headingFamily,style:headingFamily==='Lora'?'Italic':'Bold'}})],{itemSpacing:0}),
    T(d.intro,18,{fills:paint(muted)}),
    mobile?V('Hero actions',[button('Explore My Projects'),button('About Me',true)],{layoutSizingHorizontal:'HUG',itemSpacing:12}):R('Hero actions',[button('Explore My Projects'),button('About Me',true)],{layoutSizingHorizontal:'HUG',itemSpacing:14})
  ],{width:textWidth,layoutSizingHorizontal:mobile||photo?'FILL':'FIXED',itemSpacing:24});
  const artW=mobile?cw:photo?cw:494;
  const artHeight=mobile?262:photo?470:371;
  const heroArt=V('Hero illustration',[
    $fig.instance(artComponents[0],{name:'Hero artwork',width:artW,height:artHeight,cornerRadius:radius}),
    T(d.note+(photo?' · SVG illustration':''),14,{fills:paint(muted)})
  ],{width:artW,layoutSizingHorizontal:mobile||photo?'FILL':'FIXED',itemSpacing:16});
  const hero=section('Hero',mobile||photo?[heading,heroArt]:[R('Hero columns',[heading,heroArt],{itemSpacing:56,counterAxisAlignItems:'CENTER'})],{itemSpacing:32});
  const skills=mobile?V('Skills',d.skills.map(s=>$fig.instance(tag,{props:{Label:s}})),{itemSpacing:10,layoutSizingHorizontal:'HUG'}):V('Skills',[
    R('Skills row',[...d.skills.slice(0,2).map(s=>$fig.instance(tag,{props:{Label:s}}))],{layoutSizingHorizontal:'HUG',itemSpacing:10}),
    R('Skills row',[...d.skills.slice(2).map(s=>$fig.instance(tag,{props:{Label:s}}))],{layoutSizingHorizontal:'HUG',itemSpacing:10})
  ],{itemSpacing:10});
  const aLeft=V('About heading',[eyebrow('A LITTLE ABOUT ME'),H(d.about,mobile?32:42)],{...(mobile?{}:{width:440,layoutSizingHorizontal:'FIXED'}),itemSpacing:20});
  const aRight=V('About copy',[T(d.bio,16,{fills:paint(muted)}),H('Skills I Am Practicing',22),skills],{itemSpacing:20});
  const about=section('About',mobile?[aLeft,aRight]:[R('About columns',[aLeft,aRight],{itemSpacing:80})],['nature','creative'].includes(d.theme)?{fills:paint(accent),paddingLeft:mobile?24:40,paddingRight:mobile?24:40,cornerRadius:d.theme==='nature'?20:0}:{});
  const projectInstances=d.projects.map((p,i)=>$fig.instance(mobile?mobileCard:photo&&i===0?featuredCard:desktopCard,{name:`Project / ${p[0]}`,props:{Title:p[0],Category:p[1],Description:p[2],Artwork:artComponents[i+1].node?.id??''},layoutSizingHorizontal:d.theme==='creative'||mobile?'FILL':'FIXED'}));
  const worksTitle=H(photo?'Little Frames':d.theme==='creative'?'Things I Have Made':'A Few Small Projects',mobile?32:44);
  const projectList=mobile||d.theme==='creative'?V('Projects list',projectInstances,{itemSpacing:32}):photo?R('Gallery',[
    projectInstances[0],V('Gallery right',projectInstances.slice(1),{width:544,layoutSizingHorizontal:'FIXED',itemSpacing:32})
  ],{itemSpacing:32}):R('Projects grid',projectInstances,{itemSpacing:24});
  const works=section('Projects',[worksTitle,T(photo?'Example collection · SVG landscape illustrations':'Example ideas for a learning journey',14,{fills:paint(muted)}),projectList]);
  const journeySteps=d.activities.map(a=>$fig.instance(step,{props:{Title:a[0],Description:a[1]},layoutSizingHorizontal:'FILL'}));
  const journey=section('Journey',[H(d.theme==='nature'?'Small Steps for a Greener World':'My Learning Journey',mobile?32:44),T('Learning by making.',16,{fills:paint(muted)}),mobile?V('Journey steps',journeySteps,{itemSpacing:24}):R('Journey steps',journeySteps,{itemSpacing:40})]);
  const contactCopy=V('Contact copy',[eyebrow('LET US SHARE IDEAS'),H(d.theme==='nature'?'Have a Green Idea?':'Have an Idea to Share?',mobile?32:40),T('I enjoy learning from others and working on creative projects together.',16,{fills:paint(muted)}),T('Example portfolio · Placeholder email',14,{fills:paint(muted)})],{itemSpacing:14});
  const contact=section('Contact',mobile?[contactCopy,button(d.mail)]:[R('Contact row',[contactCopy,button(d.mail)],{counterAxisAlignItems:'CENTER',itemSpacing:40})],{fills:paint(accent),cornerRadius:radius,paddingLeft:mobile?24:48,paddingRight:mobile?24:48,paddingTop:mobile?32:48,paddingBottom:mobile?32:48});
  const footer=V('Footer',[line(),T(`© 2026 ${d.name} · A little space with plenty to explore.`,14,{fills:paint(muted)}),T('Back to Top',14)],{itemSpacing:16,paddingTop:32,paddingBottom:32});
  return $fig.autoLayout({name:`${d.name} / ${mobile?'Mobile 390':'Desktop 1280'}`,x:DESKTOP_X+(mobile?1360:0),y:200,width,layoutMode:'VERTICAL',layoutSizingHorizontal:'FIXED',paddingLeft:pad,paddingRight:pad,itemSpacing:0,fills:paint(bg)},[nav,line(),hero,...(['photo','creative','coder'].includes(d.theme)?[line(),works,line(),about]:[line(),about,line(),works]),line(),journey,contact,footer]);
}
// Materialize illustration components before using their IDs in instance swaps.
await $fig.done();
const desktop=view(false), mobile=view(true);
await $fig.done();
// Apply the product font and colors to the imported buttons.
for (const screen of [desktop.node,mobile.node]) {
  const buttons=screen.query('INSTANCE').filter(n=>n.name.startsWith('Button /'));
  buttons.each(n=>{
    const secondary=n.name==='Button / About Me';
    $fig.get(n.id).set({fills:paint(secondary?bg:brand),strokes:secondary?paint(border):[],strokeWeight:1});
    $fig.query('TEXT',n).set({fontName:strongFont,fontSize:14,fills:paint(secondary?ink:dark?bg:colWhite)});
  });
}
await $fig.done();
desktop.screenshot({scale:0.45});
return {desktop:desktop.node.id,mobile:mobile.node.id,desktopHeight:desktop.node.height,mobileHeight:mobile.node.height,textLayers:desktop.node.query('TEXT').length,instances:desktop.node.query('INSTANCE').length,fontFamily:desktop.node.query('TEXT').first().fontName.family};
