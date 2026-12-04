// ===================================
// ANNIVERSARY ARINAL & NAYLA
// ===================================

// 1. ANIMASI BINTANG
const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
  const star = document.createElement("div");
  star.className = "star";

  const size = Math.random() * 3 + 1;

  star.style.width = size + "px";
  star.style.height = size + "px";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";

  stars.appendChild(star);
}

// 2. ANIMASI KELOPAK BUNGA
const petals = document.getElementById("petals");

function createPetal() {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "♡";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (Math.random() * 15 + 12) + "px";
  petal.style.animationDuration = (Math.random() * 7 + 7) + "s";

  petals.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 15000);
}

setInterval(createPetal, 500);

// 3. HITUNG WAKTU JADIAN
const anniversaryDate = new Date(2025, 11, 5, 0, 0, 0);

function updateCounter() {
  const now = new Date();
  let difference = now - anniversaryDate;

  if (difference < 0) difference = 0;

  const seconds = Math.floor(difference / 1000);

  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = remainingSeconds;
}

updateCounter();
setInterval(updateCounter, 1000);

// 4. TOMBOL KEJUTAN
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", () => {
  surpriseMessage.classList.toggle("show");

  surpriseBtn.textContent = surpriseMessage.classList.contains("show")
    ? "Tutup kejutan ♥"
    : "Klik untuk kejutan ♥";
});

// 5. MEMBUKA SURAT
const envelope = document.getElementById("envelope");
const openLetter = document.getElementById("openLetter");

function toggleLetter() {
  envelope.classList.toggle("open");

  openLetter.textContent = envelope.classList.contains("open")
    ? "Tutup Surat 💌"
    : "Buka Suratku 💌";
}

openLetter.addEventListener("click", toggleLetter);

envelope.addEventListener("click", toggleLetter);

// 6. PEMUTAR MUSIK
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "Ⅱ";
    } catch (error) {
      alert("Musik belum tersedia. Pastikan file lagu.mp3 sudah di-upload.");
    }
  } else {
    music.pause();
    musicBtn.textContent = "▶";
  }
});

music.addEventListener("ended", () => {
  musicBtn.textContent = "▶";
});

music.addEventListener("pause", () => {
  musicBtn.textContent = "▶";
});

music.addEventListener("play", () => {
  musicBtn.textContent = "Ⅱ";
});

console.log("Anniversary Arinal & Nayla ❤️");
