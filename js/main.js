document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector(".slider-track");
  const tabs = Array.from(document.querySelectorAll(".slider-pagination li"));
  const sliderWrapper = document.querySelector(".slider-wrapper");

  if (!track || !tabs.length) return;

  const originalSlides = Array.from(track.querySelectorAll(".slide-item"));
  const total = originalSlides.length;
  if (!total) return;

  // Clone first slide at the end so advancing past the last slide still scrolls left smoothly
  const firstClone = originalSlides[0].cloneNode(true);
  firstClone.setAttribute("aria-hidden", "true");
  track.appendChild(firstClone);

  const AUTO_INTERVAL_MS = 9000; // 9s per slide: unhurried and comfortable to read
  let trackIndex = 0;
  let autoTimer = null;
  let isTransitioning = false;

  function updateTabs(activeIndex) {
    const normalized = ((activeIndex % total) + total) % total;
    tabs.forEach((tab, idx) => {
      tab.classList.toggle("current", idx === normalized);
    });
  }

  function moveTo(index, animate) {
    trackIndex = index;
    track.style.transition = animate
      ? "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)"
      : "none";
    track.style.transform = "translateX(-" + (trackIndex * 100) + "%)";
    updateTabs(trackIndex);
  }

  track.addEventListener("transitionend", function () {
    isTransitioning = false;
    if (trackIndex >= total) {
      moveTo(0, false);
    }
  });

  function nextSlide() {
    if (isTransitioning) return;
    isTransitioning = true;
    moveTo(trackIndex + 1, true);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = window.setInterval(nextSlide, AUTO_INTERVAL_MS);
  }

  function stopAutoPlay() {
    if (autoTimer !== null) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  tabs.forEach((tab, idx) => {
    const btn = tab.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (trackIndex >= total) {
        moveTo(0, false);
      }
      isTransitioning = true;
      moveTo(idx, true);
      startAutoPlay();
    });
  });

  if (sliderWrapper) {
    sliderWrapper.addEventListener("mouseenter", stopAutoPlay);
    sliderWrapper.addEventListener("mouseleave", startAutoPlay);
  }

  moveTo(0, false);
  startAutoPlay();
});
