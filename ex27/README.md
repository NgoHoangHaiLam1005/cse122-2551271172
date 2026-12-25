# Bài 27 – Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)

Trang **"Danh lam thắng cảnh"** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới **Card** (`.row.g-7` với `sm:col-6 lg:col-4`), **Accordion** dựng trên `<details>` (`name="ac"`), và **Dialog** (`<dialog class="dialog" id="md">`) cập nhật nội dung động qua sự kiện `show.bs.dialog`, theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex27/
├── index.html                  # Trang chính: Card grid, Accordion (<details>) & Dialog (<dialog>)
├── README.md                   # Tài liệu mô tả bài tập, kỹ thuật và kết quả
├── css/
│   └── style.css               # CSS tùy chỉnh (.card-img-top 175px & @media responsive <= 600px)
└── images/
    ├── 2-son-doong.jpg         # Ảnh Hang Sơn Đoòng
    ├── 5-mekong.jpg            # Ảnh Đồng bằng sông Cửu Long
    ├── 6-phong-nha.jpg         # Ảnh Động Phong Nha
    ├── ex27-desktop.png        # Ảnh chụp kết quả trên desktop (1280px)
    └── ex27-mobile.png         # Ảnh chụp kết quả trên di động (375px)
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Nền trang & Tiêu đề:**
   - Thẻ `<html>` dùng `data-bs-theme="light"`; `<body>` dùng `.bg-1.py-7`, nội dung đặt trong `.container`.
   - Tiêu đề `h2.text-center.fg-danger.mb-7` hiển thị *"Danh lam thắng cảnh"*.
2. **Lưới 3 thẻ địa danh (`.row.g-7`):**
   - Mỗi cột dùng `col-12 sm:col-6 lg:col-4` (1 cột trên điện thoại, 2 cột từ `sm` 576px, 3 cột từ `lg` 1024px).
   - Mỗi thẻ `.card.h-100.shadow-sm` gồm ảnh `.card-img-top` cao `175px` (`object-fit: cover` trong `css/style.css`), phần thân `.card-body` (Flexbox cột ở Bootstrap 6) chứa `h5.card-title`, `p.card-text.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` *"Chi tiết"* gắn `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title` và `data-info`.
3. **Khối Câu hỏi thường gặp (`div.accordion.theme-primary#ac`):**
   - Gồm 2 mục `<details class="accordion-item" name="ac">` có `summary.accordion-header` (kèm `svg.accordion-icon`) và `div.accordion-body`: *"Kinh nghiệm du lịch"* (mặc định `open`) và *"Chi phí dự kiến"*. Nhờ cùng `name="ac"`, trình duyệt tự đóng mục kia khi mở mục này mà không cần JavaScript.
4. **Hộp thoại chi tiết (`<dialog class="dialog" id="md">`):**
   - Gồm `.dialog-header` (`h5.dialog-title#mdTitle` và `.btn-close`), `.dialog-body#mdBody` và `.dialog-footer` (nút `button.btn-solid.theme-secondary` *"Đóng"* với `data-bs-dismiss="dialog"`).
   - Trong `<script type="module">`, lắng nghe sự kiện `show.bs.dialog` trên `#md` để đọc `data-title` và `data-info` từ `event.relatedTarget` và cập nhật vào `#mdTitle` và `#mdBody`.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex27/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, hướng dẫn chạy, công nghệ sử dụng, thông tin tác giả và ảnh chụp màn hình kết quả) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`chore(ex27):`, `feat(ex27):`, `style(ex27):`, `docs(ex27):`, `docs:`) cho hình ảnh, HTML/JS, CSS, ảnh chụp kết quả và tài liệu.
3. **Thiết kế Responsive trên di động:** bổ sung `@media (max-width: 600px)` trong `css/style.css` để ảnh thẻ tự co giãn theo tỉ lệ `16 / 10` (`width: 100%; height: auto;`) và hộp thoại `<dialog>` vừa khít màn hình nhỏ (`≤ 600px`), không gây tràn ngang.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex27/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Nhấn **Chi tiết** trên từng thẻ địa danh để mở hộp thoại `<dialog>` hiển thị lịch trình & giá vé; nhấn **Đóng** hoặc phím `Esc` để đóng.
4. Nhấn tiêu đề các mục trong khối **Câu hỏi thường gặp** để kiểm tra hiệu ứng Accordion và thu nhỏ cửa sổ xuống `≤ 600px` để kiểm tra giao diện responsive.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<article>`, `<details>`, `<summary>`, `<dialog>`), `meta viewport`, `lang="vi"`.
- **Bootstrap 6 (`6.0.0-alpha.2`):** lưới `.row.g-7` (`sm:col-6`, `lg:col-4`), `.card`, `.accordion` trên `<details>`, `.dialog`, `.btn-solid.theme-danger`, `.fg-3`, `.fg-danger`.
- **CSS3:** `.card-img-top` (`height: 175px; object-fit: cover;`) và `@media (max-width: 600px)` responsive.
- **JavaScript (ES Module):** lắng nghe `show.bs.dialog` và đọc `event.relatedTarget` để cập nhật nội dung `#mdTitle` / `#mdBody`.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (1280px)

![Kết quả Bài 27 trên desktop](images/ex27-desktop.png)

### Giao diện di động (375px)

![Kết quả Bài 27 trên di động](images/ex27-mobile.png)
