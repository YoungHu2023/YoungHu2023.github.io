const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const readingProgress = document.querySelector(".reading-progress");
const heroPhoto = document.querySelector(".hero-photo");
const topicLinks = document.querySelectorAll(".research-nav a");
let frameRequested = false;

function updateScrollEffects() {
  frameRequested = false;
  if (motionPreference.matches) return;

  const scrollTop = Math.max(0, window.scrollY);
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  if (readingProgress) {
    const progress = scrollRange > 0 ? Math.min(1, scrollTop / scrollRange) : 0;
    readingProgress.style.transform = `scaleX(${progress})`;
  }

  if (heroPhoto) {
    const photoShift = Math.min(14, scrollTop * 0.04);
    heroPhoto.style.setProperty("--photo-shift", `${photoShift}px`);
  }
}

function requestScrollUpdate() {
  if (frameRequested) return;
  frameRequested = true;
  window.requestAnimationFrame(updateScrollEffects);
}

function updateActiveTopic() {
  for (const link of topicLinks) {
    if (link.hash === window.location.hash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate);
window.addEventListener("pageshow", requestScrollUpdate);
motionPreference.addEventListener?.("change", requestScrollUpdate);
requestScrollUpdate();

window.addEventListener("hashchange", updateActiveTopic);
window.addEventListener("pageshow", updateActiveTopic);
updateActiveTopic();

if (!motionPreference.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      if (!motionPreference.matches) target.setAttribute("data-entered", "");
      observer.unobserve(target);
    }
  });

  for (const section of document.querySelectorAll("[data-reveal]")) {
    if (section.getBoundingClientRect().top > window.innerHeight) observer.observe(section);
  }
}
