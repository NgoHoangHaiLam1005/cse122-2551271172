# Bài 26 – Form đăng ký CLB Lập trình Web với Bootstrap 6

Biểu mẫu **"Đăng ký Câu lạc bộ Lập trình Web"** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, sử dụng thẻ `.card` có tiêu đề màu xanh lá, lưới biểu mẫu `.row.g-5` kết hợp `.md:col-6` và `.col-12`, bố cục trường `.form-field`, `<select class="form-control">`, radio `.radio`, checkbox `.check`, xác thực `:user-invalid` (`data-bs-validate`) và thông báo `.alert.theme-success` bằng JavaScript theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex26/
├── index.html                  # Trang chính chứa biểu mẫu đăng ký CLB với Bootstrap 6
├── README.md                   # Tài liệu mô tả bài tập, kỹ thuật và kết quả
├── css/
│   └── style.css               # CSS tùy chỉnh (.club-card & @media responsive <= 600px)
├── js/
│   └── script.js               # Xử lý submit, checkValidity(), hiển thị #ketQua và reset
└── images/
    ├── ex26-desktop.png        # Ảnh chụp kết quả trên desktop (1280px)
    └── ex26-mobile.png         # Ảnh chụp kết quả trên di động (375px)
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Khung thẻ Card (`.club-card`):**
   - Nền trang `.bg-1.py-7`, chứa `.container` và thẻ `.card.club-card.shadow-sm.mx-auto` giới hạn `max-width: 720px;`.
   - Tiêu đề `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` hiển thị *"Đăng ký Câu lạc bộ Lập trình Web"*; phần thân `.card-body.p-7`.
2. **Lưới biểu mẫu (`<form id="frmClb" class="row g-5" data-bs-validate>`):**
   - **Hàng 1 & 2 (`.md:col-6.form-field`):** *Họ và tên* (`#hoTen`), *Mã sinh viên* (`#maSv`), *Email* (`#email`, `type="email"`), và danh sách chọn *Lớp* (`<select id="lop" class="form-control">`) gồm `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`.
   - **Hàng 3 (`.col-12.form-group`):** *Kỹ năng yêu thích* với 3 lựa chọn radio nằm ngang trong `.d-flex.flex-wrap.gap-7` (`HTML5 / CSS3` mặc định `checked`, `JavaScript`, `Bootstrap 6`).
   - **Hàng 4 & 5 (`.col-12.form-field`):** *Mục tiêu tham gia* (`textarea.form-control`) và ô cam kết `input.check` (`checked`, `required`).
   - **Hàng 6 (`.col-12.text-end`):** nút `button.btn-solid.theme-secondary.me-3` *"Nhập lại"* (`type="reset"`) và `button.btn-solid.theme-success` *"Đăng ký ngay"* (`type="submit"`).
3. **Tương tác JavaScript (`js/script.js`):**
   - Ngăn tải lại trang khi gửi (`e.preventDefault()`), kiểm tra hợp lệ bằng `checkValidity()`; khi hợp lệ ghi vào `#ketQua` dòng `"Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ..."` và bỏ `d-none`.
   - Khi nhấn *"Nhập lại"*, tự động ẩn lại `#ketQua` bằng lớp `d-none`.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex26/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, hướng dẫn chạy, công nghệ sử dụng, thông tin tác giả và ảnh chụp màn hình kết quả) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`feat(ex26):`, `style(ex26):`, `docs(ex26):`, `docs:`) cho HTML, CSS, JavaScript, ảnh kết quả và tài liệu.
3. **Thiết kế Responsive trên di động:** bổ sung `@media (max-width: 600px)` trong `css/style.css` để thu gọn khoảng đệm thẻ và xếp chồng nút bấm theo chiều dọc trên màn hình nhỏ (`≤ 600px`), tránh tràn ngang.
4. **Đảm bảo tương phản Light Mode:** đặt `data-bs-theme="light"` trên `<html>` để giao diện giữ đúng nền sáng như thiết kế mục tiêu.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex26/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Điền thông tin và nhấn **Đăng ký ngay** để xem thông báo thành công; nhấn **Nhập lại** để đặt lại biểu mẫu và ẩn thông báo.
4. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive trên di động.

## Công nghệ sử dụng

- **HTML5:** biểu mẫu ngữ nghĩa, `required`, `type="email"`, `meta viewport`, `lang="vi"`.
- **Bootstrap 6 (`6.0.0-alpha.2`):** lưới `row g-5` / `md:col-6`, `.form-field`, `.form-control`, `.radio`, `.check`, `.btn-solid`, `.alert.theme-success`, `data-bs-validate`.
- **CSS3:** `.club-card` (`max-width: 720px`) và `@media (max-width: 600px)` responsive.
- **JavaScript:** xử lý sự kiện `submit` / `reset`, `checkValidity()` và cập nhật DOM `#ketQua`.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (1280px)

![Kết quả Bài 26 trên desktop](images/ex26-desktop.png)

### Giao diện di động (375px)

![Kết quả Bài 26 trên di động](images/ex26-mobile.png)
