# CSE122 – Bài tập HTML5 & CSS

- **Sinh viên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **Học phần:** CSE122 – Lập trình web (Chương 1: HTML5 cơ bản & thẻ ngữ nghĩa)

## Giới thiệu

Repository lưu trữ các bài tập thực hành môn CSE122. Bài tập trọng tâm trong tài liệu này là **Bài 2 (`ex02`) – Trang giới thiệu tour du lịch “Hành trình Trung Hoa”**, xây dựng bằng HTML5 và CSS3 thuần, không sử dụng thư viện ngoài.

Trang gồm tiêu đề “Bất đáo Trường Thành phi hảo hán” và ba đoạn văn giới thiệu hành trình: Vạn Lý Trường Thành, Thập Tam Lăng, Cung Điện Mùa Hè, Thiên An Môn, Cố Cung, Thượng Hải và Hàng Châu.

## Cấu trúc thư mục

```text
cse122-2551271172/
├── ex02/
│   ├── index.html          # Trang Hành trình Trung Hoa
│   ├── css/
│   │   └── style.css       # Gradient, typography, float ảnh, responsive
│   ├── images/
│   │   ├── greatwall.jpg   # Ảnh Vạn Lý Trường Thành
│   │   ├── ex02-desktop.png # Ảnh chụp giao diện desktop
│   │   └── ex02-mobile.png  # Ảnh chụp giao diện màn hình nhỏ
│   └── README.md           # Mô tả chi tiết bài tập ex02
├── ex03/ … ex11/           # Các bài tập thực hành khác
└── README.md               # Giới thiệu repository
```

## Yêu cầu và cách hiện thực (ex02)

> Xem tài liệu chi tiết của bài tập tại [ex02/README.md](ex02/README.md).

- Khung nội dung rộng tối đa `820px`, căn giữa, `padding: 28px 36px`, nền `linear-gradient(160deg, #C9A227, #A8861B)` và chữ trắng.
- Tiêu đề `<h1>` cỡ `26px`, căn giữa, có `text-shadow`; nội dung dùng thẻ `<p>` với `text-align: justify`.
- Ảnh `<img class="anh-noi">` dùng `float: right`, rộng `260px`, cao `330px`, `object-fit: cover`, viền trắng `3px`, bo góc `4px`, margin `0 0 14px 18px`.
- Clearfix bằng `.banner::after { content: ""; display: block; clear: both; }` để khung cha không bị sập chiều cao.
- Nội dung dùng HTML entity: `&ldquo;`, `&rdquo;`, `&ndash;`, `&hellip;`.

## Responsive

Trong `ex02/css/style.css` có media query `@media (max-width: 600px)`:

- Ảnh chuyển thành khối: `display: block; float: none; width: 100%; height: auto; margin: 0 0 16px 0;` để không tràn màn hình điện thoại.
- Giảm `padding` của `.banner` xuống `22px 20px` và cỡ tiêu đề xuống `22px` cho vừa màn hình nhỏ.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa `article`, `h1`, `p`, `img`; thuộc tính `alt`, `lang="vi"`, `meta viewport`.
- **CSS3:** `linear-gradient`, `box-shadow`, `text-shadow`, `float` + clearfix, `object-fit`, media query.
- **Công cụ:** VS Code, Google Chrome.

## Cách chạy

1. Clone repository:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp file `ex02/index.html` bằng trình duyệt, hoặc mở thư mục bằng VS Code rồi dùng extension **Live Server** (Go Live).
3. Thu nhỏ cửa sổ trình duyệt xuống dưới `600px` để kiểm tra bố cục responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop

![Giao diện ex02 trên desktop](ex02/images/ex02-desktop.png)

### Giao diện màn hình nhỏ (≤ 600px)

![Giao diện ex02 trên màn hình nhỏ](ex02/images/ex02-mobile.png)

## Tác giả

- **Ngô Hoàng Hải Lâm** – MSSV 2551271172 – CSE.TLU
- GitHub: [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)
