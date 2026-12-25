# Bài 29 – Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

Trang **"Bảng kết quả học tập"** trình bày danh sách kết quả học tập của sinh viên theo chuẩn giao diện quản trị sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** với các thành phần **Tables**, **Badges** và **Pagination**, theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex29/
├── index.html                  # Trang chính: Bảng kết quả học tập & Phân trang (Bootstrap 6)
├── README.md                   # Tài liệu mô tả bài tập, kỹ thuật và kết quả
├── css/
│   └── style.css               # CSS tùy chỉnh (.container max-width: 960px, chống vỡ dòng & responsive <= 600px)
└── images/
    ├── ex29-desktop.png        # Ảnh chụp kết quả trên desktop (1280px)
    └── ex29-mobile.png         # Ảnh chụp kết quả trên di động (375px)
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Nền trang & Khung thẻ (`.container > .card.shadow-sm > .card-body.p-7`):**
   - Thẻ `<html>` dùng `data-bs-theme="light"`; `<body>` dùng `.bg-1.py-7`.
   - Khối `<main class="container">` được giới hạn `max-width: 960px` trong `css/style.css`.
2. **Thanh tiêu đề & Huy hiệu học kỳ (`.d-flex.justify-content-between.align-items-center.mb-5`):**
   - Bên trái là tiêu đề `h4.fw-bold.mb-0` *"Bảng kết quả học tập"*.
   - Bên phải là huy hiệu `span.badge.badge-lg.theme-primary.rounded-pill` hiển thị *"Học kỳ 2 - 2026"*.
3. **Bảng dữ liệu đáp ứng (`.table-responsive > table.table.table-striped.table-hover.align-middle`):**
   - Phần đầu bảng `<thead data-bs-theme="dark">` (thay cho `.table-dark` đã bỏ ở Bootstrap 6) gồm 6 cột (`th[scope="col"]`): `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`.
   - Phần thân `tbody` hiển thị 5 sinh viên (`2251172001` – `2251172005`) với huy hiệu trạng thái `.badge.theme-success.rounded-pill` (*"Đạt"*) và `.badge.theme-warning.rounded-pill` (*"Thi lại"*).
4. **Thanh phân trang (`nav[aria-label] > ul.pagination.justify-content-center.mb-0`):**
   - Gồm nút *Trước* (`.page-item.disabled`), các trang `1` (`.page-item.active` với `aria-current="page"`), `2`, `3` và nút *Sau*.
   - Tích hợp `<script type="module">` để chuyển đổi trạng thái `.active`, `aria-current="page"` và `.disabled` của nút *Trước* / *Sau* khi người dùng bấm chọn trang.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex29/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, đặc tả giao diện, hướng dẫn chạy, công nghệ sử dụng, thông tin tác giả và ảnh chụp màn hình kết quả) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`feat(ex29):`, `style(ex29):`, `docs(ex29):`, `docs:`) cho HTML, CSS, ảnh chụp kết quả và tài liệu.
3. **Thiết kế Responsive trên di động (`≤ 600px`):** bổ sung `@media (max-width: 600px)` trong `css/style.css` để thu gọn padding của `body`, `.card-body`, kích thước chữ bảng và nút phân trang; cho phép `.header-bar` tự xuống dòng gọn gàng (`flex-wrap: wrap; gap: 0.5rem`), kết hợp `white-space: nowrap` để `.table-responsive` cuộn ngang mượt trên màn hình điện thoại (`375px`) mà không vỡ khung thẻ.
4. **Đảm bảo tương phản Light Mode:** đặt `data-bs-theme="light"` trên `<html>` để giao diện hiển thị nhất quán trên mọi thiết bị.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex29/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Bấm vào các nút trang `1`, `2`, `3`, `Trước`, `Sau` để kiểm tra tương tác chuyển trang.
4. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra thanh cuộn ngang của `.table-responsive` và bố cục responsive trên di động.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<h4>`, `<table>`, `<thead>`, `<tbody>`, `<nav>`, `<ul>`, `<li>`), `meta viewport`, `lang="vi"`, thuộc tính `aria-*` hỗ trợ truy cập.
- **Bootstrap 6 (`6.0.0-alpha.2`):** Card, Table (`.table-responsive`, `.table-striped`, `.table-hover`, `.align-middle`, `data-bs-theme="dark"`), Badges (`.badge-lg`, `.theme-primary`, `.theme-success`, `.theme-warning`), Pagination (`.pagination`, `.page-item`, `.page-link`), thang khoảng cách 13 bậc (`p-7`, `py-7`, `mb-5`, `mt-4`) và JS module.
- **CSS3:** `.container` (`max-width: 960px`), `white-space: nowrap` cho ô bảng và `@media (max-width: 600px)` responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (1280px)

![Kết quả Bài 29 trên desktop](images/ex29-desktop.png)

### Giao diện di động (375px)

![Kết quả Bài 29 trên di động](images/ex29-mobile.png)
