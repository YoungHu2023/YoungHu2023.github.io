const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const readingProgress = document.querySelector(".reading-progress");
const heroPhoto = document.querySelector(".hero-photo");
let frameRequested = false;

function updateScrollEffects() {
  frameRequested = false;
  const scrollTop = Math.max(0, window.scrollY);
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollRange > 0 ? Math.min(1, scrollTop / scrollRange) : 0;
  readingProgress.style.transform = `scaleX(${progress})`;

  if (heroPhoto && !motionPreference.matches) {
    const photoShift = Math.min(14, scrollTop * 0.04);
    heroPhoto.style.setProperty("--photo-shift", `${photoShift}px`);
  }
}

function requestScrollUpdate() {
  if (frameRequested) return;
  frameRequested = true;
  window.requestAnimationFrame(updateScrollEffects);
}

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate);
window.addEventListener("pageshow", requestScrollUpdate);
motionPreference.addEventListener("change", requestScrollUpdate);
requestScrollUpdate();

if (!motionPreference.matches && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) showSection(entry.target);
    }
  });

  function showSection(section) {
    section.removeAttribute("data-pending-reveal");
    revealObserver.unobserve(section);
  }

  for (const section of document.querySelectorAll("[data-reveal]")) {
    if (section.getBoundingClientRect().top <= window.innerHeight) continue;
    section.setAttribute("data-pending-reveal", "");
    section.addEventListener("focusin", () => showSection(section), { once: true });
    revealObserver.observe(section);
  }
}
