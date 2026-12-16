# ex12 – Lịch bloc tra cứu (CSE122)

- **Sinh viên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **Học phần:** CSE122 – Lập trình web (Chương 2: Lập trình tương tác với JavaScript)

## Giới thiệu

Bài tập `ex12` xây dựng trang mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu ngày, tháng, năm bằng HTML5, CSS3 và JavaScript thuần.

- Khung lịch hiển thị năm, tháng, ngày và thứ trong tuần; thứ được tính tự động và chính xác từ ngày nhập.
- Dòng lời chào tự động thay đổi theo giờ thực tế của máy tính (sáng/chiều/tối).
- Biểu mẫu gồm 3 ô nhập Ngày, Tháng, Năm và nút **In lịch**; tờ lịch cập nhật ngay khi bấm nút mà không tải lại trang.
- Có kiểm tra dữ liệu và báo lỗi khi ngày không hợp lệ (bỏ trống, nhập sai, ngày không tồn tại, năm nhuận).
- Giao diện responsive, không tràn ngang trên màn hình điện thoại.

## Cấu trúc thư mục

```text
ex12/
├── index.html              # Trang lịch bloc và biểu mẫu tra cứu
├── css/
│   └── style.css           # Giao diện khung lịch, lời chào, biểu mẫu, responsive
├── js/
│   └── script.js           # Tính thứ, cập nhật lịch, lời chào, kiểm tra ngày
├── images/
│   ├── Nen.gif             # Ảnh nền trang (gradient pastel)
│   ├── ex12-desktop.png    # Ảnh chụp giao diện desktop
│   └── ex12-mobile.png     # Ảnh chụp giao diện màn hình nhỏ
└── README.md               # Tài liệu bài tập ex12
```

## Thông số thiết kế chính

| Thành phần | Thẻ HTML5 / Selector | Màu sắc & kích thước | Kỹ thuật định dạng |
| --- | --- | --- | --- |
| Nền trang & Khung chính | `body`, `.khung-bai` | Ảnh nền `Nen.gif`, khung rộng `420px` | Nền `rgba(255,255,255,0.94)`, bo góc `10px`, đổ bóng |
| Tờ lịch bloc | `<div class="to-lich" id="ket-qua">` | Viền `1px solid #ccc`, nền `#FFFFFF` | 4 thẻ con `.nam`, `.thang`, `.ngay` (`52px`), `.thu` |
| Dòng lời chào | `<p class="chao" id="loi-chao">` | Chữ `#C62828`, cỡ `17px` | `font-style: italic; margin: 16px 0;` |
| Biểu mẫu tra cứu | `<form id="form-lich">` | Viền `2px solid #1565C0`, bo góc `8px` | `display: flex; gap: 10px; align-items: center; justify-content: center;` |

## Chức năng JavaScript

- `docSo()` và `taoNgayHopLe()` kiểm tra dữ liệu nhập, xử lý đúng năm nhuận và loại các ngày không tồn tại.
- `capNhatLich()` cập nhật năm, tháng, ngày và thứ từ mảng `TEN_THU[moc.getDay()]`.
- `capNhatLoiChao()` dùng `new Date().getHours()`: trước 12h là “Chào buổi sáng!”, 12h–17h là “Chào buổi chiều!”, từ 18h là “Chào buổi tối!”.
- Sự kiện `submit` của `#form-lich` gọi `preventDefault()` để không tải lại trang.

## Responsive

- `@media (max-width: 600px)`: khung `.khung-bai` co theo màn hình (`width: 100%; max-width: 420px`), giảm padding trang.
- `@media (max-width: 430px)`: biểu mẫu chuyển sang `flex-wrap: wrap`, 3 ô nhập nằm cùng hàng và nút **In lịch** chiếm toàn bộ hàng dưới.
- Đã kiểm tra ở `390px` và `320px`: `scrollWidth` bằng `clientWidth`, không tràn ngang.

## Cách chạy

1. Clone repository:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp `ex12/index.html` bằng trình duyệt hoặc dùng extension **Live Server** trong VS Code.
3. Nhập Ngày, Tháng, Năm và bấm **In lịch** để tra cứu.
4. Thu nhỏ cửa sổ dưới `600px` để kiểm tra giao diện mobile.

## Công nghệ sử dụng

- **HTML5:** `main`, `form`, `label`, `input`, `button`, `meta viewport`, `lang="vi"`.
- **CSS3:** Flexbox, ảnh nền, `box-shadow`, `border-radius`, transition, media query.
- **JavaScript thuần:** `Date`, `Number.isInteger`, regex, xử lý sự kiện `submit`, cập nhật DOM bằng `textContent`.
- **Công cụ:** VS Code, Google Chrome; không dùng thư viện ngoài.

## Ảnh chụp màn hình kết quả

### Desktop

![Giao diện ex12 trên desktop](images/ex12-desktop.png)

### Mobile (390px)

![Giao diện ex12 trên màn hình nhỏ](images/ex12-mobile.png)

> Lời chào trên ảnh phụ thuộc vào giờ thực tế của máy tính tại thời điểm chụp.

## Tác giả

- **Ngô Hoàng Hải Lâm** – MSSV 2551271172 – CSE.TLU
- GitHub: [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)
