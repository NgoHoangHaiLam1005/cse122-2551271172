# ex01 – Trang thơ "Bốn mùa"

## Thông tin bài tập

- **Sinh viên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **Học phần:** CSE122 – Lập trình web (Chương 1: HTML5 cơ bản & thẻ ngữ nghĩa)
- **Bài:** Bài 1 – Trang thơ “Bốn mùa”

## Giới thiệu

Trang web tĩnh trình bày bài thơ **BỐN MÙA** gồm 3 khổ thơ (Khổ 1 và Khổ 3 màu xanh dương, Khổ 2 ở giữa màu đỏ), ngăn cách bằng đường kẻ ngang đồng bộ màu xanh dương, đặt trong khung chữ nhật nền vàng nhạt căn giữa màn hình.

## Cấu trúc thư mục

```text
ex01/
├── index.html             # Nội dung trang thơ Bốn mùa
├── css/
│   └── style.css          # Biến CSS (:root), Flexbox, định dạng và responsive
├── images/
│   ├── ex01-desktop.png   # Ảnh chụp giao diện desktop
│   └── ex01-mobile.png    # Ảnh chụp giao diện màn hình nhỏ
└── README.md              # Tài liệu mô tả bài tập
```

## Thông số thiết kế chính

| Thành phần | Thẻ HTML5 / Selector | Mã màu & Kích thước | Kỹ thuật định dạng |
| --- | --- | --- | --- |
| Khung bao bài thơ | `<article class="khung-tho">` | Nền `#FFFDE7`, viền `1px solid #9E9E9E`, rộng tối đa `640px` | `padding: 24px`, `text-align: center`, căn giữa màn hình bằng Flexbox trên `<body>` |
| Tiêu đề bài thơ | `<h1>BỐN MÙA</h1>` | Chữ `#D40000`, nền `#FFD9E6`, cỡ `26px` | Chữ in hoa in đậm, `padding: 6px 0`, `margin: 0 0 20px` tạo dải băng hồng |
| Khổ thơ 1 & 3 | `<p class="kho xanh">` | Chữ `#0033CC`, `line-height: 1.7` | `font-style: italic`, ngắt 3 câu thơ bằng `<br>` |
| Khổ thơ 2 | `<p class="kho do">` | Chữ `#D40000`, `line-height: 1.7` | Tái sử dụng `.kho`, chỉ đổi màu chữ sang đỏ |
| Đường phân cách | `<hr>` | Rộng `55%`, màu `#0033CC` | Căn giữa (`margin: 16px auto`), `height: 1px`, `border: none` |

## Responsive

Trong `css/style.css` có `@media (max-width: 600px)`:

- Kết hợp `width: 100%; max-width: 640px;` trên `.khung-tho` cùng `overflow-wrap: break-word` để khung tự co giãn theo màn hình nhỏ, không gây tràn ngang.
- Giảm padding ngoài/trong, điều chỉnh cỡ chữ tiêu đề (`22px`) và khổ thơ (`16px`), mở rộng `<hr>` lên `70%`.

## Công nghệ sử dụng

- **HTML5:** `<article>`, `<h1>`, `<p>`, `<br>`, `<hr>`, `meta charset="UTF-8"`, `meta viewport`, `lang="vi"`.
- **CSS3:** biến CSS (`:root`), Flexbox, căn chỉnh màu sắc/kiểu chữ và media query `@media (max-width: 600px)`.

## Cách chạy

1. Mở trực tiếp file `index.html` trong thư mục `ex01/` bằng trình duyệt web.
2. Hoặc mở thư mục bằng VS Code, cài extension **Live Server**, chuột phải `index.html` → **Open with Live Server**.
3. Thu nhỏ cửa sổ xuống dưới `600px` để kiểm tra giao diện responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop

![Giao diện ex01 trên desktop](images/ex01-desktop.png)

### Giao diện màn hình nhỏ (≤ 600px)

![Giao diện ex01 trên màn hình nhỏ](images/ex01-mobile.png)

## Tác giả

- **Ngô Hoàng Hải Lâm** – MSSV 2551271172 – CSE.TLU
- GitHub: [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)
