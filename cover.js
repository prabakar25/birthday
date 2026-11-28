const cover = document.querySelector(".cover");
let swipeStart = null;

cover.addEventListener("pointerdown", event => {
  if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
  swipeStart = { x: event.clientX, y: event.clientY };
});

cover.addEventListener("pointerup", event => {
  if (!swipeStart) return;

  const deltaX = event.clientX - swipeStart.x;
  const deltaY = event.clientY - swipeStart.y;
  swipeStart = null;

  if (deltaX < -60 && Math.abs(deltaY) < 90 && Math.abs(deltaX) > Math.abs(deltaY)) {
    window.location.assign("memories.html");
  }
});

cover.addEventListener("pointercancel", () => {
  swipeStart = null;
});

cover.addEventListener("dragstart", event => {
  event.preventDefault();
});
