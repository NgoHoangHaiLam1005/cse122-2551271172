# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Trang web hiển thị **Thư viện ảnh — Hiệu ứng Hover** gồm 6 danh thắng nổi tiếng của Việt Nam trên lưới 3 cột, sử dụng CSS Grid, cắt tràn khung `overflow: hidden`, hiệu ứng phóng to mượt khi rê chuột và lớp phủ chú thích chuyển sắc `linear-gradient` theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex23/
├── index.html                    # Trang chính của bài (chuẩn hóa từ bai23.html)
├── README.md                     # Tài liệu mô tả bài tập
├── css/
│   └── style.css                 # Lưới 3 cột, bo góc, bóng đổ, hover zoom, lớp phủ & responsive
└── images/
    ├── 1-vinh-ha-long.jpg        # Vịnh Hạ Long
    ├── 2-son-doong.jpg           # Hang Sơn Đoòng
    ├── 3-thac-ban-gioc.jpg       # Thác Bản Giốc
    ├── 4-fansipan.jpg            # Fansipan
    ├── 5-mekong.jpg              # Đồng bằng sông Cửu Long
    └── 6-phong-nha.jpg           # Động Phong Nha
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Lưới ảnh 3 cột (`.luoi-anh`):**
   - Sử dụng CSS Grid (`grid-template-columns: repeat(3, 1fr)`, `gap: 18px`) để xếp 6 bức ảnh danh thắng thành 2 hàng × 3 cột cân đối trên desktop.
2. **Thẻ ô ảnh (`.o-anh`) & Ảnh (`<img>`):**
   - Bo góc `border-radius: 12px`, đổ bóng mềm (`box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12)`), cắt phần ảnh tràn khi zoom bằng `overflow: hidden`.
   - Thẻ `<img>` có `width: 100%`, chiều cao `180px`, `object-fit: cover` để ảnh lấp đầy khung mà không bị méo tỷ lệ.
3. **Hiệu ứng Hover Zoom (`.o-anh:hover img`):**
   - Phóng to ảnh mượt mà khi rê chuột với `transform: scale(1.12)` kết hợp `transition: transform 0.4s ease` (tôn trọng `prefers-reduced-motion`).
4. **Lớp phủ chú thích (`.lop-phu`):**
   - Đặt ở đáy mỗi ô ảnh bằng `position: absolute; left: 0; right: 0; bottom: 0;`.
   - Nền chuyển sắc từ đen mờ sang trong suốt (`linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)`), hiển thị tên địa danh rõ nét bằng chữ trắng.
5. **Tài nguyên hình ảnh:**
   - Gồm 6 ảnh danh thắng trong thư mục `images/`: *Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long* và *Động Phong Nha*.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex23/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, cách chạy, công nghệ sử dụng, thông tin tác giả và đặc tả giao diện) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`feat(ex23):`, `style(ex23):`, `docs(ex23):`, `docs:`) cho hình ảnh, HTML, CSS và tài liệu.
3. **Thiết kế Responsive hoàn chỉnh:** bổ sung `@media (max-width: 900px)` (chuyển sang lưới 2 cột) và `@media (max-width: 600px)` (chuyển sang 1 cột `grid-template-columns: 1fr`, tối ưu padding và cỡ chữ) để hiển thị đẹp trên màn hình điện thoại (`~360px`), không gây tràn ngang.
4. **Chuẩn hóa cấu trúc nộp bài:** dùng đúng tên `index.html`, tách toàn bộ CSS ra `css/style.css` và lưu ảnh trong `images/` với đường dẫn tương đối.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex23/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Rê chuột lên từng ô ảnh để quan sát hiệu ứng phóng to (zoom) và lớp phủ chú thích.
4. Thu nhỏ cửa sổ trình duyệt xuống `≤ 900px` và `≤ 600px` để kiểm tra giao diện responsive trên máy tính bảng và di động.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`), thuộc tính `alt` và `aria-label`.
- **CSS3:** CSS Grid, `object-fit: cover`, `overflow: hidden`, `position: absolute`, `linear-gradient`, `transform: scale(1.12)`, `transition`, `@media` query responsive (`900px`, `600px`) và `prefers-reduced-motion`.
