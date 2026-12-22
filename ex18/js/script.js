document.addEventListener("DOMContentLoaded", () => {
  // 1. Hiển thị mô tả ngắn khi chọn từng đặc sản trong hộp "Hương vị miền Nam"
  const specialtyItems = document.querySelectorAll(".danh-sach-dac-san li");
  const noteElement = document.getElementById("ghi-chu-dac-san");

  if (specialtyItems.length && noteElement) {
    specialtyItems.forEach((item) => {
      item.setAttribute("tabindex", "0");
      item.setAttribute("role", "button");

      const showDescription = () => {
        specialtyItems.forEach((el) => el.classList.remove("is-active"));
        item.classList.add("is-active");
        const dishName = item.textContent.trim();
        const description = item.getAttribute("data-mo-ta") || "";
        noteElement.textContent = `${dishName}: ${description}`;
      };

      item.addEventListener("click", showDescription);
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showDescription();
        }
      });
    });
  }

  // 2. Lightbox phóng to ảnh Bông điên điển
  const articleImage = document.querySelector(".hinh-anh img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeButton = document.getElementById("lightbox-close");

  if (articleImage && lightbox && lightboxImg && closeButton) {
    const openLightbox = () => {
      lightboxImg.src = articleImage.currentSrc || articleImage.src;
      lightboxImg.alt = articleImage.alt;
      if (lightboxCaption) {
        lightboxCaption.textContent = articleImage.alt;
      }
      lightbox.hidden = false;
      closeButton.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.src = "";
    };

    articleImage.addEventListener("click", openLightbox);
    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }
});
