# ex02 – Hành trình Trung Hoa

## Thông tin bài tập

- **Sinh viên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **Học phần:** CSE122 – Lập trình web (Chương 1: HTML5 cơ bản & thẻ ngữ nghĩa)
- **Bài:** Bài 2 – Trang giới thiệu tour du lịch “Hành trình Trung Hoa”

## Giới thiệu

Trang web tĩnh giới thiệu tour du lịch Trung Hoa với tiêu đề “Bất đáo Trường Thành phi hảo hán” và ba đoạn văn mô tả hành trình: Vạn Lý Trường Thành, Thập Tam Lăng, Cung Điện Mùa Hè, quảng trường Thiên An Môn, Cố Cung, Thượng Hải và Hàng Châu.

## Cấu trúc thư mục

```text
ex02/
├── index.html          # Nội dung trang Hành trình Trung Hoa
├── css/
│   └── style.css       # Định dạng giao diện và responsive
├── images/
│   ├── greatwall.jpg   # Ảnh Vạn Lý Trường Thành
│   ├── ex02-desktop.png # Ảnh chụp giao diện desktop
│   └── ex02-mobile.png  # Ảnh chụp giao diện màn hình nhỏ
└── README.md           # Tài liệu mô tả bài tập
```

Toàn bộ bài tập (HTML, CSS, hình ảnh, README và ảnh chụp kết quả) được đặt gọn trong thư mục `ex02/`, có thể sao chép hoặc nộp trực tiếp thư mục này.

## Yêu cầu và cách hiện thực

- Khung `.banner` rộng tối đa `820px`, căn giữa bằng `margin: 0 auto`, `padding: 28px 36px`.
- Nền `linear-gradient(160deg, #C9A227, #A8861B)`, toàn bộ chữ màu trắng `#FFFFFF`, có `box-shadow` tạo chiều sâu.
- Tiêu đề `<h1>` cỡ `26px`, căn giữa, có `text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5)`.
- Ba đoạn văn dùng thẻ `<p>` với `text-align: justify`.
- Ảnh `<img class="anh-noi">` dùng `float: right`, rộng `260px`, cao `330px`, `object-fit: cover`, viền `3px solid rgba(255, 255, 255, 0.85)`, bo góc `4px`, `margin: 0 0 14px 18px`.
- Clearfix bằng `.banner::after { content: ""; display: block; clear: both; }`.
- Nội dung dùng HTML entity `&ldquo;`, `&rdquo;`, `&ndash;`, `&hellip;` để hiển thị đúng dấu ngoặc kép, gạch ngang và dấu ba chấm.

## Responsive

Trong `css/style.css` có `@media (max-width: 600px)`:

```css
@media (max-width: 600px) {
  .banner { padding: 22px 20px; }
  .banner h1 { font-size: 22px; }
  .anh-noi {
    display: block;
    float: none;
    width: 100%;
    height: auto;
    margin: 0 0 16px 0;
  }
}
```

Trên màn hình nhỏ hơn hoặc bằng 600px, ảnh chuyển thành khối full chiều rộng và nằm phía trên nội dung, không gây tràn ngang.

## Công nghệ sử dụng

- HTML5: thẻ ngữ nghĩa `article`, `h1`, `p`, `img`; `meta charset="UTF-8"`, `meta viewport`, thuộc tính `alt`.
- CSS3: `linear-gradient`, `box-shadow`, `text-shadow`, `float` + clearfix, `object-fit`, media query.

## Cách chạy

1. Mở trực tiếp file `index.html` trong thư mục `ex02/` bằng trình duyệt.
2. Hoặc mở thư mục bằng VS Code, cài extension **Live Server**, chuột phải `index.html` → **Open with Live Server**.
3. Thu nhỏ cửa sổ xuống dưới `600px` để kiểm tra bố cục responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop

![Giao diện ex02 trên desktop](images/ex02-desktop.png)

### Giao diện màn hình nhỏ (≤ 600px)

![Giao diện ex02 trên màn hình nhỏ](images/ex02-mobile.png)

## Tác giả

- **Ngô Hoàng Hải Lâm** – MSSV 2551271172 – CSE.TLU
- GitHub: [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)
