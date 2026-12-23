# Bài 19 – Mũi Né – Huyền bí và quyến rũ

Trang web giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** (Phan Thiết, Bình Thuận) theo yêu cầu thực hành học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex19/
├── index.html          # Trang chính của bài
├── README.md           # Tài liệu mô tả bài tập
├── css/
│   └── style.css       # Toàn bộ định dạng CSS3 và responsive
└── images/
    └── muine.jpg       # Hình ảnh đồi cát Mũi Né
```

## Đặc tả giao diện & Kỹ thuật sử dụng

- **HTML5 ngữ nghĩa:** `<main>`, `<article>`, `<figure>`, `<section>`, `<h1>`, `<p>`, `<strong>`, `lang="vi"`, `meta viewport`.
- **Bố cục 2 cột (`.khung-bai`):** CSS Grid tỉ lệ `300px 1fr`, `gap: 28px`, căn đầu dòng.
- **Cột trái (`.cot-trai`):** ảnh đồi cát `images/muine.jpg` bo góc `8px`, có bóng đổ (`box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18)`).
- **Tiêu đề cột phải (`.tieu-de`):** “Mũi Né – Huyền bí và quyến rũ”, màu vàng đồng `#C9A227`, cỡ `28px`, hiệu ứng bóng đổ kép (`text-shadow`).
- **Khung nội dung (`.khung-noi-dung`):** viền nét đứt màu cam `2px dashed #E07B00`, bo góc `8px`, gồm 2 đoạn văn giới thiệu Phan Thiết và Hòn Rơm.
- **Tô nổi bật từ khóa địa danh (`.dia-danh`):** in đậm màu đỏ `#C62828` cho các địa danh **Phan Thiết** và **Hòn Rơm**.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** có cả `ex19/README.md` và cập nhật `README.md` ở gốc repository gồm giới thiệu bài tập, cấu trúc thư mục, hướng dẫn chạy, công nghệ sử dụng, thông tin tác giả và ảnh minh họa.
2. **Chia nhỏ lịch sử commit rõ ràng:** dùng tiền tố *Conventional Commits* (`feat(ex19):`, `style(ex19):`, `docs(ex19):`, `docs:`) theo từng bước thêm ảnh, viết HTML, CSS và tài liệu.
3. **Thiết kế Responsive hoàn chỉnh:** thêm `@media (max-width: 600px)` để bố cục 2 cột tự chuyển về 1 cột và ảnh hiển thị linh hoạt (`display: block; float: none; width: 100%; height: auto; margin: 0 0 16px 0;`), tránh tràn màn hình điện thoại.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex19/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive trên di động.

## Hình ảnh minh họa

![Đồi cát Mũi Né](images/muine.jpg)
