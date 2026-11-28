const confettiLayer = document.createElement("div");
confettiLayer.className = "confetti-layer";
confettiLayer.setAttribute("aria-hidden", "true");

const confettiColors = ["#c9897e", "#d9b36f", "#9baa83", "#b9818d", "#e7d2a8"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const confettiCount = reduceMotion ? 0 : 48;

for (let index = 0; index < confettiCount; index += 1) {
  const piece = document.createElement("span");
  const duration = 10 + Math.random() * 9;
  const isCornerConfetti = index % 4 !== 0;
  const isLeftCorner = Math.random() < 0.5;
  const left = isCornerConfetti
    ? isLeftCorner ? Math.random() * 18 : 82 + Math.random() * 18
    : 20 + Math.random() * 60;
  piece.className = "confetti-piece";
  piece.style.left = `${left}%`;
  piece.style.width = `${5 + Math.random() * 4}px`;
  piece.style.height = `${8 + Math.random() * 6}px`;
  piece.style.backgroundColor = confettiColors[index % confettiColors.length];
  piece.style.animationDuration = `${duration}s`;
  piece.style.animationDelay = `${-Math.random() * duration}s`;
  piece.style.setProperty("--sway", `${Math.random() * 100 - 50}px`);
  confettiLayer.appendChild(piece);
}

if (!reduceMotion) {
  const balloonColors = [
    "rgba(201, 137, 126, .82)",
    "rgba(217, 179, 111, .8)",
    "rgba(155, 170, 131, .82)",
    "rgba(185, 129, 141, .82)",
    "rgba(231, 210, 168, .88)"
  ];

  for (let index = 0; index < 14; index += 1) {
    const balloon = document.createElement("span");
    const duration = 17 + Math.random() * 10;
    const isForeground = index % 2 === 0;
    const balloonLayerClass = isForeground ? "balloon-layer balloon-layer-front" : "balloon-layer balloon-layer-back";
    let balloonLayer = document.querySelector(`.${isForeground ? "balloon-layer-front" : "balloon-layer-back"}`);
    if (!balloonLayer) {
      balloonLayer = document.createElement("div");
      balloonLayer.className = balloonLayerClass;
      balloonLayer.setAttribute("aria-hidden", "true");
      document.body.appendChild(balloonLayer);
    }

    balloon.className = "balloon";
    balloon.style.left = isForeground
      ? Math.random() < 0.5
        ? `${Math.random() * 9}%`
        : `${91 + Math.random() * 9}%`
      : `${Math.random() * 94}%`;
    balloon.style.width = `${40 + Math.random() * 18}px`;
    balloon.style.height = `${54 + Math.random() * 24}px`;
    balloon.style.backgroundColor = balloonColors[index % balloonColors.length];
    balloon.style.animationDuration = `${duration}s`;
    balloon.style.animationDelay = `${-Math.random() * duration}s`;
    balloon.style.setProperty("--drift", `${Math.random() * 90 - 45}px`);
    balloon.style.setProperty("--tilt", `${Math.random() * 18 - 9}deg`);
    balloon.style.setProperty("--rise-offset", `${Math.random() * 100}vh`);

    const string = document.createElement("span");
    string.className = "balloon-string";
    balloon.appendChild(string);
    balloonLayer.appendChild(balloon);
  }
}

document.body.appendChild(confettiLayer);
