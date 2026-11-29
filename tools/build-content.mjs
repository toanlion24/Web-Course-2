import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '../dist');
const write = (file, content) => { fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true }); fs.writeFileSync(path.join(root, file), content.trimStart()); };
const figma = 'https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ';
const data = [
  { slug:'01-an-nhien', theme:'minimal', name:'An Nhiên', brand:'an nhiên.', title:'Những điều nhỏ.<br><em>Ước mơ lớn.</em>', plain:'Những điều nhỏ. Ước mơ lớn.', eyebrow:'XIN CHÀO, MÌNH LÀ AN NHIÊN', intro:'Một học sinh thích đọc sách, vẽ những điều dễ thương và biến ý tưởng thành trang web.', note:'Học một điều mới, mỗi ngày.', about:'Tò mò là cách mình lớn lên.', bio:'Mình tin một ý tưởng nhỏ cũng có thể mang đến niềm vui. Sau giờ học, mình thường đọc truyện, ghi lại những điều thú vị và thử thiết kế một thứ mới. Đây là góc nhỏ lưu giữ những gì mình đang học và làm.', skills:['HTML cơ bản','CSS & màu sắc','Viết sáng tạo','Làm việc nhóm'], level:'Dễ bắt đầu', concept:'Tối giản · Tím lavender', color:'#7354bb', bg:'#f8f7fc', ink:'#252035', accent:'#e9e1fa', projects:[['Góc sách của mình','HTML · CSS','Một trang giới thiệu ba cuốn sách yêu thích, có bìa sách, lời giới thiệu và góc cảm nhận.','books'],['Một tuần nhiều màu','THIẾT KẾ','Thời khóa biểu trực quan giúp mình cân bằng việc học, đọc sách và các hoạt động yêu thích.','planner'],['Lớp mình thật vui','HTML · CSS','Trang giới thiệu lớp với câu chuyện, nội quy và những hoạt động đáng nhớ.','school']], activities:[['Bắt đầu từ tò mò','Tìm hiểu cách một trang web được tạo ra.'],['Tự tay thực hành','Viết HTML và thử phối màu bằng CSS.'],['Chia sẻ cùng bạn bè','Nhận góp ý và sửa từng chi tiết nhỏ.']], mail:'annhien@example.com' },
  { slug:'02-minh-anh', theme:'creative', name:'Minh Anh', brand:'MA / STUDIO', title:'Ý tưởng nhỏ.<br><em>Sắc màu lớn!</em>', plain:'Ý tưởng nhỏ. Sắc màu lớn!', eyebrow:'MINH ANH — GÓC SÁNG TẠO', intro:'Mình thích vẽ, thích thử và thích làm mọi thứ theo cách thật nhiều màu sắc.', note:'Luôn có chỗ cho một ý tưởng mới.', about:'Thích thử. Thích sai. Thích làm lại.', bio:'Một cuốn sổ phác thảo, vài cây bút màu và rất nhiều câu hỏi “nếu như…”. Đó là cách mình bắt đầu mỗi dự án. Mình đang học cách kết hợp hình khối, chữ và màu để kể những câu chuyện của riêng mình.', skills:['Phối màu','Vẽ minh họa','Typography','HTML & CSS'], level:'Cơ bản', concept:'Nổi bật · Vàng & hồng', color:'#c43857', bg:'#fffdf4', ink:'#202020', accent:'#ffe15b', projects:[['Ngày hội sáng tạo','POSTER','Bộ poster ngày hội của lớp với hình khối đơn giản và những gam màu vui nhộn.','poster'],['Bảng cảm xúc','MINH HỌA','Những nhân vật nhỏ thể hiện niềm vui, sự tò mò và lòng can đảm thử điều mới.','shapes'],['Câu lạc bộ sắc màu','HTML · CSS','Trang giới thiệu câu lạc bộ mỹ thuật với lịch hoạt động và các sản phẩm của thành viên.','studio']], activities:[['Nhặt nhạnh ý tưởng','Ghi lại những màu sắc và câu chuyện quanh mình.'],['Phác thảo thật nhiều','Vẽ ít nhất ba cách thể hiện cho mỗi ý tưởng.'],['Biến thành sản phẩm','Chọn một phương án, hoàn thiện và chia sẻ.']], mail:'minhanh@example.com' },
  { slug:'03-gia-huy', theme:'coder', name:'Gia Huy', brand:'<gia.huy />', title:'Mình viết code.<br><em>Và cả ước mơ.</em>', plain:'Mình viết code. Và cả ước mơ.', eyebrow:'HELLO WORLD / GIA HUY', intro:'Một người thích giải câu đố, tìm hiểu công nghệ và xây những trang web có ích từ những dòng code đầu tiên.', note:'Đang học: CSS Grid & responsive.', about:'Mỗi lỗi sai là một bài học mới.', bio:'Mình bắt đầu với câu hỏi “Nút này hoạt động như thế nào?”. Từ những khối lệnh Scratch đến HTML và CSS, mình thích cảm giác tự làm được một sản phẩm chạy trên trình duyệt. Mục tiêu tiếp theo: làm web dễ dùng hơn trên điện thoại.', skills:['HTML5','CSS3','Scratch','Giải quyết vấn đề'], level:'Cơ bản → khá', concept:'Công nghệ · Đen & mint', color:'#78f0bf', bg:'#101820', ink:'#f1f7fa', accent:'#1b2c35', projects:[['Trang web đầu tiên','HTML · CSS','Portfolio giới thiệu bản thân với bố cục rõ ràng, điều hướng và thiết kế cho điện thoại.','code'],['Vũ trụ Scratch','SCRATCH','Ý tưởng trò chơi khám phá các hành tinh, luyện tư duy điều kiện và vòng lặp.','space'],['Lịch học thông minh','HTML · CSS','Giao diện lịch học theo tuần được sắp xếp bằng CSS Grid và nhãn màu cho từng môn.','planner']], activities:[['Khởi động với Scratch','Học tư duy logic qua các khối lệnh.'],['Làm quen HTML & CSS','Tự xây trang đầu tiên và chỉnh từng khoảng cách.'],['Tiếp tục khám phá','Tập đọc lỗi và thiết kế giao diện responsive.']], mail:'giahuy@example.com' },
  { slug:'04-khanh-linh', theme:'photo', name:'Khánh Linh', brand:'LINH / A LITTLE FRAME', title:'Nhìn chậm lại.<br><em>Thấy nhiều hơn.</em>', plain:'Nhìn chậm lại. Thấy nhiều hơn.', eyebrow:'GÓC NHÌN CỦA KHÁNH LINH', intro:'Mình lưu lại những khoảng trời, góc phố và khoảnh khắc bình thường theo một cách thật riêng.', note:'Những góc nhìn đang lớn lên.', about:'Một khung hình, một câu chuyện.', bio:'Mình thích đi bộ chậm, quan sát ánh sáng thay đổi và tìm những chi tiết thường bị bỏ qua. Góc portfolio này là nơi mình tập kể chuyện bằng hình ảnh, bố cục và những dòng ghi chú ngắn.', skills:['Quan sát ánh sáng','Bố cục hình ảnh','Kể chuyện','HTML & CSS'], level:'Khá', concept:'Tạp chí · Xanh trời & cam', color:'#bd4a27', bg:'#f5f9fc', ink:'#162d3c', accent:'#dcebf3', projects:[['Một chiều bên biển','PHONG CẢNH','Thử nghiệm bố cục với đường chân trời thấp, màu xanh của biển và điểm nhấn mặt trời.','sea'],['Thành phố thức giấc','ĐỜI THƯỜNG','Ghi lại nhịp điệu của các mái nhà, cửa sổ và ánh nắng đầu ngày.','city'],['Khoảng xanh nhỏ','THIÊN NHIÊN','Quan sát hình dáng của lá và những lớp không gian xanh trong một khu vườn.','garden']], activities:[['Quan sát','Tìm một chủ đề nhỏ trong cuộc sống thường ngày.'],['Chọn góc nhìn','Thử bố cục gần, xa và những khoảng trống.'],['Kể lại câu chuyện','Chọn hình và viết vài dòng về điều mình nhìn thấy.']], mail:'khanhlinh@example.com' },
  { slug:'05-bao-nam', theme:'nature', name:'Bảo Nam', brand:'nam & những mầm xanh', title:'Lớn lên cùng<br><em>những điều xanh.</em>', plain:'Lớn lên cùng những điều xanh.', eyebrow:'NHẬT KÝ XANH CỦA BẢO NAM', intro:'Mình thích cây cối, những thí nghiệm nhỏ và các ý tưởng giúp trường học xanh hơn mỗi ngày.', note:'Bắt đầu từ một hạt mầm.', about:'Việc nhỏ hôm nay, thay đổi ngày mai.', bio:'Chăm một chậu cây giúp mình học cách kiên nhẫn. Làm một dự án nhóm giúp mình hiểu sức mạnh của những hành động nhỏ. Mình ghi lại ở đây các thử nghiệm, hoạt động và điều học được trên hành trình sống xanh.', skills:['Quan sát khoa học','Chăm sóc cây','Thuyết trình','HTML & CSS'], level:'Cơ bản → khá', concept:'Tự nhiên · Xanh lá', color:'#27634a', bg:'#f3f7ef', ink:'#20382c', accent:'#dce9ce', projects:[['Vườn nhỏ bên cửa sổ','NHẬT KÝ','Theo dõi một chậu cây từ lúc gieo hạt, ghi nhận ánh sáng, lượng nước và sự thay đổi.','garden'],['Một tuần ít nhựa','HOẠT ĐỘNG','Bảng ý tưởng về các đồ dùng có thể tái sử dụng trong sinh hoạt hằng ngày ở lớp.','eco'],['Góc xanh của lớp','HTML · CSS','Trang web giới thiệu kế hoạch chăm cây, phân công các nhóm và ghi lại hoạt động.','school']], activities:[['Đặt câu hỏi','Điều gì có thể làm cho góc học tập xanh hơn?'],['Thử từ việc nhỏ','Gieo hạt, quan sát và ghi chép mỗi tuần.'],['Rủ bạn cùng làm','Chia sẻ cách làm và cùng chăm góc xanh của lớp.']], mail:'baonam@example.com' }
];
// Tranh vector gốc, không dùng ảnh mạng. Có thể đổi màu ngay trong SVG.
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
const baseCss=`/* 1. Nền tảng: sửa màu chủ đạo trong :root ở phần phong cách bên dưới. */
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
/* 3. Responsive: bố cục co lại khi xem trên máy tính bảng và điện thoại. */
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
        <!-- Dự án ${i+1}: thay tiêu đề, mô tả và hình minh họa tại đây. -->
        <article class="project">
          <div class="project-art" role="img" aria-label="Minh họa cho ${p[0]}">${art(p[3],d.color,d.accent)}</div>
          <div class="project-body">
            <p class="category">${p[1]}</p>
            <h3>${p[0]}</h3>
            <p>${p[2]}</p>
            <details>
              <summary>Xem ý tưởng thực hiện</summary>
              <p><strong>Mục tiêu:</strong> ${p[2]}</p>
              <p><strong>Cách làm:</strong> phác thảo bố cục trên giấy, viết nội dung bằng HTML, dùng CSS để chỉnh màu và thử lại trên điện thoại.</p>
              <p><strong>Điều học được:</strong> ${d.skills[i]} và cách trình bày một ý tưởng rõ ràng.</p>
            </details>
          </div>
        </article>`).join('\n');}
for (const d of data) {
  const heroKind={minimal:'portrait',creative:'shapes',coder:'code',photo:'sea',nature:'garden'}[d.theme];
  write(`${d.slug}/assets/hero.svg`,art(heroKind,d.color,d.accent));
  d.projects.forEach((p,i)=>write(`${d.slug}/assets/project-${i+1}.svg`,art(p[3],d.color,d.accent)));
  write(`${d.slug}/style.css`, `@import url('assets/fonts/fonts.css');\n\n/* 2. Bảng màu của mẫu ${d.name}. */\n:root {\n  --bg: ${d.bg};\n  --ink: ${d.ink};\n  --color: ${d.color};\n  --accent: ${d.accent};\n  --muted: ${d.theme==='coder'?'#b2c3ce':d.theme==='nature'?'#526b58':'#5c5c6a'};\n  --line: ${d.theme==='coder'?'#344754':d.theme==='nature'?'#c7d7bc':'#d8d8df'};\n  --button-text: ${d.theme==='coder'?'#101820':'#ffffff'};\n  --radius: ${d.theme==='creative'||d.theme==='photo'?'0px':'12px'};\n  --button-radius: ${['minimal','nature'].includes(d.theme)?'40px':d.theme==='creative'?'0px':'6px'};\n}\n\n${baseCss}\n/* 4. Bố cục và chi tiết riêng của mẫu. */\n${themeCss[d.theme]}\n`);
  const about=`
    <!-- GIỚI THIỆU: kể câu chuyện của chính em. -->
    <section class="section about container" id="gioi-thieu" aria-labelledby="about-title">
      <div><p class="eyebrow">MỘT CHÚT VỀ MÌNH</p><h2 id="about-title">${d.about}</h2></div>
      <div><p>${d.bio}</p><h3>Mình đang học & thực hành</h3><ul class="tags">${d.skills.map(s=>`<li>${s}</li>`).join('')}</ul></div>
    </section>`;
  const works=`
    <!-- DỰ ÁN: details/summary mở nội dung bằng HTML, không cần JavaScript. -->
    <section class="section container" id="du-an" aria-labelledby="work-title">
      <div class="section-heading"><h2 id="work-title">${d.theme==='photo'?'Những khung hình nhỏ':d.theme==='creative'?'Những thứ mình đã làm':'Một vài dự án nhỏ'}</h2><p>${d.theme==='photo'?'Bộ sưu tập mẫu · Tranh phong cảnh SVG':'Ý tưởng mẫu cho hành trình học tập'}</p></div>
      <div class="projects">${projects(d)}</div>
    </section>`;
  write(`${d.slug}/index.html`,`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Portfolio mẫu của ${d.name}: giới thiệu bản thân, kỹ năng, dự án và hành trình học tập. Mẫu HTML CSS cho học sinh.">
  <meta name="theme-color" content="${d.bg}">
  <title>${d.name} | Portfolio</title>
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <link rel="stylesheet" href="style.css">
</head>
<body id="dau-trang">
  <a class="skip-link" href="#noi-dung">Chuyển đến nội dung chính</a>
  <header class="site-header">
    <nav class="nav container" aria-label="Điều hướng chính">
      <a class="brand" href="#dau-trang" aria-label="${d.name} — về đầu trang">${d.brand.replaceAll('<','&lt;').replaceAll('>','&gt;')}</a>
      <div class="nav-links"><a href="#gioi-thieu">Về mình</a><a href="#du-an">Dự án</a><a href="#lien-he">Liên hệ</a></div>
    </nav>
  </header>
  <main id="noi-dung">
    <!-- HERO: thay tên, câu giới thiệu và chân dung bằng nội dung của em. -->
    <section class="hero container" aria-labelledby="hero-title">
      <div>
        <p class="eyebrow">${d.eyebrow}</p>
        <h1 id="hero-title">${d.title}</h1>
        <p class="intro">${d.intro}</p>
        <div class="actions"><a class="button" href="#du-an">Khám phá dự án</a><a class="button secondary" href="#gioi-thieu">Làm quen với mình</a></div>
      </div>
      <figure class="hero-art">
        <div role="img" aria-label="${d.theme==='minimal'?'Chân dung minh họa An Nhiên':d.theme==='photo'?'Phong cảnh biển minh họa bằng vector':d.theme==='coder'?'Cửa sổ lập trình minh họa':d.theme==='nature'?'Chậu cây xanh minh họa':'Những hình khối và nhân vật nhiều màu'}">${art(heroKind,d.color,d.accent)}</div>
        <figcaption>${d.note}${d.theme==='photo'?'<span> Minh họa SVG · Có thể thay bằng ảnh của em</span>':''}</figcaption>
      </figure>
    </section>
${['photo','creative','coder'].includes(d.theme)?works+about:about+works}
    <section class="section container" id="hanh-trinh" aria-labelledby="journey-title">
      <div class="section-heading"><h2 id="journey-title">${d.theme==='nature'?'Từng bước, từng mầm xanh':'Hành trình của mình'}</h2><p>Học bằng cách tự tay làm.</p></div>
      <ol class="journey">${d.activities.map(a=>`<li><h3>${a[0]}</h3><p>${a[1]}</p></li>`).join('')}</ol>
    </section>
    <!-- LIÊN HỆ: địa chỉ example.com chỉ là mẫu. Thay bằng địa chỉ phù hợp trước khi dùng. -->
    <section class="contact container" id="lien-he" aria-labelledby="contact-title">
      <div><p class="eyebrow">CÙNG CHIA SẺ Ý TƯỞNG</p><h2 id="contact-title">${d.theme==='nature'?'Cùng gieo một ý tưởng xanh?':'Bạn có một ý tưởng hay?'}</h2><p>Mình luôn vui khi được học hỏi và làm dự án cùng bạn.</p><p class="demo-note">Portfolio minh họa · Email mẫu</p></div>
      <a class="button email" href="mailto:${d.mail}">${d.mail}</a>
    </section>
  </main>
  <footer class="site-footer"><div class="container footer-row"><p>© 2026 ${d.name} · Một góc nhỏ, nhiều điều để khám phá.</p><a href="#dau-trang">Về đầu trang</a></div></footer>
</body>
</html>
`);
  write(`${d.slug}/assets/favicon.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${d.color}"/><circle cx="32" cy="32" r="15" fill="${d.theme==='coder'?'#101820':'#fff'}"/></svg>`);
  write(`${d.slug}/README.md`,`# ${d.name} — ${d.concept}

Mẫu portfolio độc lập, chỉ dùng HTML và CSS. Mở **index.html** bằng trình duyệt, không cần cài đặt.

## Cấu trúc
- index.html: toàn bộ nội dung, các thẻ ngữ nghĩa, dự án và liên hệ.
- style.css: bảng màu, nền tảng, responsive và phong cách riêng. Có chú thích tiếng Việt.
- assets/: SVG minh họa gốc và font chữ dùng offline. SVG trong trang được đặt trực tiếp trong HTML để dễ mang sang Figma; bản SVG rời cũng có sẵn để thay thế.

## Chỉnh sửa nhanh
1. Thay tên ${d.name}, câu giới thiệu và nội dung dự án trong index.html.
2. Thay màu --color, --bg, --accent ở đầu style.css.
3. Thay minh họa: đổi khối SVG trong .hero-art hoặc .project-art thành thẻ img có src và alt phù hợp; ảnh nên để trong assets/.
4. Thay email ${d.mail}. Địa chỉ example.com là minh họa. Liên kết mailto mở ứng dụng email, không gửi thư từ website.
5. Mở ở màn hình rộng và màn hình 390px. Kiểm tra bàn phím Tab, menu, nút và mục mở rộng.

## Bài thực hành
- Mức 1: đổi thông tin cá nhân và màu chủ đạo.
- Mức 2: thêm dự án thứ tư và một kỹ năng.
- Mức 3: chỉnh bố cục điện thoại trong @media (max-width: 600px).

## Figma
${figma}
Tìm khung ${d.name} / Desktop và ${d.name} / Mobile. Các mục Navigation, Hero, Projects, About, Journey, Contact tương ứng các phần cùng tên trong HTML. Bản thiết kế là mốc tham khảo; HTML có thêm nội dung mở rộng bằng details.

Nhân vật và dự án đều là nội dung minh họa cho lớp học. ${d.theme==='photo'?'Các tranh phong cảnh SVG là hình thay thế để học sinh tự đổi sang ảnh do mình chụp.':''}
`);
}
write('assets/favicon.svg','<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="15" fill="#243a53"/><path d="M15 20h8v24h-8zm13 0h8v24h-8zm13 0h8v24h-8z" fill="#f9ca82"/></svg>');
write('style.css',`@import url('assets/fonts/fonts.css');
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f6f8fb;color:#23354b;font:1rem/1.7 'DM Sans',Arial,sans-serif}a{color:inherit;text-underline-offset:4px}a:focus-visible{outline:3px solid #a73d31;outline-offset:5px}h1,h2,h3,p{margin-top:0}.wrap{width:min(1160px,calc(100% - 3rem));margin:auto}.top{border-bottom:1px solid #dce2eb}.top .wrap{min-height:88px;display:flex;align-items:center;justify-content:space-between;gap:20px}.logo{font-weight:700;font-size:1.3rem;text-decoration:none;letter-spacing:-.04em}.top nav{display:flex;gap:24px;font-size:.9rem}.top nav a{padding:12px 0}.intro{padding:72px 0 48px;display:grid;grid-template-columns:1.3fr 1fr;gap:48px;align-items:end}.eyebrow{text-transform:uppercase;letter-spacing:.13em;font-size:.82rem;font-weight:700;color:#82603d}h1{font-size:clamp(2.8rem,5vw,4.7rem);line-height:1.13;letter-spacing:-.055em;margin-bottom:24px}h1 em{font-family:'Lora',Georgia,serif;font-weight:400;color:#a73d31}.lead{max-width:53ch;color:#55657a;font-size:1.05rem}.intro-side{padding:28px;border-left:3px solid #e5b675}.intro-side p{margin-bottom:14px}.pill{display:inline-block;border:1px solid #c6d0dc;padding:5px 11px;border-radius:30px;margin:4px 4px 0 0;font-size:.83rem}.button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 20px;border:1px solid #23354b;border-radius:6px;text-decoration:none;font-weight:700;background:#23354b;color:#fff}.button.light{background:transparent;color:#23354b}.links{display:flex;flex-wrap:wrap;gap:12px;margin-top:25px}.section-head{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #dce2eb;padding-top:28px;margin-bottom:24px;gap:20px}.section-head h2{font-size:1.5rem;letter-spacing:-.03em;margin:0}.section-head p{font-size:.9rem;color:#55657a;margin:0}.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:24px}.card{grid-column:span 3;border:1px solid #dce2eb;border-radius:12px;overflow:hidden;background:#fff}.card:last-child{grid-column:span 6;display:grid;grid-template-columns:1fr 1fr}.preview{display:block;position:relative;overflow:hidden;aspect-ratio:16/10;padding:32px;isolation:isolate;text-decoration:none}.preview:hover .mini{transform:translateY(-5px)}.mini{position:relative;z-index:1;width:100%;height:100%;display:grid;grid-template-columns:1.1fr 1fr;gap:20px;align-items:center;transition:transform .25s}.mini .art{min-width:0}.mini svg{width:100%;height:auto;display:block}.mini .mini-name{font-size:.7rem;margin-bottom:15px;font-weight:700}.mini h3{font-size:clamp(1.3rem,2.1vw,1.85rem);line-height:1.25;letter-spacing:-.04em}.mini em{font-weight:400}.mini .mini-line{height:5px;width:80%;background:currentColor;opacity:.2;margin-top:8px}.mini .mini-button{display:block;width:90px;height:19px;background:currentColor;margin-top:16px;border-radius:20px}.card-body{padding:25px 28px}.card-body h3{font-size:1.5rem;letter-spacing:-.03em;margin-bottom:8px}.card-body p{color:#55657a}.card-top{display:flex;justify-content:space-between;align-items:center;gap:10px}.badge{font-size:.78rem;border:1px solid #c6d0dc;padding:3px 10px;border-radius:20px;white-space:nowrap}.card .links{margin-top:18px}.small-link{font-size:.9rem;padding:10px 0}.guide{display:grid;grid-template-columns:1fr 1fr;gap:50px;background:#e9eff6;border-radius:12px;padding:40px;margin:50px 0}.guide h2{font:400 2rem/1.3 'Lora',Georgia,serif}.guide ol{margin:0;padding-left:22px}.guide li{padding:6px 0}.footer{padding:24px 0;border-top:1px solid #dce2eb;font-size:.88rem;color:#55657a;display:flex;justify-content:space-between;gap:24px}.minimal .preview{background:#eae4f5;color:#493969}.minimal .art{background:#d9cdef;border-radius:50% 50% 3px 3px}.creative .preview{background:#ffe15b;color:#202020}.creative .art{border:2px solid #202020;box-shadow:5px 5px 0 #202020;transform:rotate(4deg)}.coder .preview{background:#101820;color:#78f0bf}.photo .preview{background:#e2eff5;color:#234658}.nature .preview{background:#deebd5;color:#27634a}.nature .art{border-radius:50% 50% 4px 4px;overflow:hidden}.card:last-child .preview{aspect-ratio:auto;min-height:300px}.callout{font-size:.85rem;color:#55657a}.mini h3 br{display:none}.mini .mini-name br{display:none}@media(max-width:700px){.intro{grid-template-columns:1fr;gap:20px;padding-top:40px}.intro-side{padding:15px 20px}.grid{grid-template-columns:1fr}.card,.card:last-child{grid-column:auto;display:block}.guide{grid-template-columns:1fr;padding:25px;gap:10px}.section-head{display:block}.section-head p{margin-top:8px}.top .wrap{padding:14px 0;flex-wrap:wrap;gap:0}.top nav{gap:20px}.preview{padding:25px}.mini h3{font-size:1.5rem}.footer{display:block}.card:last-child .preview{min-height:0;aspect-ratio:16/10}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
`);
write('index.html',`<!DOCTYPE html>
<html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Bộ 5 portfolio HTML CSS tiếng Việt dành cho học sinh cấp 2: mã nguồn, Figma, responsive và bài tập thực hành."><title>5 Portfolio | Xưởng web học sinh</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="style.css"></head>
<body><header class="top"><div class="wrap"><a href="index.html" class="logo">xưởng web / portfolio</a><nav aria-label="Điều hướng"><a href="#bo-suu-tap">Bộ sưu tập</a><a href="#bat-dau">Cách bắt đầu</a><a href="${figma}" target="_blank" rel="noopener noreferrer">Figma</a></nav></div></header>
<main class="wrap"><section class="intro"><div><p class="eyebrow">Dành cho những nhà sáng tạo nhỏ</p><h1>Một portfolio.<br><em>Rất nhiều chất riêng.</em></h1><p class="lead">5 mẫu website để kể câu chuyện của chính em. Chọn một phong cách, mở mã nguồn và bắt đầu biến ý tưởng thành trang web đầu tiên.</p><div class="links"><a class="button" href="#bo-suu-tap">Khám phá 5 mẫu</a><a class="button light" href="downloads/5-portfolio-html-css.zip" download>Tải trọn bộ mã nguồn</a></div></div><aside class="intro-side"><p><strong>Thiết kế xong. Sẵn sàng thực hành.</strong></p><p>Mỗi mẫu có giao diện máy tính và điện thoại, thiết kế Figma cùng hướng dẫn chỉnh sửa bằng tiếng Việt.</p><span class="pill">HTML + CSS thuần</span><span class="pill">Chạy offline</span><span class="pill">Không cần cài đặt</span></aside></section>
<section id="bo-suu-tap" aria-labelledby="collection-title"><div class="section-head"><h2 id="collection-title">Chọn phong cách của em</h2><p>5 cá tính · 5 cách kể chuyện</p></div><div class="grid">${data.map(d=>`<article class="card ${d.theme}"><a href="${d.slug}/index.html" class="preview" aria-label="Xem portfolio ${d.name}"><div class="mini"><div><p class="mini-name">${d.name.toUpperCase()}</p><h3>${d.title}</h3><div class="mini-line"></div><div class="mini-line"></div><span class="mini-button"></span></div><div class="art">${art({minimal:'portrait',creative:'shapes',coder:'code',photo:'sea',nature:'garden'}[d.theme],d.color,d.accent)}</div></div></a><div class="card-body"><div class="card-top"><h3>${d.name}</h3><span class="badge">${d.level}</span></div><p>${d.concept}. ${d.intro}</p><div class="links"><a class="button" href="${d.slug}/index.html">Xem mẫu</a><a class="small-link" href="downloads/${d.slug}.zip" download>Tải mã nguồn</a><a class="small-link" href="${figma}" target="_blank" rel="noopener noreferrer">Mở Figma</a></div></div></article>`).join('')}</div></section>
<section class="guide" id="bat-dau" aria-labelledby="start-title"><div><p class="eyebrow">Bắt đầu trong vài phút</p><h2>Từ một mẫu có sẵn<br>đến một góc của riêng em.</h2><p>Không cần tài khoản, thư viện hay công cụ build. Chỉ cần trình duyệt và một trình soạn thảo mã.</p><a href="HUONG-DAN.html">Đọc hướng dẫn & bài tập</a></div><ol><li><strong>Chọn và tải mẫu.</strong> Giải nén thư mục vừa tải về.</li><li><strong>Mở index.html.</strong> Xem kết quả ngay trên trình duyệt.</li><li><strong>Sửa HTML và CSS.</strong> Thay tên, dự án, hình ảnh và màu sắc.</li><li><strong>Thu nhỏ cửa sổ.</strong> Kiểm tra trang trên màn hình điện thoại.</li><li><strong>Giới thiệu sản phẩm.</strong> Kể với cả lớp một điều em đã tự thay đổi.</li></ol></section><p class="callout">Các nhân vật và dự án là nội dung minh họa. Tất cả tranh SVG có sẵn trong mã nguồn; em có thể thay bằng hình do mình tạo.</p></main>
<footer class="wrap footer"><p>Xưởng web học sinh · Học bằng cách tự tay làm.</p><a href="${figma}" target="_blank" rel="noopener noreferrer">Bộ thiết kế Figma</a></footer></body></html>`);
write('HUONG-DAN.html',`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hướng dẫn thực hành portfolio</title><link rel="stylesheet" href="style.css"></head><body><main class="wrap" style="max-width:850px;padding-block:48px"><a href="index.html">Về bộ sưu tập</a><p class="eyebrow" style="margin-top:32px">Tài liệu dành cho giáo viên & học sinh</p><h1 style="font-size:3rem">Tự tay làm<br>portfolio đầu tiên.</h1><p>Chọn một trong năm mẫu, tải ZIP và giải nén. Mở <strong>index.html</strong> bằng Chrome, Edge hoặc Firefox. Mở <strong>index.html</strong> và <strong>style.css</strong> trong trình soạn thảo để sửa mã, lưu rồi tải lại trình duyệt.</p><h2>Các tệp cần biết</h2><ul><li><strong>index.html:</strong> nội dung, menu, giới thiệu, dự án, hành trình và liên hệ.</li><li><strong>style.css:</strong> bảng màu ở :root, bố cục và quy tắc @media cho điện thoại.</li><li><strong>assets:</strong> tranh SVG gốc, favicon và phông chữ offline.</li><li><strong>README.md:</strong> hướng dẫn riêng và bài tập của từng mẫu.</li></ul><h2>Gợi ý 4 buổi học</h2><ol><li><strong>Buổi 1 — Nội dung (45–60 phút):</strong> tìm các thẻ h1, h2, p, a; thay tên và câu chuyện; sửa ba dự án.</li><li><strong>Buổi 2 — Phong cách (45–60 phút):</strong> nhận biết class; đổi màu CSS; chỉnh font-size, padding và gap.</li><li><strong>Buổi 3 — Bố cục (45–60 phút):</strong> thử Grid/Flexbox; thêm dự án thứ tư; kiểm tra @media ở 600px.</li><li><strong>Buổi 4 — Hoàn thiện (45–60 phút):</strong> kiểm tra liên kết, thao tác bàn phím, đọc lại nội dung và thuyết trình.</li></ol><h2>Làm việc với Figma</h2><p><a href="${figma}" target="_blank" rel="noopener noreferrer">Mở bộ thiết kế Figma</a>. Mỗi mẫu có khung Desktop 1280px và Mobile 390px. Có thể sao chép file về Drafts để thực hành. Nội dung và hình minh họa được tạo thành các lớp chỉnh sửa; các thẻ và nút được tổ chức thành component. Tìm các phần Navigation, Hero, Projects, About, Journey và Contact để đối chiếu với HTML.</p><h2>Thay hình minh họa</h2><p>Trong HTML, tìm khối SVG trong .hero-art hoặc .project-art. Thay bằng thẻ img trỏ đến tệp trong assets, thêm alt mô tả nội dung. Các SVG rời cũng được lưu trong assets để tham khảo. Mẫu Khánh Linh dùng tranh phong cảnh SVG thay cho ảnh; học sinh có thể thay bằng ảnh tự chụp.</p><h2>Liên hệ hoạt động thế nào?</h2><p>Liên kết mailto mở ứng dụng email trên thiết bị. Website không có máy chủ nhận thư. Các địa chỉ example.com là địa chỉ mẫu và cần được thay trước khi sử dụng.</p><h2>Tiêu chí tự kiểm tra</h2><ul><li>Có một tiêu đề chính, nội dung của riêng em và ít nhất ba dự án.</li><li>Menu đi đến đúng mục; mỗi dự án mở được phần ý tưởng thực hiện.</li><li>Ở chiều rộng 390px, nội dung đọc được và không phải cuộn ngang.</li><li>Dùng phím Tab đi được qua các liên kết và mục mở rộng.</li><li>Hình có mô tả; chữ đủ tương phản; không có liên kết hỏng.</li></ul><p>Nhân vật, dự án và hành trình trong mẫu là hư cấu cho mục đích giảng dạy. HTML/CSS và tranh SVG gốc được phép sao chép, sửa và sử dụng theo giấy phép MIT; phông chữ có giấy phép riêng trong assets/fonts.</p><a class="button" href="downloads/5-portfolio-html-css.zip" download>Tải trọn bộ</a></main></body></html>`);
write('design-data.json',JSON.stringify(data,null,2));
write('FIGMA.txt',`Bộ thiết kế Figma: ${figma}\n5 mẫu, mỗi mẫu có bản Desktop và Mobile.\n`);
console.log('Đã tạo 5 portfolio và trang bộ sưu tập.');
