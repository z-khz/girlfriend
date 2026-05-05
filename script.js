const music = document.getElementById("bgMusic");
const intro = document.getElementById("intro");
const parallaxBg = document.querySelector(".parallax-bg");

const track = document.getElementById("carouselTrack");
const cards = document.querySelectorAll(".carousel img");
const glow = document.getElementById("bgGlow");

music.volume = 0.4;

let started = false;
let index = 0;

document.addEventListener("click", (e) => {
  if (!started) {
    started = true;
    music.play().catch(()=>{});
    intro.style.opacity = "0";
    setTimeout(() => intro.remove(), 500);
  }

  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💗";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
});

window.addEventListener("scroll", () => {
  if (!started) return;
  parallaxBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});

function update() {
  track.style.transform = `translateX(-${index * 33.333}%)`;

  cards.forEach(c => c.classList.remove("active"));
  cards[index].classList.add("active");

  const color = cards[index].dataset.color;
  glow.style.background = `radial-gradient(circle, ${color}, transparent)`;
}

function move(dir) {
  index += dir;
  if (index < 0) index = cards.length - 1;
  if (index >= cards.length) index = 0;
  update();
}

update();

setInterval(() => move(1), 2000);

function flip(card) {
  card.classList.toggle("flip");
}

function openImg(img) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightboxImg").src = img.src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}