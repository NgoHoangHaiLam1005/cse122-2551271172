const formDangKy = document.getElementById("form-dk");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const hopKetQua = document.getElementById("ket-qua");

const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function datTrangThai(input, tbEl, hopLe, thongDiep) {
  input.classList.remove("ok", "loi");
  tbEl.classList.remove("ok", "loi");

  if (hopLe) {
    input.classList.add("ok");
    input.setAttribute("aria-invalid", "false");
    tbEl.classList.add("ok");
    tbEl.textContent = "✓ Hợp lệ";
  } else {
    input.classList.add("loi");
    input.setAttribute("aria-invalid", "true");
    tbEl.classList.add("loi");
    tbEl.textContent = `✗ ${thongDiep}`;
  }
}

function kiemTraHoTen() {
  const giaTri = oHoTen.value.trim();

  if (giaTri === "") {
    datTrangThai(oHoTen, tbHoTen, false, "Họ và tên không được để trống");
    return false;
  }

  if (giaTri.length < 2) {
    datTrangThai(oHoTen, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
    return false;
  }

  datTrangThai(oHoTen, tbHoTen, true);
  return true;
}

function kiemTraEmail() {
  const giaTri = oEmail.value.trim();

  if (giaTri === "") {
    datTrangThai(oEmail, tbEmail, false, "Email không được để trống");
    return false;
  }

  if (!giaTri.includes("@")) {
    datTrangThai(oEmail, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
    return false;
  }

  const phan = giaTri.split("@");
  if (phan.length !== 2 || phan[0].length === 0) {
    datTrangThai(oEmail, tbEmail, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
    return false;
  }

  if (phan[1].length === 0 || !phan[1].includes(".")) {
    datTrangThai(oEmail, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    return false;
  }

  if (!regexEmail.test(giaTri)) {
    datTrangThai(oEmail, tbEmail, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
    return false;
  }

  datTrangThai(oEmail, tbEmail, true);
  return true;
}

function kiemTraMatKhau() {
  const giaTri = oMatKhau.value;

  if (giaTri.length === 0) {
    datTrangThai(oMatKhau, tbMatKhau, false, "Mật khẩu không được để trống");
    return false;
  }

  if (giaTri.length < 6) {
    datTrangThai(oMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }

  datTrangThai(oMatKhau, tbMatKhau, true);
  return true;
}

function kiemTraXacNhan() {
  const giaTri = oXacNhan.value;

  if (giaTri.length === 0) {
    datTrangThai(oXacNhan, tbXacNhan, false, "Xác nhận mật khẩu không được để trống");
    return false;
  }

  if (giaTri !== oMatKhau.value) {
    datTrangThai(oXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    return false;
  }

  datTrangThai(oXacNhan, tbXacNhan, true);
  return true;
}

function anKetQua() {
  hopKetQua.hidden = true;
  hopKetQua.textContent = "";
}

oHoTen.addEventListener("input", () => {
  anKetQua();
  kiemTraHoTen();
});

oEmail.addEventListener("input", () => {
  anKetQua();
  kiemTraEmail();
});

oMatKhau.addEventListener("input", () => {
  anKetQua();
  kiemTraMatKhau();
  if (oXacNhan.value.length > 0 || oXacNhan.classList.contains("loi") || oXacNhan.classList.contains("ok")) {
    kiemTraXacNhan();
  }
});

oXacNhan.addEventListener("input", () => {
  anKetQua();
  kiemTraXacNhan();
});

formDangKy.addEventListener("submit", (event) => {
  event.preventDefault();

  const okHoTen = kiemTraHoTen();
  const okEmail = kiemTraEmail();
  const okMatKhau = kiemTraMatKhau();
  const okXacNhan = kiemTraXacNhan();

  if (okHoTen && okEmail && okMatKhau && okXacNhan) {
    hopKetQua.hidden = false;
    hopKetQua.textContent = `✓ Đăng ký thành công! Xin chào ${oHoTen.value.trim()}.`;
    return;
  }

  anKetQua();

  const oLoiDauTien = [
    [okHoTen, oHoTen],
    [okEmail, oEmail],
    [okMatKhau, oMatKhau],
    [okXacNhan, oXacNhan],
  ].find(([hopLe]) => !hopLe);

  if (oLoiDauTien) {
    oLoiDauTien[1].focus();
  }
});
