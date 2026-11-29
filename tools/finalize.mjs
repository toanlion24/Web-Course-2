import fs from 'node:fs';
import path from 'node:path';
const base=path.resolve(import.meta.dirname,'..'),root=path.join(base,'dist');
const data=JSON.parse(fs.readFileSync(path.join(root,'design-data.json')));
const nodes=[['4:108','4:259'],['5:286','5:423'],['5:730','5:879'],['7:663','7:804'],['7:1111','7:1256']];
const url='https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ';
let gallery=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const [i,d]of data.entries()){
  const desktop=`${url}?node-id=${nodes[i][0].replace(':','-')}`;
  const mobile=`${url}?node-id=${nodes[i][1].replace(':','-')}`;
  const folder=path.join(root,d.slug);
  let readme=fs.readFileSync(path.join(folder,'README.md'),'utf8');
  if(!readme.includes('## Mở nhanh từng khung'))readme+=`\n## Mở nhanh từng khung\n- Desktop: ${desktop}\n- Mobile: ${mobile}\n`;
  fs.writeFileSync(path.join(folder,'README.md'),readme);
  fs.writeFileSync(path.join(folder,'FIGMA.url'),`[InternetShortcut]\nURL=${desktop}\n`);
  fs.copyFileSync(path.join(base,'LICENSE'),path.join(folder,'LICENSE'));
  // Mỗi nút Figma của thẻ mở thẳng đúng mẫu.
  const needle=`href="${url}" target="_blank" rel="noopener noreferrer">Mở Figma</a>`;
  gallery=gallery.replace(needle,`href="${desktop}" target="_blank" rel="noopener noreferrer">Mở Figma</a>`);
  d.figma={desktop,mobile};
}
fs.writeFileSync(path.join(root,'index.html'),gallery);
fs.writeFileSync(path.join(root,'figma-links.json'),JSON.stringify(data.map(d=>({name:d.name,...d.figma})),null,2));
fs.copyFileSync(path.join(base,'LICENSE'),path.join(root,'LICENSE'));
fs.writeFileSync(path.join(root,'README.md'),`# 5 portfolio HTML/CSS cho học sinh cấp 2\n\nMở index.html để xem bộ sưu tập, hoặc mở index.html trong một thư mục mẫu. Không cần cài đặt hay Internet.\n\n${data.map(d=>`- ${d.slug}: ${d.concept}`).join('\n')}\n\nĐọc HUONG-DAN.html để xem gợi ý 4 buổi học. Mỗi thư mục mẫu có README.md với cách chỉnh sửa, bài tập và liên kết Figma riêng.\n\nBộ Figma: ${url}\n10 khung tham khảo có thể chỉnh sửa: mỗi mẫu có Desktop 1280 và Mobile 390. HTML có thêm mô tả dự án mở rộng. Tỷ lệ crop của tranh trong mẫu Khánh Linh ở Figma có thể cần điều chỉnh thủ công; đã chạm hạn mức công cụ Figma Starter ở bước tinh chỉnh cuối.\n\nNhân vật, dự án và email đều là nội dung minh họa. Mailto mở ứng dụng thư trên thiết bị; trang không có backend. Mẫu Khánh Linh dùng tranh SVG, có thể đổi sang ảnh do học sinh chụp.\n\nHTML/CSS và SVG gốc: MIT. Font: SIL OFL, xem assets/fonts.\n`);
console.log('Đã gắn liên kết từng khung Figma và giấy phép vào các mẫu.');
