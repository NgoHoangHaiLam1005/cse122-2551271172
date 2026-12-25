/**
 * Trả về thẻ <img> tương ứng với một chữ số (0-9).
 */
function taoAnhSo(chuSo) {
  return `<img src="images/0${chuSo}.gif" alt="${chuSo}">`;
}

/**
 * Tách một số có 2 chữ số thành 2 thẻ <img> (hàng chục và hàng đơn vị).
 */
function taoHaiChuSo(giaTri) {
  const hangChuc = Math.floor(giaTri / 10);
  const hangDonVi = giaTri % 10;
  return taoAnhSo(hangChuc) + taoAnhSo(hangDonVi);
}

/**
 * Cập nhật đồng hồ LED 7 thanh và lời chào theo giờ hiện hành của hệ thống.
 */
function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  const dauHaiCham = '<img src="images/haicham.gif" alt=":">';
  const chuoiDongHo =
    taoHaiChuSo(gio) +
    dauHaiCham +
    taoHaiChuSo(phut) +
    dauHaiCham +
    taoHaiChuSo(giay);

  document.getElementById("dong-ho").innerHTML = chuoiDongHo;

  let loiChao = "Chào buổi tối!";
  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  }

  document.getElementById("loi-chao").textContent = loiChao;
}

capNhat();
setInterval(capNhat, 1000);
