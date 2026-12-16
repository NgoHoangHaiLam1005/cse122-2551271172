# CSE122 – Bài tập HTML5, CSS & JavaScript

- **Sinh viên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **Học phần:** CSE122 – Lập trình web (Chương 2: Lập trình tương tác với JavaScript)

## Giới thiệu

Repository lưu trữ các bài tập thực hành môn CSE122. Bài tập mới nhất là **Bài 12 (`ex12`) – Lịch bloc tra cứu**: trang web mô phỏng một tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu ngày, tháng, năm.

Trang hiển thị đầy đủ năm, tháng, ngày và thứ trong tuần; tự động tính thứ chính xác từ ngày được nhập và cập nhật lời chào theo giờ thực tế của máy tính. Khi bấm nút **In lịch**, tờ lịch được cập nhật ngay lập tức bằng JavaScript mà không tải lại trang.

## Cấu trúc thư mục

```text
cse122-2551271172/
├── ex12/
│   ├── index.html              # Trang lịch bloc và biểu mẫu tra cứu
│   ├── README.md               # Tài liệu riêng của bài tập ex12
│   ├── css/
│   │   └── style.css           # Giao diện khung lịch, lời chào, biểu mẫu, responsive
│   ├── js/
│   │   └── script.js           # Tính thứ, cập nhật lịch, lời chào, kiểm tra ngày
│   └── images/
│       ├── Nen.gif             # Ảnh nền trang (gradient pastel)
│       ├── ex12-desktop.png    # Ảnh chụp giao diện desktop
│       └── ex12-mobile.png     # Ảnh chụp giao diện màn hình nhỏ
├── ex02/                       # Bài 2 – Hành trình Trung Hoa (HTML5 & CSS3)
├── ex03/ … ex11/               # Các bài thực hành khác
└── README.md                   # Giới thiệu repository và hướng dẫn chạy
```

## Bài tập ex12 – Lịch bloc tra cứu

> Tài liệu riêng của bài nằm trong thư mục `ex12`: [ex12/README.md](ex12/README.md).

### Chức năng

1. **Khung tờ lịch bloc** (`#ket-qua`) gồm 4 dòng căn giữa:
   - Năm (`.nam`): chữ đỏ `#C62828`, cỡ `14px`, in đậm.
   - Tháng (`.thang`): chữ xanh `#1565C0`, cỡ `18px`, dạng `Tháng 12`.
   - Ngày (`.ngay`): chữ đỏ `#C62828`, cỡ `52px`, in đậm.
   - Thứ (`.thu`): chữ xanh `#1565C0`, cỡ `18px`, tự động tính từ ngày/tháng/năm bằng `Date`.
2. **Dòng lời chào** (`#loi-chao`): in nghiêng màu `#C62828`, cỡ `17px`; dùng `new Date().getHours()` để hiển thị:
   - `Chào buổi sáng!` trước 12 giờ.
   - `Chào buổi chiều!` từ 12 giờ đến 17 giờ.
   - `Chào buổi tối!` từ 18 giờ trở đi.
3. **Biểu mẫu tra cứu** (`#form-lich`): gồm 3 ô nhập số Ngày, Tháng, Năm và nút **In lịch**. Sự kiện `submit` được chặn bằng `preventDefault()` để trang không tải lại.
4. **Kiểm tra dữ liệu:** báo lỗi khi bỏ trống, nhập không phải số hoặc ngày không tồn tại (ví dụ `31/02`, `31/04`, `29/02/1900`). Các ngày hợp lệ như `29/02/2024`, `29/02/2000` vẫn được tính đúng năm nhuận.
5. **Trạng thái ban đầu:** hiển thị mẫu `24/12/2026 – Thứ Năm` theo ví dụ của đề bài; người dùng có thể nhập ngày bất kỳ để tra cứu.

### Bảng thông số thiết kế

| Thành phần giao diện | Thẻ HTML5 / Selector | Màu sắc & kích thước | Kỹ thuật định dạng & ghi chú |
| --- | --- | --- | --- |
| Nền trang & Khung chính | `body`, `.khung-bai` | Ảnh nền `Nen.gif`, khung rộng `420px` | Nền `rgba(255,255,255,0.94)`, bo góc `10px`, đổ bóng |
| Tờ lịch bloc | `<div class="to-lich" id="ket-qua">` | Viền `1px solid #ccc`, nền `#FFFFFF` | Chia 4 thẻ `<div>` con: `.nam`, `.thang`, `.ngay` (`52px`), `.thu` |
| Dòng lời chào | `<p class="chao" id="loi-chao">` | Chữ `#C62828`, cỡ `17px` | `font-style: italic; margin: 16px 0;` |
| Biểu mẫu tra cứu | `<form id="form-lich">` | Viền `2px solid #1565C0`, bo góc `8px` | `display: flex; gap: 10px; align-items: center; justify-content: center;` |

### Xử lý JavaScript

- `taoNgayHopLe(ngay, thang, nam)` tạo `Date` bằng `setFullYear` và đối chiếu lại `getFullYear()`, `getMonth()`, `getDate()` để loại các ngày không tồn tại.
- `capNhatLich(...)` ghi nội dung vào 4 thẻ `.nam`, `.thang`, `.ngay`, `.thu`; tên thứ lấy từ mảng `TEN_THU[moc.getDay()]`.
- `capNhatLoiChao()` phân loại giờ hiện tại theo 3 mốc sáng/chiều/tối.
- `formLich.addEventListener("submit", ...)` ngăn hành vi tải lại trang, kiểm tra dữ liệu và cập nhật tờ lịch ngay lập tức.

### Responsive

- `@media (max-width: 600px)`: giảm padding trang, khung `.khung-bai` co theo chiều rộng màn hình (`width: 100%; max-width: 420px`), tắt `background-attachment: fixed`.
- `@media (max-width: 430px)`: biểu mẫu chuyển sang `flex-wrap: wrap`, 3 ô nhập chia đều một hàng và nút **In lịch** chiếm toàn bộ chiều rộng hàng dưới.
- Đã kiểm tra ở các kích thước `390px` và `320px`: không có thanh cuộn ngang, không tràn bố cục.

## Các bài tập khác

- **ex02 – Hành trình Trung Hoa:** xem mô tả chi tiết tại [ex02/README.md](ex02/README.md).
- **ex03 … ex11:** các bài thực hành HTML5/CSS3 khác được lưu trong các thư mục tương ứng.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa `main`, `form`, `label`, `input`, `button`; thuộc tính `lang="vi"`, `meta viewport`, `aria-live`.
- **CSS3:** Flexbox, `background-image`, `box-shadow`, `border-radius`, transition, media query.
- **JavaScript thuần:** `Date`, `Number.isInteger`, regex kiểm tra số, xử lý sự kiện `submit`, cập nhật DOM bằng `textContent`.
- **Công cụ:** VS Code, Google Chrome; không sử dụng thư viện hoặc framework ngoài.

## Cách chạy

1. Clone repository:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp file `ex12/index.html` bằng trình duyệt, hoặc mở thư mục bằng VS Code rồi dùng extension **Live Server** (Go Live).
3. Nhập Ngày, Tháng, Năm và bấm **In lịch** để kiểm tra cập nhật tức thì.
4. Thu nhỏ cửa sổ trình duyệt xuống dưới `600px` (hoặc dùng chế độ thiết bị di động trong DevTools) để kiểm tra giao diện responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (ex12)

![Giao diện lịch bloc ex12 trên desktop](ex12/images/ex12-desktop.png)

### Giao diện màn hình nhỏ – 390px (ex12)

![Giao diện lịch bloc ex12 trên màn hình nhỏ](ex12/images/ex12-mobile.png)

> Lời chào trên ảnh phụ thuộc vào giờ thực tế của máy tính tại thời điểm chụp.

### Giao diện ex02 (bài tập trước)

![Giao diện ex02 trên desktop](ex02/images/ex02-desktop.png)

## Tác giả

- **Ngô Hoàng Hải Lâm** – MSSV 2551271172 – CSE.TLU
- GitHub: [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)
