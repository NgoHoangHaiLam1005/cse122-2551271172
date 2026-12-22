# ex16 – Danh sách việc cần làm (To-do App)

## Thông tin bài tập

- **Sinh viên:** Ngô Hoàng Hải Lâm
- **MSSV:** 2551271172
- **Lớp:** CSE.TLU
- **Học phần:** CSE122 – Lập trình web (Chương 2: Lập trình tương tác với JavaScript)
- **Bài:** Bài 16 – Ứng dụng Danh sách việc cần làm (To-do App)

## Giới thiệu

Bài tập `ex16` xây dựng ứng dụng **Danh sách việc cần làm (To-do App)** bằng HTML5, CSS3 và JavaScript thuần (không sử dụng ảnh ngoài):

- Phần đầu (`<header>`) nền tím đậm `#6d28d9`, chữ trắng, gồm tiêu đề **“Danh sách việc cần làm”** và mô tả phụ.
- Thanh nhập công việc mới (`<form class="thanh-nhap">`) gồm ô `<input>` co giãn (`flex: 1`) và nút **“Thêm”** (`#6d28d9`), hỗ trợ cả nhấn nút bấm lẫn phím `Enter`.
- Danh sách công việc (`<ul>`) hiển thị từng mục `<li>` với ô đánh dấu vuông bo góc (`.o-kiem`), tên công việc (`.ten-viec`) và nút **“Xoá”** (`.nut-xoa`).
- Khi bấm vào dòng công việc hoặc ô vuông `.o-kiem`, trạng thái hoàn thành được bật/tắt (`.done`): ô vuông tô tím `#6d28d9`, chữ gạch ngang (`line-through`) và chuyển màu xám `#9ca3af`.
- Chân danh sách (`.chan-trang`) tự động cập nhật thống kê **“Còn X việc chưa hoàn thành”** sau mỗi thao tác thêm, xóa hoặc đánh dấu.
- Giao diện responsive có `@media` query cho màn hình nhỏ (`≤ 600px` và `≤ 380px`), không bị tràn ngang.

## Cấu trúc thư mục

```text
ex16/
├── index.html             # Cấu trúc HTML5 chính của ứng dụng To-do
├── css/
│   └── style.css          # Định dạng giao diện, trạng thái .done và responsive
├── js/
│   └── script.js          # Quản lý mảng trạng thái, DOM và sự kiện người dùng
├── images/
│   ├── ex16-desktop.png   # Ảnh chụp giao diện desktop (1280px)
│   └── ex16-mobile.png    # Ảnh chụp giao diện màn hình nhỏ (390px)
└── README.md              # Tài liệu mô tả bài tập ex16
```

## Thông số thiết kế chính

| Thành phần giao diện | Thẻ HTML5 / Selector | Mã màu & Kích thước | Kỹ thuật định dạng & Ghi chú |
| --- | --- | --- | --- |
| Khung ứng dụng | `<article class="ung-dung">` | Rộng tối đa `600px`, nền `#FFFFFF`, bo góc `12px` | `overflow: hidden; box-shadow: 0 14px 34px rgba(0, 0, 0, 0.1);` |
| Thanh tiêu đề | `<header>` | Nền `#6d28d9`, chữ `#FFFFFF` | `padding: 18px 24px;` |
| Thanh nhập liệu | `<form class="thanh-nhap">` | Ô `input` `flex: 1`, nút `#6d28d9` | Dùng `<form>` để hỗ trợ tự động cả phím `Enter` và nút bấm |
| Mỗi mục công việc | `li` / `li.done` | Viền dưới `1px dashed #ede9fe` | Khi có `.done`: `.o-kiem` tô nền `#6d28d9`, `.ten-viec` có `text-decoration: line-through; color: #9ca3af;` |
| Nút Xoá | `<button class="nut-xoa">` | Nền `#fde2e2`, chữ `#b91c1c` | `border-radius: 6px; padding: 5px 12px;` |
| Chân danh sách | `<footer class="chan-trang">` | Chữ xám `#6b7280`, cỡ `14px` | Tự động hiển thị `Còn X việc chưa hoàn thành` |

## Chức năng JavaScript

- `themViec()`: kiểm tra chuỗi rỗng (`trim()`), thêm công việc mới vào mảng `danhSachViec`, xóa trắng ô nhập và focus lại.
- `doiTrangThaiViec(id)`: đảo trạng thái `hoanThanh` của công việc theo `id` khi bấm vào dòng `<li>` hoặc ô vuông `.o-kiem`.
- `xoaViec(id)`: xóa phần tử khỏi mảng `danhSachViec` khi bấm nút **“Xoá”**.
- `capNhatThongKe()`: đếm số công việc chưa hoàn thành và cập nhật dòng thống kê ở `.chan-trang`.
- `renderDanhSach()`: tạo DOM an toàn bằng `createElement` + `textContent` và `DocumentFragment`.
- Hỗ trợ thao tác bàn phím (`Enter` / `Space` trên từng mục công việc) và trạng thái danh sách rỗng.

## Responsive

- Sử dụng `width: 100%; max-width: 600px;` trên `.ung-dung` kết hợp `@media (max-width: 600px)` (giảm padding và cỡ chữ cho điện thoại) và `@media (max-width: 380px)` (chuyển thanh nhập sang xếp dọc).
- Đã kiểm tra trên các khung nhìn `1280px`, `390px` và `320px`: không xảy ra tràn ngang.

## Công nghệ sử dụng

- **HTML5:** thẻ ngữ nghĩa (`<main>`, `<article>`, `<header>`, `<form>`, `<ul>`, `<li>`, `<footer>`), `meta charset="UTF-8"`, `meta viewport`, `lang="vi"`.
- **CSS3:** biến CSS (`:root`), Flexbox, `box-shadow`, `transition`, `@media` query responsive.
- **JavaScript thuần:** quản lý mảng trạng thái, thao tác DOM, lắng nghe sự kiện `submit`, `click` (event delegation) và `keydown`.

## Cách chạy

1. Clone repository về máy:

   ```bash
   git clone https://github.com/NgoHoangHaiLam1005/cse122-2551271172.git
   ```

2. Mở trực tiếp `ex16/index.html` bằng trình duyệt web, hoặc mở bằng **Live Server** trong VS Code.
3. Nhập tên công việc rồi nhấn **Thêm** (hoặc phím `Enter`), bấm vào dòng công việc để đánh dấu hoàn thành, bấm **Xoá** để xóa.
4. Thu nhỏ cửa sổ trình duyệt xuống `≤ 600px` để kiểm tra giao diện responsive.

## Ảnh chụp màn hình kết quả

### Giao diện desktop (1280px)

![Giao diện ex16 trên desktop](images/ex16-desktop.png)

### Giao diện màn hình nhỏ (390px)

![Giao diện ex16 trên màn hình nhỏ](images/ex16-mobile.png)

## Tác giả

- **Ngô Hoàng Hải Lâm** – MSSV `2551271172` – Lớp `CSE.TLU`
- GitHub: [NgoHoangHaiLam1005](https://github.com/NgoHoangHaiLam1005)
