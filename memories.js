const memories = [
  { src: "images/1.jpg", caption: "A moment to cherish", date: "Our memory" },
  { src: "images/2.jpg", caption: "Still my favorite view", date: "Our memory" },
  { src: "images/3.jpg", caption: "Just because it's you", date: "Our memory" },
  { src: "images/4.jpg", caption: "One more smile", date: "Our memory" },
  { src: "images/5.jpg", caption: "With you, always", date: "Our memory" },
  { src: "images/6.jpg", caption: "My beautiful memory", date: "Our memory" },
  { src: "images/7.jpg", caption: "A little piece of us", date: "Our memory" },
  { src: "images/20251006_174826.jpg", caption: "A day to remember", date: "Oct 6, 2025" },
  { src: "images/20260707_081810.jpg", caption: "A beautiful moment", date: "Jul 7, 2026" },
  { src: "images/20260815_134120.jpg", caption: "Sunshine and smiles", date: "Aug 15, 2026" },
  { src: "images/20260818_103338.jpg", caption: "Another memory of us", date: "Aug 18, 2026" },
  { src: "images/20260821_183850.jpg", caption: "Time with you", date: "Aug 21, 2026" },
  { src: "images/20261017_150545.jpg", caption: "My favorite person", date: "Oct 17, 2026" },
  { src: "images/20261115_110039.jpg", caption: "Holding this close", date: "Nov 15, 2026" }
];

const track = document.getElementById("carouselTrack");
let activeIndex = 0;
let suppressClickUntil = 0;

memories.forEach((memory, index) => {
  const card = document.createElement("article");
  card.className = "polaroid hidden-card";
  card.innerHTML = `
    <div class="photo-wrap">
      <img src="${memory.src}" alt="Memory ${index + 1}" loading="${index < 4 ? "eager" : "lazy"}" draggable="false">
    </div>`;
  card.addEventListener("click", () => {
    if (Date.now() < suppressClickUntil) return;
    if (index === activeIndex + 1) {
      moveForward();
    } else if (index === activeIndex - 1) {
      moveBackward();
    }
  });
  track.appendChild(card);
});

const cards = [...track.children];

function updateCarousel() {
  cards.forEach((card, index) => {
    const distance = index - activeIndex;
    card.className = "polaroid";

    if (distance === 0) card.classList.add("active");
    else if (distance === -1) card.classList.add("neighbor-left");
    else if (distance === 1) card.classList.add("neighbor-right");
    else if (distance === -2) card.classList.add("far-left");
    else if (distance === 2) card.classList.add("far-right");
    else card.classList.add("hidden-card");

    card.setAttribute("aria-hidden", distance === 0 ? "false" : "true");
  });
}

function moveForward() {
  if (activeIndex < memories.length - 1) {
    activeIndex += 1;
    updateCarousel();
  } else {
    window.location.href = "birthday-message.html";
  }
}

function moveBackward() {
  if (activeIndex > 0) {
    activeIndex -= 1;
    updateCarousel();
  }
}


window.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") moveForward();
  if (event.key === "ArrowLeft") moveBackward();
});

const carouselViewport = document.querySelector(".carousel-viewport");
let swipeStart = null;

carouselViewport.addEventListener("pointerdown", event => {
  if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
  swipeStart = { x: event.clientX, y: event.clientY };
});

carouselViewport.addEventListener("pointerup", event => {
  if (!swipeStart) return;

  const deltaX = event.clientX - swipeStart.x;
  const deltaY = event.clientY - swipeStart.y;
  swipeStart = null;

  if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY)) return;
  suppressClickUntil = Date.now() + 400;
  if (deltaX < 0) moveForward();
  else moveBackward();
});

carouselViewport.addEventListener("pointercancel", () => {
  swipeStart = null;
});

updateCarousel();
