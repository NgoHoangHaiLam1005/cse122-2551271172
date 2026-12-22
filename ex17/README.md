# ex17 – Biểu mẫu Đăng ký tài khoản (Client-side Validation)

## Thông tin bài tập

- **Sinh viên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **Học phần:** CSE122 – Lập trình web
- **Bài:** Bài 17 – Biểu mẫu “Đăng ký tài khoản” với kiểm tra dữ liệu bằng JavaScript
- **Độ khó:** Nâng cao · **Thời lượng:** 45 phút

## Giới thiệu

Bài tập `ex17` xây dựng trang **Đăng ký tài khoản** sử dụng HTML5, CSS3 và JavaScript thuần (không sử dụng ảnh ngoài), tập trung vào kiểm tra dữ liệu đầu vào phía trình duyệt (**Client-side Validation**), biểu thức chính quy (**Regex**) kiểm tra Email, đối chiếu mật khẩu nhập lại và phản hồi trực quan theo thời gian thực:

1. **Họ và tên:** không được để trống (tối thiểu 2 ký tự sau khi `trim()`).
2. **Email:** đúng định dạng thư điện tử chuẩn (có `@` và tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
3. **Mật khẩu:** tối thiểu 6 ký tự.
4. **Xác nhận mật khẩu:** không rỗng và khớp chính xác với ô **Mật khẩu**.

Phản hồi trực quan được kích hoạt ngay khi bấm nút **Đăng ký** (`submit`) và cả khi người dùng gõ sửa (`input` event):
- **Không hợp lệ:** viền đỏ `#dc2626`, nền hồng nhạt `#fef2f2`, thông báo đỏ `✗ [Lý do lỗi cụ thể]`.
- **Hợp lệ:** viền xanh lá `#16a34a`, nền trắng `#ffffff`, thông báo xanh lá `✓ Hợp lệ`.

## Cấu trúc thư mục

```text
ex17/
├── index.html          # Cấu trúc HTML5 chính của biểu mẫu đăng ký
├── css/
│   └── style.css       # Giao diện cam kem, trạng thái .ok/.loi và responsive
├── js/
│   └── script.js       # Logic kiểm tra dữ liệu (Regex, đối chiếu mật khẩu, DOM)
└── README.md           # Tài liệu mô tả bài tập ex17
```

## Thông số thiết kế chính

| Thành phần giao diện | Thẻ HTML5 / Selector | Mã màu & Kích thước | Kỹ thuật định dạng & Ghi chú |
| --- | --- | --- | --- |
| Khung biểu mẫu | `<form class="the-dk">` | Rộng tối đa `560px`, viền `#fed7aa`, bo góc `12px` | Nền `#FFFFFF`, đặt trên nền trang kem cam `#fff7ed`. |
| Ô nhập trạng thái lỗi | `input.loi` | Viền `2px solid #dc2626`, nền `#fef2f2` | Kết hợp với `<div class="tb loi">` chữ `#dc2626`. |
| Ô nhập trạng thái đúng | `input.ok` | Viền `2px solid #16a34a`, nền `#ffffff` | Kết hợp với `<div class="tb ok">` chữ `#16a34a`. |
| Nút Đăng ký | `<button type="submit">` | Nền `#c2410c`, chữ `#FFFFFF` | Rộng `100%`, bo góc `8px`. |

## Chức năng JavaScript

- `datTrangThai(input, tbEl, hopLe, thongDiep)`: cập nhật class `.ok`/`.loi`, thuộc tính `aria-invalid` và nội dung thông báo (`✓ Hợp lệ` hoặc `✗ [Lý do lỗi]`).
- `kiemTraHoTen()`: loại bỏ khoảng trắng thừa bằng `trim()`, yêu cầu không rỗng và tối thiểu 2 ký tự.
- `kiemTraEmail()`: kiểm tra rỗng, thiếu ký tự `@`, thiếu tên miền (ví dụ `an.nv@`) và đối chiếu biểu thức chính quy email chuẩn.
- `kiemTraMatKhau()`: yêu cầu không rỗng và tối thiểu 6 ký tự.
- `kiemTraXacNhan()`: yêu cầu không rỗng và khớp chính xác với giá trị ô **Mật khẩu** (tự động kiểm tra lại khi sửa ô mật khẩu).
- Lắng nghe sự kiện `input` trên cả 4 trường và sự kiện `submit` trên `#form-dk` (dùng `novalidate` để dùng thông báo tùy chỉnh bằng JavaScript).

## Responsive

- Sử dụng `width: 100%; max-width: 560px;` trên `.the-dk` kết hợp `@media (max-width: 600px)` để giảm padding và cỡ chữ phù hợp với màn hình điện thoại (~360px – 390px), không gây tràn ngang.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<form>`, `<label>`, `<input>`, `<button>`), `meta charset="UTF-8"`, `meta viewport`, `lang="vi"`, `aria-live="polite"`.
- **CSS3:** biến CSS (`:root`), Flexbox, `box-shadow`, `transition`, `@media` query responsive.
- **JavaScript thuần:** thao tác DOM, Regular Expression (Regex), lắng nghe sự kiện `input` và `submit`.

## Cách chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở file `ex17/index.html` trực tiếp bằng trình duyệt web, hoặc mở bằng **Live Server** trong VS Code.
3. Nhập thử dữ liệu hợp lệ/không hợp lệ ở cả 4 ô và nhấn **Đăng ký** để kiểm tra phản hồi trực quan.
4. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive trên di động.

## Ảnh chụp màn hình kết quả

> Có thể bổ sung ảnh chụp màn hình tại `ex17/images/ex17-desktop.png` và `ex17/images/ex17-mobile.png` sau khi mở `ex17/index.html` trên trình duyệt.

## Tác giả

- **Ngô Hoàng Hải Lâm** – MSSV `2551271172` – Lớp `CSE.TLU`
- GitHub: [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)
