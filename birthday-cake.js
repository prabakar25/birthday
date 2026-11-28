const cakeScene = document.getElementById("cakeScene");
const cakePrompt = document.getElementById("cakePrompt");
const blowButton = document.getElementById("blowButton");
const candleFlame = document.getElementById("candleFlame");
const cake = cakeScene.querySelector(".cake");
const plasticKnife = document.getElementById("plasticKnife");
const cakeCelebration = document.getElementById("cakeCelebration");

let stage = "blow";
let dragStart = null;

blowButton.addEventListener("click", startBirthdayMoment);

async function startBirthdayMoment() {
  const shouldAnimate = stage === "blow";
  if (!shouldAnimate && stage !== "cut") return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (shouldAnimate) {
    stage = "blowing";
    cakeScene.classList.add("is-blowing");
    cakePrompt.textContent = "Make a wish...";
    candleFlame.setAttribute("aria-label", "Blowing out the candle");
  }
  blowButton.disabled = true;

  const songStarted = window.birthdayMusic.play();

  if (shouldAnimate) {
    await new Promise(resolve => window.setTimeout(resolve, reduceMotion ? 0 : 1100));
    cakeScene.classList.remove("is-blowing");
    cakeScene.classList.add("is-blown");
    candleFlame.setAttribute("aria-label", "Candle blown out");

    cakeScene.classList.add("is-turning");
    await new Promise(resolve => window.setTimeout(resolve, reduceMotion ? 0 : 700));
    cakeScene.classList.add("is-overhead");
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    cakeScene.classList.remove("is-turning");
    cakeScene.setAttribute("aria-label", "Swipe across the cake to cut a slice");
    cakePrompt.textContent = "Happy Birthday! Swipe along the highlighted line to cut the cake.";

    await new Promise(resolve => window.setTimeout(resolve, reduceMotion ? 0 : 900));
    cakeScene.classList.add("is-cut-ready");
    stage = "cut";
  }

  if (await songStarted) {
    blowButton.hidden = true;
    return;
  }

  blowButton.textContent = "Play birthday song";
  blowButton.disabled = false;
  blowButton.hidden = false;
}

cakeScene.addEventListener("pointerdown", event => {
  if (stage !== "cut" || event.button !== 0) return;

  const cakeBounds = cake.getBoundingClientRect();
  if (
    event.clientX < cakeBounds.left - 24 ||
    event.clientX > cakeBounds.right + 24 ||
    event.clientY < cakeBounds.top ||
    event.clientY > cakeBounds.bottom
  ) return;

  dragStart = { x: event.clientX, y: event.clientY };
  cakeScene.classList.add("is-cutting");
  cakeScene.setPointerCapture(event.pointerId);
  moveKnife(event);
});

cakeScene.addEventListener("pointermove", event => {
  if (!dragStart) return;
  moveKnife(event);
});

cakeScene.addEventListener("pointerup", event => {
  if (!dragStart) return;

  const start = dragStart;
  const end = { x: event.clientX, y: event.clientY };
  dragStart = null;
  cakeScene.classList.remove("is-cutting");

  const bounds = cake.getBoundingClientRect();
  const crossedCake = Math.min(start.x, end.x) <= bounds.left + bounds.width * .38
    && Math.max(start.x, end.x) >= bounds.left + bounds.width * .62;
  const stayedLevel = Math.abs(end.y - start.y) < 90
    && start.y >= bounds.top
    && start.y <= bounds.bottom;

  if (crossedCake && stayedLevel) completeCakeCut();
});

cakeScene.addEventListener("pointercancel", () => {
  dragStart = null;
  cakeScene.classList.remove("is-cutting");
});

cakeScene.addEventListener("keydown", event => {
  if (stage === "cut" && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    completeCakeCut();
  }
});

function moveKnife(event) {
  const sceneBounds = cakeScene.getBoundingClientRect();
  const scaleX = sceneBounds.width / cakeScene.offsetWidth;
  const scaleY = sceneBounds.height / cakeScene.offsetHeight;
  plasticKnife.style.left = `${(event.clientX - sceneBounds.left) / scaleX}px`;
  plasticKnife.style.top = `${(event.clientY - sceneBounds.top) / scaleY}px`;
}

function completeCakeCut() {
  if (stage !== "cut") return;

  stage = "done";
  cakeScene.classList.remove("is-cut-ready", "is-cutting");
  cakeScene.classList.add("is-sliced");
  cakeScene.setAttribute("aria-label", "The cake has been cut and a slice is ready");
  cakePrompt.textContent = "A slice just for you!";
  window.setTimeout(() => {
    cakeCelebration.hidden = false;
    requestAnimationFrame(() => cakeCelebration.classList.add("is-visible"));
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 800);
}
