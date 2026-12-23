(function () {
  const STORAGE_KEY = "ex22-che-do-toi";
  const body = document.body;
  const nutGat = document.getElementById("congGat");
  const trangThai = document.getElementById("trangThai");

  function capNhatGiaoDien(laCheDoToi) {
    body.classList.toggle("toi", laCheDoToi);
    if (nutGat) {
      nutGat.setAttribute("aria-checked", String(laCheDoToi));
    }
    if (trangThai) {
      trangThai.textContent = laCheDoToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }
  }

  function docTrangThaiBanDau() {
    try {
      const daLuu = localStorage.getItem(STORAGE_KEY);
      if (daLuu === "sang") return false;
      if (daLuu === "toi") return true;
    } catch (_) {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
    return body.classList.contains("toi");
  }

  function luuTrangThai(laCheDoToi) {
    try {
      localStorage.setItem(STORAGE_KEY, laCheDoToi ? "toi" : "sang");
    } catch (_) {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }

  capNhatGiaoDien(docTrangThaiBanDau());

  if (nutGat) {
    nutGat.addEventListener("click", function () {
      const laCheDoToiMoi = !body.classList.contains("toi");
      capNhatGiaoDien(laCheDoToiMoi);
      luuTrangThai(laCheDoToiMoi);
    });
  }
})();
