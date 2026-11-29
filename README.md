# 5 portfolio HTML & CSS cho học sinh cấp 2

Mở [dist/index.html](dist/index.html) để xem bộ sưu tập. Mỗi mẫu chạy độc lập bằng cách mở index.html trong thư mục của mẫu, không cần Node hay Internet.

| Mẫu | Phong cách | Nội dung luyện tập |
| --- | --- | --- |
| An Nhiên | Tối giản, tím lavender | HTML ngữ nghĩa, bố cục hai cột, khoảng cách |
| Minh Anh | Vàng, hồng, hình khối nổi bật | Viền, shadow, Grid theo hàng, phối màu |
| Gia Huy | Nền tối, xanh mint | CSS variables, thẻ dự án, typography |
| Khánh Linh | Tạp chí, xanh trời và cam | Gallery, kích thước hình, bố cục bất đối xứng |
| Bảo Nam | Xanh thiên nhiên | Border radius, phối màu, các nhóm nội dung |

## Thiết kế Figma

https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ

Mỗi mẫu có Desktop 1280px và Mobile 390px, lớp chữ và vector chỉnh sửa được, component cho dự án/kỹ năng/điều hướng và biến màu theo mẫu. Thiết kế là mốc tham khảo đi kèm; HTML có thêm phần mô tả mở rộng của từng dự án. Một số khoảng cách tự co theo trình duyệt.

## Bắt đầu dạy

1. Chọn một mẫu và đọc README.md bên trong thư mục đó.
2. Học sinh thay tên, giới thiệu và ba dự án trong index.html.
3. Đổi --color, --bg, --accent ở đầu style.css.
4. Thử thêm dự án thứ tư; thu cửa sổ dưới 600px để quan sát responsive.
5. Kiểm tra menu, phím Tab, phần mở rộng dự án và liên kết email.

Tài liệu giảng dạy 4 buổi và tiêu chí tự kiểm tra nằm ở dist/HUONG-DAN.html.

## Lưu ý về nội dung

Các nhân vật và dự án đều là ví dụ minh họa. Mẫu Khánh Linh dùng tranh phong cảnh SVG thay cho ảnh để chạy offline; có thể đổi thành ảnh do học sinh chụp. Địa chỉ example.com là địa chỉ mẫu. Nút email sử dụng mailto để mở ứng dụng thư; không có backend nhận thư.

## Dành cho người quản lý bộ mẫu

- npm start: xem tại http://127.0.0.1:4173.
- npm run check: kiểm tra tài nguyên, mốc điều hướng và cấu trúc HTML.
- tools/build-content.mjs: dữ liệu và bộ sinh nội dung (không cần dùng khi học sinh sửa HTML/CSS).
- tools/download-fonts.mjs: tải font mở từ Google Fonts cùng giấy phép OFL.
- tools/figma-template.js và tools/figma-*.js: script dựng lớp Figma bằng Figma MCP; không phải plugin Figma thông thường.

Không có JavaScript phía trình duyệt, framework, thư viện CDN hay bước build bắt buộc.

## Giấy phép

Mã HTML/CSS, tài liệu và SVG gốc: MIT (LICENSE). Font DM Sans, Lora và Space Mono: SIL Open Font License, có bản giấy phép riêng trong từng assets/fonts. Thiết kế Figma có tái sử dụng Button của Simple Design System, tên nguồn được ghi trong file thiết kế; HTML/CSS được viết riêng cho bộ mẫu này.
