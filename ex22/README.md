# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Trang web minh họa kỹ thuật **Dark / Light Theme** hiện đại bằng hệ thống biến màu CSS (`Custom Properties`), nút gạt hình viên thuốc (`Toggle Switch`) bằng JavaScript và hiệu ứng chuyển màu mượt `transition` theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex22/
├── index.html            # Trang chính của bài (chuẩn hóa từ bai22.html)
├── README.md             # Tài liệu mô tả bài tập
├── css/
│   └── style.css         # Hệ thống biến màu :root / body.toi, nút gạt & responsive
└── js/
    └── script.js         # Logic bật/tắt class .toi, cập nhật trạng thái & lưu localStorage
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Hệ thống biến màu CSS (Custom Properties):**
   - **Chế độ Sáng (`:root`):**
     - `--nen: #ffffff`
     - `--chu: #0f172a`
     - `--the: #f1f5f9`
     - `--vien: #e2e8f0`
     - `--nhan: #2563eb`
   - **Chế độ Tối (`body.toi`):**
     - `--nen: #0f172a`
     - `--chu: #e2e8f0`
     - `--the: #1e293b`
     - `--vien: #334155`
     - `--nhan: #60a5fa`
2. **Thanh đầu trang (`.thanh-dau`):**
   - Bên trái là tiêu đề **“Chế độ Tối / Sáng”**.
   - Bên phải là nút gạt hình viên thuốc (`.cong-gat`, kích thước `64px × 32px`) có chấm tròn trắng trượt mượt (`transform: translateX(32px)`), hỗ trợ khả năng truy cập (`role="switch"`, `aria-checked`).
3. **Các thẻ nội dung (`.the`) & trạng thái:**
   - Gồm 3 thẻ giới thiệu: *Biến CSS (CSS Variables)*, *Chuyển đổi bằng JavaScript*, và *Chuyển màu mượt*.
   - Dòng trạng thái cuối trang tự động cập nhật theo chế độ hiện tại: `Đây là giao diện ở chế độ TỐI (đang bật).` / `Đây là giao diện ở chế độ SÁNG (đang bật).`
4. **JavaScript (`js/script.js`):**
   - Thêm/bỏ class `.toi` trên `<body>` khi người dùng bấm nút gạt.
   - Đồng bộ `aria-checked`, nội dung dòng trạng thái và lưu lựa chọn vào `localStorage`.
5. **Hiệu ứng chuyển màu mượt & Responsive:**
   - Sử dụng `transition` cho màu nền, màu chữ, đường viền và vị trí chấm tròn (tôn trọng `prefers-reduced-motion`).
   - Có `@media (max-width: 600px)` tối ưu khoảng cách, cỡ chữ và bố cục cho màn hình điện thoại (~360px), không bị tràn ngang.
6. **Tài nguyên hình ảnh:** Không sử dụng ảnh ngoài theo đúng yêu cầu đề bài.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex22/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, cách chạy, công nghệ sử dụng, thông tin tác giả và mô tả giao diện) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`feat(ex22):`, `style(ex22):`, `docs(ex22):`, `docs:`) cho HTML, CSS, JS và tài liệu.
3. **Thiết kế Responsive hoàn chỉnh:** thêm `@media (max-width: 600px)` đảm bảo hiển thị gọn gàng trên màn hình di động (`~360px`), không gây tràn hoặc bó cục chật.
4. **Chuẩn hóa cấu trúc nộp bài:** dùng đúng tên `index.html`, tách `css/style.css` và `js/script.js` với đường dẫn tương đối.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex22/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Nhấn vào nút gạt ở góc phải thanh đầu trang để chuyển đổi qua lại giữa **chế độ Tối** và **chế độ Sáng**.
4. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive trên di động.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<article>`, `<footer>`), thuộc tính truy cập (`role="switch"`, `aria-checked`, `aria-live`).
- **CSS3:** Custom Properties (`:root`, `body.toi`), Flexbox, `transition`, `prefers-reduced-motion`, `@media (max-width: 600px)`.
- **JavaScript (ES6):** thao tác DOM, `classList.toggle`, xử lý sự kiện `click`, lưu trạng thái với `localStorage`.
