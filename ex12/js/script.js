"use strict";

const TEN_THU = [
    "Chủ Nhật",
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy"
];

const ketQua = {
    nam: document.getElementById("nam"),
    thang: document.getElementById("thang"),
    ngay: document.getElementById("ngay"),
    thu: document.getElementById("thu")
};

const cacONhap = {
    ngay: document.getElementById("nhap-ngay"),
    thang: document.getElementById("nhap-thang"),
    nam: document.getElementById("nhap-nam")
};

const formLich = document.getElementById("form-lich");
const loiChao = document.getElementById("loi-chao");
const thongBao = document.getElementById("thong-bao");

function docSo(chuoi) {
    const giaTri = String(chuoi).trim();
    if (!/^\d+$/.test(giaTri)) {
        return NaN;
    }
    return Number(giaTri);
}

function taoNgayHopLe(ngay, thang, nam) {
    if (![ngay, thang, nam].every(Number.isInteger)) {
        return null;
    }
    if (nam < 1 || nam > 9999 || thang < 1 || thang > 12 || ngay < 1 || ngay > 31) {
        return null;
    }

    const moc = new Date(0);
    moc.setHours(0, 0, 0, 0);
    moc.setFullYear(nam, thang - 1, ngay);

    const dungNgay = moc.getFullYear() === nam
        && moc.getMonth() === thang - 1
        && moc.getDate() === ngay;

    return dungNgay ? moc : null;
}

function capNhatLich(ngay, thang, nam) {
    const moc = taoNgayHopLe(ngay, thang, nam);
    if (!moc) {
        return false;
    }

    ketQua.nam.textContent = String(nam);
    ketQua.thang.textContent = "Tháng " + thang;
    ketQua.ngay.textContent = String(ngay);
    ketQua.thu.textContent = TEN_THU[moc.getDay()];
    return true;
}

function capNhatLoiChao() {
    const gio = new Date().getHours();
    let noiDung = "Chào buổi tối!";

    if (gio < 12) {
        noiDung = "Chào buổi sáng!";
    } else if (gio < 18) {
        noiDung = "Chào buổi chiều!";
    }

    loiChao.textContent = noiDung;
}

function hienThongBao(noiDung) {
    thongBao.textContent = noiDung;
    thongBao.hidden = noiDung === "";
}

function inLichTheoForm() {
    const ngay = docSo(cacONhap.ngay.value);
    const thang = docSo(cacONhap.thang.value);
    const nam = docSo(cacONhap.nam.value);

    if (!capNhatLich(ngay, thang, nam)) {
        hienThongBao("Ngày không hợp lệ. Vui lòng nhập đúng ngày, tháng, năm.");
        return;
    }

    hienThongBao("");
}

formLich.addEventListener("submit", function (suKien) {
    suKien.preventDefault();
    inLichTheoForm();
});

capNhatLoiChao();
inLichTheoForm();
