# Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Trang web hiển thị **Bảng giá khoá học** gồm 3 gói dịch vụ (*Starter*, *Pro*, *Team*) trên lưới 3 cột bằng CSS Grid, làm nổi bật gói phổ biến ở giữa (`.plan.hot`), căn thẳng hàng các nút hành động ở đáy thẻ bằng Flexbox và tự động chuyển thành 1 cột trên màn hình nhỏ theo yêu cầu học phần **CSE122 – Lập trình web**.

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex24/
├── index.html          # Trang chính hiển thị bảng giá 3 gói khoá học
├── README.md           # Tài liệu mô tả bài tập
└── css/
    └── style.css       # CSS thuần: Grid 3 cột, Flexbox dọc, nổi bật .plan.hot & responsive
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Lưới 3 gói dịch vụ (`.pricing-grid`):**
   - Sử dụng CSS Grid (`grid-template-columns: repeat(3, 1fr)`, `gap: 20px`, `align-items: stretch`) để các thẻ gói có chiều cao bằng nhau trên desktop.
2. **Thẻ gói chuẩn (`.plan`) & Căn đáy nút (Flexbox dọc):**
   - Nền `#ffffff`, viền `#e2e8f0`, bo góc `14px`, `padding: 26px 22px`, `text-align: center`.
   - Thẻ sử dụng `display: flex; flex-direction: column;` và danh sách quyền lợi `.features` đặt `flex: 1` để nút bấm của cả 3 thẻ luôn nằm thẳng hàng ở đáy dù số lượng quyền lợi khác nhau.
3. **Thẻ gói nổi bật (`.plan.hot` – Pro):**
   - Viền tím chàm `2px solid #4f46e5`, nhấc cao bằng `transform: translateY(-10px)` và đổ bóng `box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22)`.
   - Nút **Đăng ký ngay** (`.btn-primary`) có nền `#4f46e5` và chữ trắng `#ffffff`.
   - Nội dung quyền lợi gói Pro đã cập nhật **Bootstrap 6** theo đề bài mới nhất.
4. **Nhãn gói (`.badge`) & Mức giá (`.plan-price`):**
   - Nhãn gói bo tròn viên thuốc (`border-radius: 999px`), nền `#eef2ff`, chữ `#4338ca`, cỡ `12px`, đậm `700`.
   - Mức giá lớn `.amount` màu `#1e293b`, cỡ `36px`, đậm `800`; đơn vị `.unit` cỡ `14px`, màu `#64748b`.
5. **Tài nguyên hình ảnh:**
   - Không sử dụng ảnh ngoài, chỉ dùng HTML5 và CSS3 thuần (không nạp Bootstrap).

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex24/README.md` (trên 20 dòng gồm giới thiệu bài tập, cấu trúc thư mục, cách chạy, công nghệ sử dụng, thông tin tác giả và đặc tả giao diện) đồng thời cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước theo chuẩn *Conventional Commits* (`feat(ex24):`, `style(ex24):`, `docs(ex24):`, `docs:`) cho HTML, CSS và tài liệu.
3. **Thiết kế Responsive hoàn chỉnh:** bổ sung `@media (max-width: 768px)` (chuyển lưới sang 1 cột `grid-template-columns: 1fr` và bỏ `transform: translateY` của gói Pro) cùng `@media (max-width: 480px)` để hiển thị cân đối trên màn hình điện thoại (`~360px`), không gây tràn ngang.
4. **Chuẩn hóa cấu trúc nộp bài:** dùng đúng tên `index.html`, tách toàn bộ CSS ra `css/style.css` và nạp bằng `<link rel="stylesheet" href="css/style.css">`.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex24/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Thu nhỏ cửa sổ trình duyệt xuống `≤ 768px` và `≤ 480px` để kiểm tra giao diện responsive 1 cột trên máy tính bảng và di động.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<section>`, `<header>`, `<article>`, `<ul>`, `<li>`), `meta viewport`, `lang="vi"`.
- **CSS3:** CSS Grid (`repeat(3, 1fr)`), Flexbox dọc (`flex: 1`), `transform: translateY(-10px)`, `box-shadow`, `@media` query responsive (`768px`, `480px`) và `prefers-reduced-motion`.
