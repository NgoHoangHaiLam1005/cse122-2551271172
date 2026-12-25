# Bài 25 – Trang du lịch với Navbar & Grid (Bootstrap 6)

Trang web giới thiệu các điểm đến du lịch Việt Nam của **CSE.TLU Travel** (*Vịnh Hạ Long*, *Thác Bản Giốc*, *Đỉnh Fansipan*), sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** với thanh điều hướng co giãn dạng Drawer (`lg:navbar-expand`), khối Hero Banner, lưới 12 cột (`row g-7` + `md:col-4`), thẻ Card đồng chiều cao và CSS tùy chỉnh responsive theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex25/
├── index.html                  # Trang chính sử dụng Bootstrap 6 Navbar, Hero, Grid 12 cột & Footer
├── README.md                   # Tài liệu mô tả bài tập và kết quả
├── css/
│   └── style.css               # CSS tùy chỉnh (.card-img-top, sticky footer & @media responsive)
└── images/
    ├── 1-vinh-ha-long.jpg      # Ảnh Vịnh Hạ Long
    ├── 3-thac-ban-gioc.jpg     # Ảnh Thác Bản Giốc
    ├── 4-fansipan.jpg          # Ảnh Đỉnh Fansipan
    ├── ex25-desktop.png        # Ảnh chụp kết quả trên desktop (1280px)
    └── ex25-mobile.png         # Ảnh chụp kết quả trên di động (375px)
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Thanh điều hướng (`.navbar` & Drawer):**
   - Dùng `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">` tự động bung ngang khi màn hình `≥ 1024px`.
   - Dưới `1024px`, menu thu gọn vào nút `button.btn-icon.navbar-toggler` (`data-bs-toggle="drawer"`, `data-bs-target="#menu"`) và mở `<dialog class="drawer drawer-end" id="menu">` trượt từ cạnh phải.
   - Nạp Bootstrap 6 JS dưới dạng module (`<script type="module" ...>`) để Drawer hoạt động.
2. **Khối tiêu đề mở đầu (Hero Banner):**
   - Đặt trong `.container.py-7`, dùng `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với tiêu đề `h1.fs-3xl.fw-bold` ("Khám phá Việt Nam") và mô tả `p.fg-3.mb-0`.
3. **Lưới 12 cột & Card đồng chiều cao (`.row.g-7` + `.md:col-4`):**
   - Chia 3 cột đều nhau từ `md` (`≥ 768px`), tự động xếp chồng 1 cột trên màn hình nhỏ.
   - Mỗi thẻ `.card.h-100.shadow-sm` giữ chiều cao bằng nhau; ảnh `.card-img-top` cố định `height: 180px; object-fit: cover;` trên desktop và co giãn theo tỷ lệ `16 / 10` trên màn hình nhỏ.
4. **Chân trang (`<footer>`):**
   - Nền đen `.bg-black.fg-white.text-center.py-5.mt-7`, hiển thị `© 2026 CSE.TLU - Bootstrap 6`.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex25/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, cách chạy, công nghệ sử dụng, thông tin tác giả và ảnh chụp màn hình kết quả) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`chore(ex25):`, `feat(ex25):`, `style(ex25):`, `fix(ex25):`, `docs(ex25):`, `docs:`) cho tài nguyên ảnh, HTML, CSS, kiểm thử và tài liệu.
3. **Thiết kế Responsive cho ảnh trên di động:** bổ sung `@media (max-width: 600px)` trong `css/style.css` chuyển `.card-img-top` sang `width: 100%; height: auto; aspect-ratio: 16 / 10;` để ảnh không bị cứng kích thước hay tràn bố cục trên màn hình điện thoại (`~360px`).
4. **Đảm bảo tương phản Light Mode:** đặt `data-bs-theme="light"` trên `<html>` để giao diện không bị tự chuyển sang dark mode gây mờ chữ trên nền `.bg-white`.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex25/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Thu nhỏ cửa sổ trình duyệt xuống `< 1024px` để kiểm tra nút hamburger mở Drawer menu, và `≤ 600px` để kiểm tra bố cục 1 cột trên di động.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<header>`, `<nav>`, `<dialog>`, `<main>`, `<section>`, `<article>`, `<footer>`), `meta viewport`, `lang="vi"`.
- **Bootstrap 6 (`6.0.0-alpha.2`):** Navbar & Drawer (`lg:navbar-expand`), hệ thống khoảng cách 13 bậc (`py-7`, `p-7`, `g-7`), lưới tiền tố breakpoint (`md:col-4`), Card (`h-100`) và JS module.
- **CSS3:** Flexbox sticky footer, `object-fit: cover`, `aspect-ratio`, `@media (max-width: 600px)` responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (1280px)

![Kết quả Bài 25 trên desktop](images/ex25-desktop.png)

### Giao diện di động (375px)

![Kết quả Bài 25 trên di động](images/ex25-mobile.png)
