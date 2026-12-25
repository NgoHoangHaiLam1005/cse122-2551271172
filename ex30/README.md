# Bài 30 – Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

Trang **"Bảng điều khiển quản trị — CSE.TLU Admin"** là bài tập tổng hợp khép lại 30 bài thực hành giao diện Web học phần **CSE122 – Lập trình web**, sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** với bố cục Admin Dashboard toàn màn hình gồm **Sidebar**, **Stat Cards**, **Progress Bars** và **List Group**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex30/
├── index.html                  # Trang chính: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)
├── README.md                   # Tài liệu mô tả bài tập, kỹ thuật và kết quả
├── css/
│   └── style.css               # CSS tùy chỉnh (.sidebar 230px, --bs-progress-height: 6px, responsive <= 600px)
└── images/
    ├── ex30-desktop.png        # Ảnh chụp kết quả trên desktop (1280px)
    └── ex30-mobile.png         # Ảnh chụp kết quả trên di động (375px)
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Khung toàn màn hình (`.container-fluid.px-0 > .row.g-0.min-vh-100`):**
   - Thẻ `<html>` dùng `data-bs-theme="light"`; `<body>` dùng `.bg-1`.
   - Hàng `.row.g-0.min-vh-100` kéo dài tối thiểu `100vh` và loại bỏ khe hở giữa sidebar và vùng nội dung chính.
2. **Thanh bên trái (`aside.sidebar.bg-inverse.fg-white.p-5`):**
   - Độ rộng cố định `230px` được khai báo trong `css/style.css` (thắng các lớp tiện ích nhờ cơ chế `@layer` của Bootstrap 6 mà không cần `!important`).
   - Tiêu đề quản trị `h5.fw-bold.border-bottom.pb-3` hiển thị *CSE.TLU Admin*.
   - Menu dọc `ul.nav.flex-column.gap-1.mt-5` với các mục `a.nav-link.w-100.justify-content-start`: mục *Tổng quan* được đánh dấu `.active.bg-primary.fg-white.rounded` và `aria-current="page"`; các mục *Sinh viên*, *Bài tập*, *Báo cáo* dùng `.fg-white.fg-opacity-50`.
3. **Khu vực nội dung chính (`main.col.p-7`):**
   - **Thanh tiêu đề đầu trang (`.d-flex.justify-content-between.align-items-center.mb-7`):** tiêu đề `h3.fw-bold.mb-0` *"Bảng điều khiển học phần Web"* bên trái và nút `button.btn-solid.theme-primary.btn-sm` *"+ Thêm bài tập"* bên phải.
   - **Hàng 4 thẻ chỉ số thống kê (`.row.g-5.mb-7` với 4 cột `.md:col-3`):** mỗi thẻ `.card.shadow-sm.border-0.h-100 > .card-body` gồm nhãn `.fg-3.text-sm`, số liệu lớn `h3.fw-bold.fg-*.mb-0` và thanh tiến độ `.progress` cao `6px` (`--bs-progress-height: 6px`) với `.progress-bar.theme-*`:
     - *Sinh viên*: `128` (`.fg-primary`, `80%`).
     - *Đã nộp*: `96` (`.fg-success`, `75%`).
     - *Chưa nộp*: `32` (`.fg-warning`, `25%`).
     - *Điểm TB*: `7.8` (`.fg-danger`, `78%`).
   - **Khối Tiến độ theo chương (`.card.shadow-sm.border-0`):** phần đầu `.card-header.bg-white.fw-bold` *"Tiến độ theo chương"* và danh sách `ul.list-group.list-group-flush` gồm 4 dòng với huy hiệu `.badge.theme-*.rounded-pill` (*Hoàn thành 100%*, *Đang học 85%*, *Đang học 70%*, *Mới mở 50%*).

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex30/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, đặc tả giao diện, hướng dẫn chạy, công nghệ sử dụng, thông tin tác giả và ảnh chụp màn hình kết quả) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`feat(ex30):`, `style(ex30):`, `docs(ex30):`, `docs:`) cho HTML, CSS, ảnh chụp kết quả và tài liệu.
3. **Thiết kế Responsive trên di động (`≤ 600px`):** bổ sung `@media (max-width: 600px)` trong `css/style.css` để chuyển bố cục sang dạng cột dọc, thu gọn thanh điều hướng sidebar thành lưới 2 cột cân đối, cho phép `.header-bar` và `.list-group-item` tự xuống dòng (`flex-wrap: wrap`), giúp giao diện hiển thị gọn gàng trên màn hình `375px` mà không bị tràn ngang.
4. **Đảm bảo tương phản Light Mode:** đặt `data-bs-theme="light"` trên `<html>` để giao diện hiển thị nhất quán trên mọi thiết bị.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex30/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra bố cục responsive của sidebar, thẻ thống kê và danh sách chương trên màn hình nhỏ.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<aside>`, `<main>`, `<h5>`, `<h3>`, `<ul>`, `<li>`, `<button>`), `meta viewport`, `lang="vi"`, thuộc tính `aria-*` (`aria-current`, `aria-label`, `aria-valuenow`).
- **Bootstrap 6 (`6.0.0-alpha.2`):** bố cục lưới (`container-fluid`, `row`, `md:col-3`, `col`), `bg-inverse`, `fg-white`, `btn-solid`, `theme-*`, `card`, `progress` / `progress-bar`, `list-group-flush`, `badge`, thang khoảng cách 13 bậc (`p-5`, `p-7`, `mb-7`, `g-5`) và JS module ES.
- **CSS3:** `.sidebar` (`width: 230px`), `--bs-progress-height: 6px` và `@media (max-width: 600px)` responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (1280px)

![Kết quả Bài 30 trên desktop](images/ex30-desktop.png)

### Giao diện di động (375px)

![Kết quả Bài 30 trên di động](images/ex30-mobile.png)
