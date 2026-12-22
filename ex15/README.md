# ex15 – Máy tính bỏ túi (CSE122)

## Thông tin bài tập

- **Sinh viên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **Học phần:** CSE122 – Lập trình web (Chương 2: Lập trình tương tác với JavaScript)
- **Bài:** Bài 15 – Máy tính bỏ túi (Calculator)

## Giới thiệu

Bài tập `ex15` xây dựng trang web mô phỏng một chiếc **máy tính bỏ túi (Calculator)** hoạt động thực tế bằng HTML5, CSS3 và JavaScript thuần (không sử dụng ảnh ngoài và không dùng `eval()`):

- Màn hình LCD 2 dòng: dòng trên (`.phep-tinh`) hiển thị biểu thức đang nhập, dòng dưới (`.ket-qua`) hiển thị kết quả cỡ lớn `34px`.
- Bàn phím lưới `4 cột × 5 hàng` với nút `0` kéo dài 2 cột (`grid-column: span 2`), phân tách màu rõ ràng cho nhóm số, phép tính, xóa `C` và bằng `=`.
- Bộ phân tích và tính toán biểu thức an toàn theo thuật toán **Shunting-Yard (trung tố → hậu tố RPN)**, hỗ trợ thứ tự ưu tiên phép tính, dấu ngoặc thông minh `( )`, số thập phân, phần trăm / chia lấy dư `%`, số âm một ngôi và xử lý lỗi chia cho `0`.
- Hỗ trợ nhập trực tiếp từ bàn phím vật lý (`0–9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`/`=`, `Backspace`, `Escape`/`C`).
- Giao diện responsive có `@media` query cho màn hình nhỏ (`≤ 600px` và `≤ 340px`), không tràn ngang.

## Cấu trúc thư mục

```text
ex15/
├── index.html             # Giao diện vỏ máy tính, màn hình và bàn phím 4x5
├── css/
│   └── style.css          # CSS Grid, biến CSS (:root), màn hình LCD và responsive
├── js/
│   └── script.js          # Bộ tách token, Shunting-Yard, RPN và sự kiện phím
├── images/
│   ├── ex15-desktop.png   # Ảnh chụp giao diện desktop (1280px)
│   └── ex15-mobile.png    # Ảnh chụp giao diện màn hình nhỏ (390px)
└── README.md              # Tài liệu mô tả bài tập ex15
```

## Thông số thiết kế chính

| Thành phần giao diện | Thẻ HTML5 / Selector | Mã màu & Kích thước | Kỹ thuật định dạng & Ghi chú |
| --- | --- | --- | --- |
| Vỏ máy tính | `<div class="may-tinh">` | Rộng `320px`, nền `#111827`, bo góc `16px` | Đổ bóng sâu `0 20px 50px rgba(0, 0, 0, 0.5)`, `max-width: 320px` |
| Màn hình hiển thị | `<section class="man-hinh">` | Nền `#022c22`, chữ `#4ade80` | Phông monospace, `text-align: right`, gồm `.phep-tinh` và `.ket-qua` (`34px`) |
| Bàn phím lưới | `<section class="ban-phim">` | Lưới `4 cột × 5 hàng`, khoảng cách `10px` | `display: grid; grid-template-columns: repeat(4, 1fr)` |
| Nút số `0–9` & `.` | `.nut-so`, `.nut-khong` | Nền `#25313f`, chữ `#ffffff` | Nút `0` có `grid-column: span 2` |
| Nút phép tính | `.nut-phep-tinh` (`+`, `−`, `×`, `÷`, `%`, `( )`) | Nền `#0d6efd`, chữ `#ffffff` | Hỗ trợ nhấn chuột và phím tắt tương ứng |
| Nút xóa & bằng | `.nut-xoa` (`C`), `.nut-bang` (`=`) | `C` nền `#dc2626`; `=` nền `#16a34a` | `C` xóa sạch màn hình; `=` tính kết quả cuối cùng |

## Chức năng JavaScript

- `tachToken()` và `chenNhanNgam()`: tách số, toán tử, dấu ngoặc và tự động xử lý nhân ngầm (ví dụ `2(3 + 4)`).
- `chuyenSangHauTo()`: áp dụng thuật toán Shunting-Yard để giữ đúng thứ tự ưu tiên phép tính (`×`, `÷`, `%` trước `+`, `−`).
- `tinhHauTo()`: tính giá trị từ biểu thức hậu tố (RPN) an toàn tuyệt đối, không gọi `eval()` hay `Function()`.
- `dinhDangSo()`: làm tròn sai số dấu phẩy động của JavaScript (ví dụ `0.1 + 0.2 = 0.3`).
- `nhapNgoacThongMinh()`: nút `( )` tự động đóng hoặc mở ngoặc theo ngữ cảnh biểu thức.

## Responsive

- Dùng `width: 100%; max-width: 320px;` trên `.may-tinh` kết hợp `@media (max-width: 600px)` và `@media (max-width: 340px)` để điều chỉnh padding, kích thước nút và cỡ chữ màn hình.
- Đã kiểm tra trên các khung nhìn `1280px`, `390px` và `320px`: `scrollWidth === clientWidth`, không tràn ngang.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<section>`, `<button>`), `meta charset="UTF-8"`, `meta viewport`, `lang="vi"`.
- **CSS3:** biến CSS (`:root`), Flexbox căn giữa trang, CSS Grid 4×5, `box-shadow`, `transition`, `@media` query responsive.
- **JavaScript thuần:** tách token, Shunting-Yard / RPN, lắng nghe sự kiện `click` (event delegation) và `keydown`.

## Cách chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp `ex15/index.html` bằng trình duyệt web, hoặc mở bằng **Live Server** trong VS Code.
3. Nhấn các nút trên giao diện hoặc dùng bàn phím (`0–9`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`, `Backspace`, `Esc`) để tính toán.
4. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop

![Giao diện ex15 trên desktop](images/ex15-desktop.png)

### Giao diện màn hình nhỏ (390px)

![Giao diện ex15 trên màn hình nhỏ](images/ex15-mobile.png)

## Tác giả

- **Ngô Hoàng Hải Lâm** – MSSV `2551271172` – Lớp `CSE.TLU`
- GitHub: [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)
