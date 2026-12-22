"use strict";

const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.querySelector(".ban-phim");

const TOAN_TU_HIEN_THI = new Set(["+", "−", "×", "÷", "%"]);
const DO_UU_TIEN = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "mod": 2,
  "u-": 3,
  "u+": 3
};

let bieuThuc = "";
let daTinhKetQua = false;
let ketQuaGanNhat = "0";

/**
 * Chuẩn hóa chuỗi hiển thị thành ký tự toán học chuẩn trước khi tách token.
 */
function chuanHoaBieuThuc(chuoi) {
  return chuoi
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\s+/g, "");
}

/**
 * Tách biểu thức thành danh sách token (số, toán tử, dấu ngoặc) an toàn.
 */
function tachToken(chuoi) {
  const tokens = [];
  let i = 0;

  while (i < chuoi.length) {
    const kyTu = chuoi[i];

    if (/\d|\./.test(kyTu)) {
      let soChuoi = "";
      let demCham = 0;
      while (i < chuoi.length && /[\d.]/.test(chuoi[i])) {
        if (chuoi[i] === ".") {
          demCham += 1;
          if (demCham > 1) {
            throw new Error("Số thập phân không hợp lệ");
          }
        }
        soChuoi += chuoi[i];
        i += 1;
      }
      if ((chuoi[i] === "e" || chuoi[i] === "E") && /[+-]?\d/.test(chuoi.slice(i + 1))) {
        soChuoi += chuoi[i];
        i += 1;
        if (chuoi[i] === "+" || chuoi[i] === "-") {
          soChuoi += chuoi[i];
          i += 1;
        }
        while (i < chuoi.length && /\d/.test(chuoi[i])) {
          soChuoi += chuoi[i];
          i += 1;
        }
      }
      if (soChuoi === ".") {
        throw new Error("Số không hợp lệ");
      }
      const giaTri = Number(soChuoi);
      if (!Number.isFinite(giaTri)) {
        throw new Error("Giá trị vượt giới hạn");
      }
      tokens.push({ loai: "so", giaTri });
      continue;
    }

    if (kyTu === "(" || kyTu === ")") {
      tokens.push({ loai: "ngoac", giaTri: kyTu });
      i += 1;
      continue;
    }

    if (kyTu === "%") {
      const kyTuTiep = chuoi[i + 1];
      const laPhanTram = kyTuTiep === undefined
        || kyTuTiep === ")"
        || "+-*/%".includes(kyTuTiep);

      if (laPhanTram) {
        tokens.push({ loai: "hau-to", giaTri: "%" });
      } else {
        tokens.push({ loai: "toan-tu", giaTri: "mod" });
      }
      i += 1;
      continue;
    }

    if ("+-*/".includes(kyTu)) {
      const truoc = tokens[tokens.length - 1];
      const laToanTuMotNgoi = !truoc
        || truoc.loai === "toan-tu"
        || (truoc.loai === "ngoac" && truoc.giaTri === "(");

      if ((kyTu === "-" || kyTu === "+") && laToanTuMotNgoi) {
        tokens.push({ loai: "toan-tu", giaTri: kyTu === "-" ? "u-" : "u+" });
      } else {
        tokens.push({ loai: "toan-tu", giaTri: kyTu });
      }
      i += 1;
      continue;
    }

    throw new Error("Ký tự không hợp lệ");
  }

  return chenNhanNgam(tokens);
}

/**
 * Chèn phép nhân ngầm cho trường hợp như 2(3) hoặc (2)(3) hoặc 50%(2).
 */
function chenNhanNgam(tokens) {
  const ketQua = [];

  for (let i = 0; i < tokens.length; i += 1) {
    const hienTai = tokens[i];
    const truoc = ketQua[ketQua.length - 1];

    if (truoc) {
      const truocLaGiaTri = truoc.loai === "so"
        || truoc.loai === "hau-to"
        || (truoc.loai === "ngoac" && truoc.giaTri === ")");
      const hienTaiMoGiaTri = hienTai.loai === "so"
        || (hienTai.loai === "ngoac" && hienTai.giaTri === "(");

      if (truocLaGiaTri && hienTaiMoGiaTri) {
        ketQua.push({ loai: "toan-tu", giaTri: "*" });
      }
    }

    ketQua.push(hienTai);
  }

  return ketQua;
}

/**
 * Chuyển danh sách token trung tố sang hậu tố (RPN) bằng thuật toán Shunting-Yard.
 */
function chuyenSangHauTo(tokens) {
  const dauRa = [];
  const nganXep = [];

  for (const token of tokens) {
    if (token.loai === "so") {
      dauRa.push(token);
    } else if (token.loai === "hau-to") {
      dauRa.push(token);
    } else if (token.loai === "toan-tu") {
      const laMotNgoi = token.giaTri === "u-" || token.giaTri === "u+";
      while (nganXep.length > 0) {
        const dinh = nganXep[nganXep.length - 1];
        if (dinh.loai !== "toan-tu") {
          break;
        }
        const uuTienDinh = DO_UU_TIEN[dinh.giaTri];
        const uuTienHienTai = DO_UU_TIEN[token.giaTri];
        if ((laMotNgoi && uuTienDinh > uuTienHienTai)
          || (!laMotNgoi && uuTienDinh >= uuTienHienTai)) {
          dauRa.push(nganXep.pop());
        } else {
          break;
        }
      }
      nganXep.push(token);
    } else if (token.loai === "ngoac" && token.giaTri === "(") {
      nganXep.push(token);
    } else if (token.loai === "ngoac" && token.giaTri === ")") {
      let timThayMoNgoac = false;
      while (nganXep.length > 0) {
        const dinh = nganXep.pop();
        if (dinh.loai === "ngoac" && dinh.giaTri === "(") {
          timThayMoNgoac = true;
          break;
        }
        dauRa.push(dinh);
      }
      if (!timThayMoNgoac) {
        throw new Error("Dấu ngoặc không khớp");
      }
    }
  }

  while (nganXep.length > 0) {
    const dinh = nganXep.pop();
    if (dinh.loai === "ngoac") {
      throw new Error("Dấu ngoặc không khớp");
    }
    dauRa.push(dinh);
  }

  return dauRa;
}

/**
 * Tính giá trị biểu thức hậu tố (RPN) mà không dùng eval().
 */
function tinhHauTo(rpn) {
  const nganXep = [];

  for (const token of rpn) {
    if (token.loai === "so") {
      nganXep.push(token.giaTri);
      continue;
    }

    if (token.loai === "hau-to") {
      if (nganXep.length < 1) {
        throw new Error("Biểu thức không hợp lệ");
      }
      nganXep.push(nganXep.pop() / 100);
      continue;
    }

    if (token.giaTri === "u-" || token.giaTri === "u+") {
      if (nganXep.length < 1) {
        throw new Error("Biểu thức không hợp lệ");
      }
      const a = nganXep.pop();
      nganXep.push(token.giaTri === "u-" ? -a : a);
      continue;
    }

    if (nganXep.length < 2) {
      throw new Error("Biểu thức không hợp lệ");
    }
    const b = nganXep.pop();
    const a = nganXep.pop();

    switch (token.giaTri) {
      case "+":
        nganXep.push(a + b);
        break;
      case "-":
        nganXep.push(a - b);
        break;
      case "*":
        nganXep.push(a * b);
        break;
      case "/":
        if (b === 0) {
          throw new Error("Không thể chia cho 0");
        }
        nganXep.push(a / b);
        break;
      case "mod":
        if (b === 0) {
          throw new Error("Không thể chia lấy dư cho 0");
        }
        nganXep.push(a % b);
        break;
      default:
        throw new Error("Toán tử không hợp lệ");
    }
  }

  if (nganXep.length !== 1) {
    throw new Error("Biểu thức không hợp lệ");
  }

  const ketQua = nganXep[0];
  if (!Number.isFinite(ketQua)) {
    throw new Error("Kết quả vượt giới hạn");
  }

  return ketQua;
}

/**
 * Tính giá trị biểu thức toán học từ chuỗi hiển thị.
 */
function tinhBieuThuc(chuoi) {
  const daChuanHoa = chuanHoaBieuThuc(chuoi);
  if (daChuanHoa === "") {
    return 0;
  }
  const tokens = tachToken(daChuanHoa);
  const rpn = chuyenSangHauTo(tokens);
  return tinhHauTo(rpn);
}

/**
 * Làm tròn sai số dấu phẩy động (ví dụ 0.1 + 0.2 -> 0.3) và định dạng hiển thị.
 */
function dinhDangSo(giaTri) {
  if (Object.is(giaTri, -0) || giaTri === 0) {
    return "0";
  }
  const lamTron = Number(giaTri.toPrecision(12));
  return String(lamTron);
}

/**
 * Tạo chuỗi biểu thức có khoảng trắng dễ đọc trên màn hình dòng trên.
 */
function dinhDangBieuThucHienThi(chuoi) {
  return chuoi
    .replace(/([+−×÷])/g, " $1 ")
    .replace(/\s+/g, " ")
    .trim();
}

function layPhanSoHienTai(chuoi) {
  const khop = chuoi.match(/[\d.]+$/);
  return khop ? khop[0] : "";
}

function capNhatManHinh(loiThongBao = "") {
  phepTinhEl.textContent = dinhDangBieuThucHienThi(bieuThuc);

  if (loiThongBao) {
    ketQuaEl.textContent = loiThongBao;
    ketQuaEl.classList.add("loi");
    return;
  }

  ketQuaEl.classList.remove("loi");
  ketQuaEl.textContent = ketQuaGanNhat;
}

function capNhatXemTruocKetQua() {
  if (bieuThuc === "") {
    ketQuaGanNhat = "0";
    capNhatManHinh();
    return;
  }

  try {
    const giaTri = tinhBieuThuc(bieuThuc);
    ketQuaGanNhat = dinhDangSo(giaTri);
    capNhatManHinh();
  } catch {
    // Giữ kết quả hợp lệ gần nhất khi người dùng đang nhập dở phép tính
    capNhatManHinh();
  }
}

function xoaTatCa() {
  bieuThuc = "";
  ketQuaGanNhat = "0";
  daTinhKetQua = false;
  capNhatManHinh();
}

function xoaKyTuCuoi() {
  if (daTinhKetQua) {
    xoaTatCa();
    return;
  }
  if (bieuThuc.length === 0) {
    return;
  }
  bieuThuc = bieuThuc.slice(0, -1);
  capNhatXemTruocKetQua();
}

function nhapSo(so) {
  if (daTinhKetQua) {
    bieuThuc = "";
    daTinhKetQua = false;
  }

  const phanSo = layPhanSoHienTai(bieuThuc);
  if (so === ".") {
    if (phanSo.includes(".")) {
      return;
    }
    if (phanSo === "") {
      const kyTuCuoi = bieuThuc.slice(-1);
      if (kyTuCuoi === ")" || kyTuCuoi === "%") {
        bieuThuc += "×0.";
      } else {
        bieuThuc += "0.";
      }
      capNhatXemTruocKetQua();
      return;
    }
  }

  if (phanSo === "0" && so !== ".") {
    bieuThuc = bieuThuc.slice(0, -1) + so;
  } else {
    bieuThuc += so;
  }

  capNhatXemTruocKetQua();
}

function nhapToanTu(toanTu) {
  if (daTinhKetQua) {
    bieuThuc = ketQuaGanNhat === "Lỗi" ? "" : ketQuaGanNhat.replace("-", "−");
    daTinhKetQua = false;
  }

  if (bieuThuc === "") {
    if (toanTu === "−") {
      bieuThuc = "−";
      capNhatManHinh();
    }
    return;
  }

  const kyTuCuoi = bieuThuc.slice(-1);

  if (kyTuCuoi === "(") {
    if (toanTu === "−") {
      bieuThuc += "−";
      capNhatManHinh();
    }
    return;
  }

  if (toanTu === "%") {
    if (/\d|\)|%/.test(kyTuCuoi)) {
      bieuThuc += "%";
      capNhatXemTruocKetQua();
    }
    return;
  }

  if (TOAN_TU_HIEN_THI.has(kyTuCuoi) && kyTuCuoi !== "%") {
    // Cho phép giữ dấu âm sau × hoặc ÷ nếu đang ở đầu biểu thức âm
    if (bieuThuc.length === 1 && kyTuCuoi === "−") {
      return;
    }
    bieuThuc = bieuThuc.slice(0, -1) + toanTu;
  } else {
    bieuThuc += toanTu;
  }

  capNhatManHinh();
}

function nhapNgoacThongMinh() {
  if (daTinhKetQua) {
    bieuThuc = "";
    daTinhKetQua = false;
  }

  const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
  const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
  const kyTuCuoi = bieuThuc.slice(-1);

  const coTheDongNgoac = soNgoacMo > soNgoacDong
    && kyTuCuoi !== ""
    && kyTuCuoi !== "("
    && (!TOAN_TU_HIEN_THI.has(kyTuCuoi) || kyTuCuoi === "%");

  if (coTheDongNgoac) {
    bieuThuc += ")";
    capNhatXemTruocKetQua();
    return;
  }

  if (/\d|\)|%/.test(kyTuCuoi)) {
    bieuThuc += "×(";
  } else {
    bieuThuc += "(";
  }
  capNhatManHinh();
}

function nhapNgoacTrucTiep(kyTu) {
  if (daTinhKetQua) {
    bieuThuc = "";
    daTinhKetQua = false;
  }
  bieuThuc += kyTu;
  if (kyTu === ")") {
    capNhatXemTruocKetQua();
  } else {
    capNhatManHinh();
  }
}

function thucHienTinh() {
  if (bieuThuc === "") {
    return;
  }

  try {
    const giaTri = tinhBieuThuc(bieuThuc);
    const ketQuaChuoi = dinhDangSo(giaTri);
    ketQuaGanNhat = ketQuaChuoi;
    daTinhKetQua = true;
    capNhatManHinh();
  } catch (loi) {
    daTinhKetQua = true;
    ketQuaGanNhat = "Lỗi";
    capNhatManHinh(loi.message || "Biểu thức lỗi");
  }
}

banPhimEl.addEventListener("click", function (suKien) {
  const nut = suKien.target.closest("button");
  if (!nut) {
    return;
  }

  const action = nut.dataset.action;
  const value = nut.dataset.value;

  if (action === "clear") {
    xoaTatCa();
  } else if (action === "parens") {
    nhapNgoacThongMinh();
  } else if (action === "equals") {
    thucHienTinh();
  } else if (value) {
    if (/^[\d.]$/.test(value)) {
      nhapSo(value);
    } else {
      nhapToanTu(value);
    }
  }
});

document.addEventListener("keydown", function (suKien) {
  const phim = suKien.key;

  if (/^[\d.]$/.test(phim)) {
    nhapSo(phim);
    return;
  }

  if (phim === "+") {
    nhapToanTu("+");
  } else if (phim === "-") {
    nhapToanTu("−");
  } else if (phim === "*") {
    nhapToanTu("×");
  } else if (phim === "/") {
    suKien.preventDefault();
    nhapToanTu("÷");
  } else if (phim === "%") {
    nhapToanTu("%");
  } else if (phim === "(" || phim === ")") {
    nhapNgoacTrucTiep(phim);
  } else if (phim === "Enter" || phim === "=") {
    suKien.preventDefault();
    thucHienTinh();
  } else if (phim === "Backspace") {
    xoaKyTuCuoi();
  } else if (phim === "Escape" || phim.toLowerCase() === "c") {
    xoaTatCa();
  }
});

capNhatManHinh();
