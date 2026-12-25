# Bài 28 – Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Trang **"Khám phá điểm đến"** giới thiệu hành trình du lịch Việt Nam kết hợp 2 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: **Carousel** (dựng trên CSS `scroll-snap` với `.carousel-overlay` và hộp chú thích tự dựng) và **Nav Pills / Tab Content** (`data-bs-toggle="tab"`), theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex28/
├── index.html                  # Trang chính: Carousel & Nav Pills / Tab Content (Bootstrap 6)
├── README.md                   # Tài liệu mô tả bài tập, kỹ thuật và kết quả
├── css/
│   └── style.css               # CSS tùy chỉnh (.container max-width: 900px, ảnh Carousel & responsive <= 600px)
└── images/
    ├── 1-vinh-ha-long.jpg      # Ảnh Vịnh Hạ Long
    ├── 2-son-doong.jpg         # Ảnh Hang Sơn Đoòng
    ├── 3-thac-ban-gioc.jpg     # Ảnh Thác Bản Giốc
    ├── ex28-desktop.png        # Ảnh chụp kết quả trên desktop (1280px)
    └── ex28-mobile.png         # Ảnh chụp kết quả trên di động (375px)
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Nền trang, Khung chứa & Tiêu đề:**
   - Thẻ `<html>` dùng `data-bs-theme="light"`; `<body>` dùng `.bg-1.py-7`.
   - Khối `<main class="container">` được giới hạn `max-width: 900px` trong `css/style.css`.
   - Tiêu đề `h1.text-center.fg-primary.fw-bold.mb-7` hiển thị *"Khám phá điểm đến"*.
2. **Bộ trình chiếu ảnh (`div#trinh.carousel.carousel-overlay.slide`):**
   - Bo góc, cắt tràn và đổ bóng với `.rounded.overflow-hidden.shadow`; dùng `data-bs-autoplay="true"` (chuẩn Bootstrap 6 thay cho `data-bs-ride`).
   - Khối `.carousel-inner` gồm 3 `.carousel-item.position-relative` (ảnh `img.d-block.w-100` cao `360px`, `object-fit: cover` trong `css/style.css`), slide đầu có `.active`.
   - Do Bootstrap 6 đã bỏ `.carousel-caption`, hộp chú thích được dựng bằng tiện ích `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` gồm `<h5>` và `<p class="mb-0">` cho 3 địa danh (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*).
   - Hàng điều khiển phủ trên ảnh `.carousel-overlay-controls` đặt sau `.carousel-inner` gồm nút lùi (`button.btn-icon.btn-subtle.theme-secondary` với `span.carousel-icon-prev`), thanh chỉ mục `.carousel-indicators` (3 nút `data-bs-slide-to="0"`, `"1"`, `"2"`) và nút tiến (`span.carousel-icon-next`).
3. **Thanh chuyển đổi 3 Tab (`ul.nav.nav-pills` + `.tab-content`):**
   - Bọc `ul.nav.nav-pills` trong `div.d-flex.justify-content-center.mt-9` để căn giữa dưới Carousel (v6 `.nav-pills` mặc định là `inline-flex`).
   - Gồm 3 nút `button.nav-link` dùng `data-bs-toggle="tab"` và `data-bs-target` trỏ tới `#t1` (*Giới thiệu*), `#t2` (*Lịch trình*), `#t3` (*Chi phí*).
   - Khung nội dung `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `div.tab-pane` (`#t1` có `.show.active`; ở Bootstrap 6 `.tab-pane` tự mờ dần khi hiện, không cần `.fade`).

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex28/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, đặc tả giao diện, hướng dẫn chạy, công nghệ sử dụng, thông tin tác giả và ảnh chụp màn hình kết quả) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`chore(ex28):`, `feat(ex28):`, `style(ex28):`, `docs(ex28):`, `docs:`) cho hình ảnh, HTML, CSS, ảnh chụp kết quả và tài liệu.
3. **Thiết kế Responsive trên di động (`≤ 600px`):** bổ sung `@media (max-width: 600px)` trong `css/style.css` để ảnh Carousel co giãn theo tỉ lệ `16 / 10` (`height: auto; aspect-ratio: 16 / 10;`), hộp chú thích thu gọn kích thước hợp lý không tràn hay đè lên thanh chỉ mục, và `.nav-pills` / `.tab-content` hiển thị gọn gàng trên màn hình điện thoại (`375px`).
4. **Đảm bảo tương phản Light Mode:** đặt `data-bs-theme="light"` trên `<html>` để giao diện hiển thị nhất quán trên mọi thiết bị.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex28/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Nhấn nút `<`, `>` hoặc các chấm chỉ mục trên Carousel để chuyển slide; nhấn các tab **Giới thiệu**, **Lịch trình**, **Chi phí** để chuyển nội dung tương ứng.
4. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive trên di động.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<h1>`, `<h5>`, `<ul>`, `<li>`, `<button>`), `meta viewport`, `lang="vi"`, thuộc tính `aria-*` hỗ trợ truy cập.
- **Bootstrap 6 (`6.0.0-alpha.2`):** Carousel (`scroll-snap`, `.carousel-overlay`, `.carousel-overlay-controls`, `data-bs-autoplay="true"`), Nav Pills & Tabs (`data-bs-toggle="tab"`), hệ thống khoảng cách 13 bậc (`py-7`, `p-7`, `mt-5`, `mt-9`, `mb-12`), và JS module.
- **CSS3:** `.container` (`max-width: 900px`), `.carousel-item img` (`height: 360px; object-fit: cover;`), `@media (max-width: 600px)` responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (1280px)

![Kết quả Bài 28 trên desktop](images/ex28-desktop.png)

### Giao diện di động (375px)

![Kết quả Bài 28 trên di động](images/ex28-mobile.png)
