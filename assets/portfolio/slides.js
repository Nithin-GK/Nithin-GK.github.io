const slides = Array.from(document.querySelectorAll(".slide"));
const controls = document.querySelector(".pager");
const prev = controls.querySelector(".prev");
const next = controls.querySelector(".next");
const statusText = controls.querySelector(".slide-num");
let current = 0;
function selectSlide(i) {
  current = Math.min(slides.length - 1, Math.max(0, i));
  slides.forEach((slide, n) => (slide.hidden = n !== current));
  statusText.textContent = current + 1 + " / " + slides.length;
  prev.disabled = current === 0;
  next.disabled = current === slides.length - 1;
}
controls.hidden = false;
function showLinkedSlide() {
  const target = document.getElementById(location.hash.slice(1));
  const index = slides.indexOf(target);
  if (index >= 0 || location.hash === "#slides" || !location.hash) {
    selectSlide(Math.max(0, index));
  }
}
selectSlide(0);
showLinkedSlide();
window.addEventListener("hashchange", showLinkedSlide);
for (const link of document.querySelectorAll('a[href^="#"]')) {
  const index = slides.indexOf(document.getElementById(link.hash.slice(1)));
  if (index >= 0) link.addEventListener("click", () => selectSlide(index));
}
prev.addEventListener("click", () => selectSlide(current - 1));
next.addEventListener("click", () => selectSlide(current + 1));
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    if (event.target.closest("video")) return;
    event.preventDefault();
    selectSlide(current + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
