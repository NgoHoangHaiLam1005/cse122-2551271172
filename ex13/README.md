# Bài 13 – Đồng hồ số điện tử thời gian thực (`setInterval`)

Trang web hiển thị **đồng hồ điện tử LED 7 thanh thời gian thực** theo định dạng `hh:mm:ss` bằng các tệp ảnh GIF (`00.gif`–`09.gif` và `haicham.gif` nhấp nháy), kết hợp hộp lời chào tự động thay đổi theo giờ hiện hành của hệ thống (*Chào buổi sáng!*, *Chào buổi chiều!*, *Chào buổi tối!*).

## Thông tin sinh viên

- **Họ và tên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **GitHub:** [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)

## Cấu trúc thư mục

```text
ex13/
├── index.html                  # Trang chính: Đồng hồ LED và lời chào theo giờ
├── README.md                   # Tài liệu mô tả bài tập, kỹ thuật và kết quả
├── css/
│   └── style.css               # Định dạng khung đồng hồ, lời chào và responsive <= 600px
├── js/
│   └── script.js               # Tách chữ số bằng Math.floor(n/10), n%10 và setInterval(capNhat, 1000)
└── images/
    ├── 00.gif – 09.gif         # Bộ ảnh chữ số LED 7 thanh (0 đến 9)
    ├── haicham.gif             # Ảnh dấu hai chấm nhấp nháy (animated GIF)
    ├── ex13-desktop.png        # Ảnh chụp kết quả trên desktop (1280px)
    └── ex13-mobile.png         # Ảnh chụp kết quả trên di động (375px)
```

## Đặc tả giao diện & Kỹ thuật sử dụng

1. **Khung đồng hồ LED (`<div class="dong-ho" id="dong-ho">`):**
   - Nền đen `#000000`, bo góc `8px`, căn chỉnh bằng `display: flex; align-items: center; padding: 10px 14px;`.
   - Hiển thị 8 thẻ `<img>` (6 chữ số Giờ – Phút – Giây từ `00.gif` đến `09.gif` và 2 dấu hai chấm nhấp nháy `haicham.gif`), chiều cao `52px` trên desktop.
2. **Hộp lời chào (`<div class="chao" id="loi-chao">`):**
   - Nền trắng `#FFFFFF`, chữ màu đỏ `#C62828`, `font-style: italic; font-size: 22px; padding: 10px 24px;`.
   - Hiển thị *"Chào buổi sáng!"* (`< 12h`), *"Chào buổi chiều!"* (`12h–17h`) hoặc *"Chào buổi tối!"* (`>= 18h`).
3. **Xử lý thời gian thực bằng JavaScript (`js/script.js`):**
   - Tách chữ số hàng chục bằng `Math.floor(n / 10)` và hàng đơn vị bằng `n % 10` để ánh xạ sang `images/00.gif`–`images/09.gif`.
   - Gọi `capNhat()` ngay khi tải trang và lặp lại mỗi giây bằng `setInterval(capNhat, 1000)`.

## Khắc phục lỗi từ các bài trước

1. **Bổ sung đầy đủ `README.md`:** tạo `ex13/README.md` (đầy đủ mô tả, cấu trúc thư mục, thông số kỹ thuật, hướng dẫn chạy, thông tin sinh viên và ảnh chụp kết quả) và cập nhật `README.md` ở gốc repository.
2. **Chia nhỏ lịch sử commit rõ ràng:** tách riêng từng bước phát triển theo chuẩn *Conventional Commits* (`feat(ex13):`, `style(ex13):`, `docs(ex13):`, `docs:`) cho tài nguyên ảnh GIF, mã nguồn HTML/JS, CSS responsive, ảnh chụp kết quả và tài liệu.
3. **Thiết kế Responsive trên di động (`≤ 600px`):** bổ sung `@media (max-width: 600px)` trong `css/style.css` để thu gọn chiều cao ảnh chữ số xuống `36px`, điều chỉnh kích thước hộp lời chào (`font-size: 18px; width: 100%; max-width: 300px;`), đảm bảo không tràn ngang trên màn hình `375px`.

## Hướng dẫn chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp tệp `ex13/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.
3. Quan sát đồng hồ tự động nhảy từng giây cùng dấu hai chấm nhấp nháy, và thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive.

## Công nghệ sử dụng

- **HTML5:** cấu trúc ngữ nghĩa (`<main>`, `lang="vi"`, `meta viewport`, `aria-live="polite"`).
- **CSS3:** Flexbox căn giữa toàn trang, bo góc, đổ bóng và `@media (max-width: 600px)` responsive.
- **JavaScript (ES6):** `Date`, `Math.floor(n / 10)`, `n % 10`, `setInterval(capNhat, 1000)` và thao tác DOM.
- **GIF Assets:** bộ ảnh LED 7 thanh `00.gif`–`09.gif` và `haicham.gif` nhấp nháy 2 khung hình.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (1280px)

![Kết quả Bài 13 trên desktop](images/ex13-desktop.png)

### Giao diện di động (375px)

![Kết quả Bài 13 trên di động](images/ex13-mobile.png)
