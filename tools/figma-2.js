const D={"slug":"02-minh-anh","theme":"creative","name":"Minh Anh","brand":"MA / STUDIO","title":"Little ideas.<br><em>Big colors!</em>","plain":"Little ideas. Big colors!","eyebrow":"MINH ANH — MY CREATIVE SPACE","intro":"I enjoy drawing, trying new things, and finding colorful ways to bring an idea to life.","note":"There is always room for a new idea.","about":"Try it. Learn. Try again.","bio":"A sketchbook, a few colored pencils, and plenty of questions beginning with “what if?” are how I start a project. I am learning to combine shapes, letters, and colors to tell my own stories.","skills":["Color Choices","Illustration","Typography","HTML and CSS"],"level":"Beginner","concept":"Bold · Yellow and Pink","color":"#c43857","bg":"#fffdf4","ink":"#202020","accent":"#ffe15b","mail":"minhanh@example.com","projects":[["Creative Day","POSTER","A set of posters for a classroom creativity day, using simple shapes and cheerful colors.","poster"],["A Board of Feelings","ILLUSTRATION","Friendly little characters that express happiness, curiosity, and the courage to try something new.","shapes"],["The Color Club","HTML · CSS","A website for an art club, with its activity schedule and a collection of student work.","studio"]],"activities":[["Collect Ideas","Notice interesting colors and stories around me."],["Make Several Sketches","Try at least three ways to express an idea."],["Create and Share","Choose one approach, finish it, and share the result."]],"art":["<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"600\" viewBox=\"0 0 800 600\"><rect width=\"800\" height=\"600\" fill=\"#ffe15b\"/><circle cx=\"268\" cy=\"280\" r=\"135\" fill=\"#ff7b8f\" stroke=\"#202020\" stroke-width=\"5\"/><rect x=\"400\" y=\"203\" width=\"220\" height=\"250\" rx=\"35\" fill=\"#8997f3\" stroke=\"#202020\" stroke-width=\"5\" transform=\"rotate(12 510 330)\"/><path d=\"m430 82 13 42 45 2-36 27 12 42-35-26-36 26 14-42-36-27 44-2Z\" fill=\"#ffe15b\" stroke=\"#202020\" stroke-width=\"4\"/><g fill=\"#202020\"><ellipse cx=\"224\" cy=\"270\" rx=\"10\" ry=\"17\"/><ellipse cx=\"302\" cy=\"270\" rx=\"10\" ry=\"17\"/><ellipse cx=\"476\" cy=\"319\" rx=\"10\" ry=\"17\"/><ellipse cx=\"548\" cy=\"332\" rx=\"10\" ry=\"17\"/></g><path d=\"M229 317q35 37 71-1M470 369q30 33 61 9\" fill=\"none\" stroke=\"#202020\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"600\" viewBox=\"0 0 800 600\"><rect width=\"800\" height=\"600\" fill=\"#ffe15b\"/><rect x=\"195\" y=\"65\" width=\"410\" height=\"475\" fill=\"#ff6e85\" stroke=\"#202020\" stroke-width=\"5\" transform=\"rotate(-5 400 300)\"/><circle cx=\"365\" cy=\"245\" r=\"90\" fill=\"#ffe15b\" stroke=\"#202020\" stroke-width=\"5\"/><path d=\"m430 275 120 180H310Z\" fill=\"#5666c6\" stroke=\"#202020\" stroke-width=\"5\"/><path d=\"M275 125h250m-250 31h160M270 482h115\" stroke=\"#202020\" stroke-width=\"12\"/><path d=\"m622 100 12 35 37 2-29 23 9 35-29-21-30 21 11-35-29-23 37-2Z\" fill=\"#ffe15b\" stroke=\"#202020\" stroke-width=\"4\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"600\" viewBox=\"0 0 800 600\"><rect width=\"800\" height=\"600\" fill=\"#ffe15b\"/><circle cx=\"268\" cy=\"280\" r=\"135\" fill=\"#ff7b8f\" stroke=\"#202020\" stroke-width=\"5\"/><rect x=\"400\" y=\"203\" width=\"220\" height=\"250\" rx=\"35\" fill=\"#8997f3\" stroke=\"#202020\" stroke-width=\"5\" transform=\"rotate(12 510 330)\"/><path d=\"m430 82 13 42 45 2-36 27 12 42-35-26-36 26 14-42-36-27 44-2Z\" fill=\"#ffe15b\" stroke=\"#202020\" stroke-width=\"4\"/><g fill=\"#202020\"><ellipse cx=\"224\" cy=\"270\" rx=\"10\" ry=\"17\"/><ellipse cx=\"302\" cy=\"270\" rx=\"10\" ry=\"17\"/><ellipse cx=\"476\" cy=\"319\" rx=\"10\" ry=\"17\"/><ellipse cx=\"548\" cy=\"332\" rx=\"10\" ry=\"17\"/></g><path d=\"M229 317q35 37 71-1M470 369q30 33 61 9\" fill=\"none\" stroke=\"#202020\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"600\" viewBox=\"0 0 800 600\"><rect width=\"800\" height=\"600\" fill=\"#ffe15b\"/><rect x=\"120\" y=\"100\" width=\"560\" height=\"400\" rx=\"12\" fill=\"#fff\" stroke=\"#202020\" stroke-width=\"5\"/><path d=\"M120 160h560\" stroke=\"#202020\" stroke-width=\"4\"/><circle cx=\"151\" cy=\"132\" r=\"7\" fill=\"#ff7b8f\"/><circle cx=\"179\" cy=\"132\" r=\"7\" fill=\"#ffe15b\"/><rect x=\"160\" y=\"202\" width=\"200\" height=\"250\" rx=\"95\" fill=\"#8997f3\"/><path d=\"m175 430 85-160 85 160\" fill=\"#ffe15b\"/><path d=\"M405 222h215m-215 32h160m-160 82h215m-215 30h180\" stroke=\"#202020\" stroke-width=\"12\"/><rect x=\"405\" y=\"412\" width=\"125\" height=\"36\" rx=\"18\" fill=\"#ff7b8f\"/></svg>"]};
const DESKTOP_X=1900;
const MAIN_X=12900;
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
