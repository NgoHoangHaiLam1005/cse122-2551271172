# Bài 18 – Bông điên điển – Món ngon mùa nước nổi

Trang web ẩm thực trình bày bài viết **“Bông điên điển – Món ngon mùa nước nổi”** và hộp chuyên đề **“Hương vị miền Nam”** theo yêu cầu thực hành học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex18/
├── index.html          # Trang chính của bài (tương ứng bai18.html)
├── README.md           # Tài liệu mô tả bài tập
├── css/
│   └── style.css       # Toàn bộ định dạng CSS3 và responsive
├── js/
│   └── script.js       # Tương tác lightbox xem ảnh và mô tả đặc sản
└── images/
    └── Diendien.jpg    # Hình ảnh bông điên điển mùa nước nổi
```

## Đặc tả giao diện & Kỹ thuật sử dụng

- **HTML5 ngữ nghĩa:** `<main>`, `<article>`, `<header>`, `<figure>`, `<figcaption>`, `<aside>`, `<ul>`, `<li>`, `lang="vi"`, `meta viewport`.
- **Tiêu đề chính 2 dòng:** thẻ `<h1>` chứa `<span>` với màu cam đậm `#E65100`:
  - Dòng trên: **Bông điên điển** (`30px`, đậm).
  - Dòng dưới: Món ngon mùa nước nổi (`0.6em`, `font-weight: 400`, `display: block`).
- **Khung bài báo 2 cột (`.cot-bai`):** CSS Grid tỉ lệ `2fr 1fr`, `gap: 24px`.
- **Drop Cap đoạn 1:** `.cot-bai p:first-of-type::first-letter` phóng to chữ cái đầu `M` cỡ `3rem`, màu `#E65100`.
- **Hình ảnh cột phải:** `images/Diendien.jpg`, bo góc `8px`, `width: 100%; height: auto;`.
- **Hộp phụ “Hương vị miền Nam” (`<aside>`):** viền `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề xanh in nghiêng, danh sách 7 đặc sản chia thành 2 cột bằng `columns: 2`.
- **JavaScript thuần (`js/script.js`):**
  - Nhấn vào ảnh để mở **lightbox** phóng to (hỗ trợ đóng bằng nút `×`, nhấn nền mờ hoặc phím `Esc`).
  - Nhấn vào từng món đặc sản trong hộp *Hương vị miền Nam* (hoặc nhấn `Enter`/`Space`) để xem mô tả ngắn.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** có cả `ex18/README.md` và cập nhật `README.md` ở gốc repository với đầy đủ giới thiệu, cấu trúc, hướng dẫn chạy, công nghệ và thông tin sinh viên.
2. **Chia nhỏ lịch sử commit rõ ràng:** dùng chuẩn *Conventional Commits* (`feat(ex18):`, `style(ex18):`, `docs(ex18):`, `docs:`) theo từng bước thêm ảnh, HTML, CSS, JS và tài liệu.
3. **Thiết kế Responsive hoàn chỉnh:** thêm `@media (max-width: 600px)` để bố cục 2 cột (`.cot-bai`) và danh sách 2 cột (`aside ul`) tự chuyển thành 1 cột trên điện thoại, ảnh đặt `display: block; float: none; width: 100%; height: auto;` tránh tràn màn hình.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex18/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive trên di động.

## Hình ảnh kết quả

### Ảnh minh họa bài viết (`images/Diendien.jpg`)

![Bông điên điển mùa nước nổi](images/Diendien.jpg)
