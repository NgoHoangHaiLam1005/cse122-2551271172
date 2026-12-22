"use strict";

const formViecEl = document.getElementById("form-viec");
const nhapViecEl = document.getElementById("nhap-viec");
const danhSachEl = document.getElementById("danh-sach-viec");
const chanTrangEl = document.getElementById("chan-trang");

/**
 * Mảng lưu trạng thái danh sách công việc hiện tại.
 */
let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
  { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
  { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
];

let maTiepTheo = 4;

/**
 * Cập nhật dòng thống kê số công việc chưa hoàn thành ở chân danh sách.
 */
function capNhatThongKe() {
  const soViecChuaXong = danhSachViec.filter((viec) => !viec.hoanThanh).length;
  chanTrangEl.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

/**
 * Tạo phần tử <li> đại diện cho một công việc.
 */
function taoMucCongViec(viec) {
  const mucEl = document.createElement("li");
  mucEl.dataset.id = String(viec.id);
  mucEl.tabIndex = 0;
  mucEl.setAttribute("role", "checkbox");
  mucEl.setAttribute("aria-checked", String(viec.hoanThanh));
  if (viec.hoanThanh) {
    mucEl.classList.add("done");
  }

  const oKiemEl = document.createElement("span");
  oKiemEl.className = "o-kiem";
  oKiemEl.setAttribute("aria-hidden", "true");

  const tenViecEl = document.createElement("span");
  tenViecEl.className = "ten-viec";
  tenViecEl.textContent = viec.ten;

  const nutXoaEl = document.createElement("button");
  nutXoaEl.type = "button";
  nutXoaEl.className = "nut-xoa";
  nutXoaEl.textContent = "Xoá";
  nutXoaEl.setAttribute("aria-label", `Xoá công việc ${viec.ten}`);

  mucEl.append(oKiemEl, tenViecEl, nutXoaEl);
  return mucEl;
}

/**
 * Vẽ lại toàn bộ danh sách công việc và cập nhật phần thống kê.
 */
function renderDanhSach() {
  danhSachEl.textContent = "";

  if (danhSachViec.length === 0) {
    const trongEl = document.createElement("li");
    trongEl.className = "trang-thai-trong";
    trongEl.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên!";
    danhSachEl.appendChild(trongEl);
    capNhatThongKe();
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const viec of danhSachViec) {
    fragment.appendChild(taoMucCongViec(viec));
  }
  danhSachEl.appendChild(fragment);
  capNhatThongKe();
}

/**
 * Thêm một công việc mới vào danh sách nếu nội dung hợp lệ.
 */
function themViec(tenMoi) {
  const tenSach = tenMoi.trim();
  if (!tenSach) {
    nhapViecEl.focus();
    return;
  }

  danhSachViec.push({
    id: maTiepTheo,
    ten: tenSach,
    hoanThanh: false
  });
  maTiepTheo += 1;

  nhapViecEl.value = "";
  nhapViecEl.focus();
  renderDanhSach();
}

/**
 * Đảo trạng thái hoàn thành của công việc theo id.
 */
function doiTrangThaiViec(id) {
  danhSachViec = danhSachViec.map((viec) => (
    viec.id === id ? { ...viec, hoanThanh: !viec.hoanThanh } : viec
  ));
  renderDanhSach();
}

/**
 * Xóa công việc khỏi danh sách theo id.
 */
function xoaViec(id) {
  danhSachViec = danhSachViec.filter((viec) => viec.id !== id);
  renderDanhSach();
}

formViecEl.addEventListener("submit", (event) => {
  event.preventDefault();
  themViec(nhapViecEl.value);
});

danhSachEl.addEventListener("click", (event) => {
  const nutXoaEl = event.target.closest(".nut-xoa");
  const mucEl = event.target.closest("li[data-id]");
  if (!mucEl) {
    return;
  }

  const id = Number(mucEl.dataset.id);
  if (nutXoaEl) {
    xoaViec(id);
    return;
  }

  doiTrangThaiViec(id);
});

danhSachEl.addEventListener("keydown", (event) => {
  if (event.target.closest(".nut-xoa")) {
    return;
  }
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  const mucEl = event.target.closest("li[data-id]");
  if (!mucEl) {
    return;
  }

  event.preventDefault();
  doiTrangThaiViec(Number(mucEl.dataset.id));
});

renderDanhSach();
