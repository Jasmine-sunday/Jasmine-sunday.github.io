document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.querySelector(".nie351-gallery");
  const slides = gallery?.querySelector(".nie351-slides");
  if (!slides) return;

  gallery.querySelectorAll(".nie351-slider-button").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.slide === "next" ? 1 : -1;
      slides.scrollBy({ left: direction * slides.clientWidth, behavior: "smooth" });
    });
  });
});
