# Bài 20 – Hiệu ứng ảnh CSS3 Filter & Transform

Trang web nâng cấp bài tập hiệu ứng ảnh từ **IE Filter cũ** sang chuẩn **CSS3 Filter & Transform** hiện đại theo yêu cầu thực hành học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex20/
├── index.html          # Trang chính của bài
├── README.md           # Tài liệu mô tả bài tập
├── css/
│   └── style.css       # Toàn bộ định dạng CSS3 Filter, Transform, Gradient và responsive
├── js/
│   └── script.js       # Xử lý tương tác chuyển đổi 13 hiệu ứng ảnh
└── images/
    └── hoahong.gif     # Hình ảnh hoa hồng minh họa
```

## Đặc tả giao diện & Kỹ thuật sử dụng

- **HTML5 ngữ nghĩa:** `<main>`, `<figure>`, `<figcaption>`, bộ lọc SVG `<svg><filter id="song">`, `lang="vi"`, `meta viewport`, hỗ trợ `aria-pressed` cho trạng thái nút.
- **Khung trưng bày ảnh (`.khung-anh`):** nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` và dòng chữ nghệ thuật **“Special For You”** in nghiêng có màu vàng ánh kim chuyển sắc (`linear-gradient`) kết hợp `background-clip: text`.
- **Thanh điều khiển 13 nút hiệu ứng (`.thanh-nut`):**
  - Hàng 1: `Gray` · `Xray` · `Invert` · `FlipH` · `FlipV` · `Glow` · `Shadow` · `Bold Shadow`
  - Hàng 2: `DropShadow` · `Blur` · `Wave` · `Mask` · `Alpha`
- **Tương tác mượt mà:**
  - Mặc định nút **`Gray`** được chọn (màu xanh `#0d6efd`), ảnh hiển thị hiệu ứng `grayscale(1)`.
  - Khi bấm vào bất kỳ nút nào, nút đó sáng màu xanh `#0d6efd` và ảnh lập tức chuyển sang hiệu ứng tương ứng với chuyển động mượt (`transition`).
- **Kỹ thuật chính:**
  - `filter`: `grayscale()`, `invert()`, `drop-shadow()`, `blur()`, `opacity()`, `brightness()`, `contrast()`, `url(#song)`.
  - `transform`: `scaleX(-1)` (`FlipH`), `scaleY(-1)` (`FlipV`).
  - Bộ lọc SVG `<filter id="song">` (`feTurbulence` + `feDisplacementMap`) tạo hiệu ứng gợn sóng (`Wave`).
  - Mặt nạ `mask-image: radial-gradient(...)` tạo hiệu ứng `Mask`.
  - Chữ ánh kim `background-clip: text` với `linear-gradient`.

## Khắc phục lỗi từ các bài trước

1. **Chuẩn hóa cấu trúc bắt buộc & đường dẫn ảnh tương đối:** dùng đúng `index.html`, `css/style.css`, và `images/hoahong.gif` (khắc phục lỗi đường dẫn ảnh cũ `Anh/Bai20/hoahong.gif` gây vỡ ảnh và tên file `bai20.html`).
2. **Bổ sung ảnh hoa hồng thật & `README.md` đầy đủ:** thêm tệp ảnh `images/hoahong.gif` hợp lệ, tạo `ex20/README.md` và cập nhật `README.md` ở gốc repository gồm giới thiệu bài tập, cấu trúc thư mục, hướng dẫn chạy, công nghệ sử dụng, thông tin tác giả và ảnh minh họa.
3. **Tách riêng HTML, CSS và JavaScript:** toàn bộ CSS đặt trong `css/style.css`, logic tương tác đặt trong `js/script.js` (không viết inline CSS/JS).
4. **Chia nhỏ lịch sử commit rõ ràng:** dùng tiền tố *Conventional Commits* (`feat(ex20):`, `style(ex20):`, `docs(ex20):`, `docs:`) theo từng bước thêm ảnh, HTML, CSS, JS và tài liệu.
5. **Thiết kế Responsive hoàn chỉnh:** thêm `@media (max-width: 600px)` để `.khung-anh`, ảnh hoa hồng, chữ **Special For You** và 13 nút điều khiển tự co giãn gọn gàng trên màn hình điện thoại, không tràn ngang.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex20/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Bấm lần lượt 13 nút hiệu ứng để kiểm tra chuyển đổi mượt mà và thu nhỏ cửa sổ xuống `≤ 600px` để kiểm tra giao diện responsive.

## Hình ảnh minh họa

![Hoa hồng](images/hoahong.gif)
