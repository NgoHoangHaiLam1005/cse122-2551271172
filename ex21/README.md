# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Trang web cổng thông tin **Hệ thống bài tập Lập trình Web** được xây dựng hoàn toàn bằng **CSS Grid (`grid-template-areas`)** nhằm thay thế thẻ `<frameset>` lỗi thời theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex21/
├── index.html            # Trang chính của bài (chuẩn hóa từ bai21.html)
├── README.md             # Tài liệu mô tả bài tập
├── css/
│   └── style.css         # Toàn bộ CSS Grid 4 vùng & responsive @media
└── images/
    ├── LogoTT.gif        # Logo Trung tâm Tin học
    ├── Nen_banner.jpg    # Ảnh nền cho vùng Banner
    ├── Qcao01.gif        # Ảnh quảng cáo 1 (HTML5 & CSS3)
    └── Qcao02.gif        # Ảnh quảng cáo 2 (JavaScript)
```

## Đặc tả giao diện & Kỹ thuật sử dụng

- **Bố cục CSS Grid 4 vùng (`.portal-grid`):**
  ```css
  grid-template-columns: 200px 1fr 200px;
  grid-template-areas:
    "banner banner banner"
    "menu   main   qc";
  ```
- **Vùng 1 – Banner (`grid-area: banner`):** kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, bên trái là `images/LogoTT.gif`, bên cạnh là tiêu đề **“Hệ thống bài tập Lập trình Web”**.
- **Vùng 2 – Menu dọc bên trái (`grid-area: menu`, rộng `200px`):** nền chuyển sắc đỏ `#C62828` → `#8E0000`, gồm 4 liên kết:
  1. `Ngôn ngữ HTML`
  2. `Ngôn ngữ JavaScript`
  3. `Các đối tượng trong JavaScript`
  4. `CSS và bố cục hiện đại`
- **Vùng 3 – Nội dung chính (`grid-area: main`):** tiêu đề **“Bài tập HTML cơ bản”**, thanh chủ đề màu vàng (`• Đảo chuỗi • Phân tích chuỗi • Tìm và thay thế`) và khung nội dung minh họa **“Trung Tâm Tin học – ĐH KHTN / Chào mừng các bạn đến với ngôn ngữ HTML”**.
- **Vùng 4 – Quảng cáo bên phải (`grid-area: qc`):** hiển thị 2 ảnh quảng cáo `images/Qcao01.gif` và `images/Qcao02.gif`.
- **Thiết kế Responsive (`@media`):**
  - `@media (max-width: 768px)`: gộp `grid-template-areas` về **1 cột** (`"banner" "menu" "main" "qc"`), menu chia 2 cột dễ bấm, 2 quảng cáo xếp ngang cân đối.
  - `@media (max-width: 600px)`: banner căn giữa gọn gàng, menu và quảng cáo xếp dọc toàn màn hình; mọi ảnh dùng `max-width: 100%; height: auto; display: block;` để không tràn trên điện thoại (~360px).

## Khắc phục lỗi từ các bài trước

1. **Chuẩn hóa cấu trúc nộp bài & đường dẫn tương đối:** sử dụng đúng tên `index.html` (thay vì `bai21.html`), tách riêng `css/style.css` và lưu toàn bộ ảnh trong `images/` gọi bằng đường dẫn tương đối.
2. **Bổ sung đầy đủ `README.md`:** tạo `ex21/README.md` (chi tiết đặc tả, cấu trúc, cách chạy, công nghệ, thông tin tác giả, ảnh minh họa) và cập nhật `README.md` ở gốc repository.
3. **Chia nhỏ lịch sử commit rõ ràng:** dùng tiền tố *Conventional Commits* (`feat(ex21):`, `style(ex21):`, `docs(ex21):`, `docs:`) theo từng bước thêm ảnh, HTML, CSS và tài liệu.
4. **Responsive hoàn chỉnh & ảnh co giãn linh hoạt:** thêm `@media` query gộp bố cục về 1 cột trên thiết bị di động và bỏ hoàn toàn kích thước cố định gây tràn màn hình.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex21/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Thu nhỏ cửa sổ trình duyệt xuống `≤ 768px` và `≤ 600px` để kiểm tra giao diện responsive 1 cột.

## Hình ảnh tài nguyên

| Banner | Logo | Quảng cáo 1 | Quảng cáo 2 |
| :---: | :---: | :---: | :---: |
| ![Nen_banner](images/Nen_banner.jpg) | ![LogoTT](images/LogoTT.gif) | ![Qcao01](images/Qcao01.gif) | ![Qcao02](images/Qcao02.gif) |
