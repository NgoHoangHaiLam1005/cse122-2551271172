const anh = document.getElementById("anh-hoa-hong");
const cacNut = document.querySelectorAll(".nut-hieu-ung");

const EFFECT_CLASSES = [
  "eff-gray",
  "eff-xray",
  "eff-invert",
  "eff-fliph",
  "eff-flipv",
  "eff-glow",
  "eff-shadow",
  "eff-bold-shadow",
  "eff-dropshadow",
  "eff-blur",
  "eff-wave",
  "eff-mask",
  "eff-alpha",
];

function apDungHieuUng(tenHieuUng, nutDuocChon) {
  anh.classList.remove(...EFFECT_CLASSES);
  anh.classList.add(`eff-${tenHieuUng}`);

  cacNut.forEach((nut) => {
    const laNutDangChon = nut === nutDuocChon;
    nut.classList.toggle("active", laNutDangChon);
    nut.setAttribute("aria-pressed", String(laNutDangChon));
  });
}

cacNut.forEach((nut) => {
  nut.addEventListener("click", () => {
    const hieuUng = nut.dataset.effect;
    if (hieuUng) {
      apDungHieuUng(hieuUng, nut);
    }
  });
});
