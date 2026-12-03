const introCover = document.querySelector("[data-intro-play]");
introCover.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const player = document.createElement("iframe");
  player.title = "Maaz Bin Mustaqeem’s video introduction";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.allowFullscreen = true;
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.src = "https://www.youtube-nocookie.com/embed/WBjUWPSJlfQ?autoplay=1&playsinline=1";
  introCover.replaceWith(player);
  player.focus();
});

// The three studies share a renderer. Each one has its own fold, palette and handoff.
const studies = [
  {caption: "Ticket + pull request → Handoff history → Next action", hue: 148, twist: 1.12, folds: 3},
  {caption: "Source footage → Reviewed cut → Platform releases", hue: 27, twist: 1.8, folds: 4},
  {caption: "Lesson recording → Timestamped quotes → Evaluation", hue: 203, twist: .72, folds: 2}
];
const stage = document.querySelector(".workflow-stage");
const canvas = stage.querySelector("canvas");
const ctx = canvas.getContext("2d");
const choice = [...document.querySelectorAll("[data-flow]")];
const toggle = document.querySelector("#motion-toggle");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let active = 0, running = !motionPreference.matches, visible = true, frame = 0;
let time = .8, previous = 0;

function draw() {
  if (!ctx) return;
  const width = stage.clientWidth, height = stage.clientHeight;
  if (!width || !height) return;
  const pixelRatio = Math.min(devicePixelRatio || 1, 2);
  const px = Math.round(width * pixelRatio), py = Math.round(height * pixelRatio);
  if (canvas.width !== px || canvas.height !== py) { canvas.width = px; canvas.height = py; }
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const style = studies[active];
  const tau = 2 * Math.PI;
  // Project a folded toroidal surface, then order its cross-sections back to front.
  const scale = Math.min(width * .263, height * .45);
  const orbit = time * .13;
  const rings = [];
  for (let i = 0; i < 116; i++) {
    const t = tau * i / 116;
    const depth = Math.sin(t + orbit);
    rings.push({t, depth});
  }
  rings.sort((a, b) => a.depth - b.depth);
  function point(t, angle) {
    const phase = t + orbit;
    const tube = .33 + .10 * Math.cos(style.folds * t - time * .3);
    const bend = angle + t * style.twist;
    const radius = 1.02 + tube * Math.cos(bend);
    const x = radius * Math.cos(phase);
    const y = radius * Math.sin(phase) * .42 + tube * Math.sin(bend) * 1.05 + .30 * Math.sin(2 * t + orbit);
    return [width * .5 + (x * 1.09 - y * .23) * scale, height * .51 + (y * .87 + x * .22) * scale];
  }
  rings.forEach(({t, depth}) => {
    const light = (depth + 1) / 2;
    ctx.strokeStyle = 'hsla(' + (style.hue + 20 * light) + ',66%,' + (44 + 38 * light) + '%,' + (.28 + .52 * light) + ')';
    ctx.lineWidth = Math.max(.65, scale * .007);
    ctx.beginPath();
    for (let j = 0; j <= 34; j++) {
      const [x, y] = point(t, tau * j / 34);
      if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
  // Short luminous traces travel around the same surface as the contour lines.
  for (let i = 0; i < 3; i++) {
    const head = time * .39 + i * tau / 3;
    for (let j = 0; j < 16; j++) {
      const t = head - (16-j)*.014;
      const a = point(t, .3+i*.55), b = point(t+.014, .3+i*.55);
      ctx.strokeStyle = 'rgba(255,222,147,' + (j+1)/18 + ')';
      ctx.lineWidth = 1.8;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
    }
    ctx.fillStyle = '#ffdf9c';ctx.beginPath();ctx.arc(...point(head,.3+i*.55),2.5,0,tau);ctx.fill();
  }
  stage.classList.add("drawn");
}
function tick(now) {
  frame = 0;
  if (previous) time += Math.min((now - previous) / 1000, .08);
  previous = now;
  draw();
  schedule();
}
function schedule() {
  if (running && visible && !document.hidden && ctx) {
    if (!frame) frame = requestAnimationFrame(tick);
  } else {
    cancelAnimationFrame(frame);frame = 0;previous = 0;
  }
}
function setRunning(value) {
  running = value;
  toggle.textContent = value ? "Pause motion" : "Play motion";
  schedule();
}
choice.forEach((button,index) => button.addEventListener("click", () => {
  active = index;
  choice.forEach((item,n) => item.setAttribute("aria-pressed", String(n === active)));
  document.querySelector("#flow-caption").textContent = studies[active].caption;
  draw();
}));
if (ctx) {
  toggle.hidden = false;
  toggle.addEventListener("click", () => setRunning(!running));
  motionPreference.addEventListener("change", e => setRunning(!e.matches));
  document.addEventListener("visibilitychange",schedule);
  new ResizeObserver(draw).observe(stage);
  new IntersectionObserver(entries => {visible = entries[0].isIntersecting;schedule();}).observe(stage);
  draw();setRunning(running);
}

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
