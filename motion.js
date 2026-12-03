const introCover = document.querySelector("[data-intro-play]");
introCover.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const player = document.createElement("iframe");
  player.title = "Maaz Bin Mustaqeemâ€™s video introduction";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.allowFullscreen = true;
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.src = "https://www.youtube-nocookie.com/embed/WBjUWPSJlfQ?autoplay=1&playsinline=1";
  introCover.replaceWith(player);
  player.focus();
});

// Native sticky positioning handles each handoff. Distance to the incoming
// scene sets the outgoing scene's scale and shading in either scroll direction.
const stack = document.querySelector(".scene-stack");
const scenes = [...stack.querySelectorAll(".project-scene")];
const header = document.querySelector("header");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let tick = 0;

function paintScenes() {
  tick = 0;
  if (!stack.classList.contains("can-pin")) return;
  const top = header.offsetHeight;
  const height = Math.max(1, window.innerHeight - top);
  const positions = scenes.map(scene => scene.getBoundingClientRect().top);
  scenes.forEach((scene, i) => {
    const next = positions[i + 1] ?? Infinity;
    const covered = Math.max(0, Math.min(1, (height + top - next) / height));
    scene.style.setProperty("--covered", covered.toFixed(3));
  });
}
function requestPaint() {
  if (!tick && stack.classList.contains("can-pin")) tick = requestAnimationFrame(paintScenes);
}
function configureScenes() {
  const top = header.offsetHeight;
  const space = window.innerHeight - top;
  stack.style.setProperty("--pin-top", top + "px");
  stack.style.setProperty("--scene-space", Math.floor(space) + "px");
  const fits = scenes.every(scene => scene.querySelector(".scene-layout").offsetHeight <= space);
  stack.classList.toggle("can-pin", !reducedMotion.matches && fits);
  if (!stack.classList.contains("can-pin")) scenes.forEach(scene => scene.style.removeProperty("--covered"));
  requestPaint();
}
window.addEventListener("scroll", requestPaint, {passive:true});
window.addEventListener("resize", configureScenes);
reducedMotion.addEventListener("change", configureScenes);
const observer = new ResizeObserver(configureScenes);
scenes.forEach(scene => observer.observe(scene.querySelector(".scene-layout")));
observer.observe(header);
configureScenes();

// Tabbing back to an earlier scene must also uncover its focused link.
stack.addEventListener("focusin", event => {
  if (!stack.classList.contains("can-pin") || !event.target.matches(":focus-visible")) return;
  const scene = event.target.closest(".project-scene");
  if (!scene) return;
  const rect = event.target.getBoundingClientRect();
  const front = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
  if (scene.contains(front)) return;
  let top = window.scrollY + stack.getBoundingClientRect().top - header.offsetHeight;
  for (const previous of scenes) {
    if (previous === scene) break;
    top += previous.offsetHeight;
  }
  window.scrollTo({top, behavior: "instant"});
});

const mobileMenu = document.querySelector(".compact-menu");
mobileMenu.addEventListener("click", e => {
  if (e.target.closest("a")) mobileMenu.open = false;
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector("summary").focus();
  }
});
