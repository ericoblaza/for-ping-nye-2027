const MONTHS = [
  { name: "January", file: "01-january", caption: "Cafe date, and a kiss on the cheek." },
  { name: "February", file: "02-february", caption: "Foggy air, and you close to me." },
  { name: "March", file: "03-march", caption: "Piggyback smiles, just us." },
  { name: "April", file: "04-april", caption: "Photobooth laughs on the train." },
  { name: "May", file: "05-may", caption: "A kiss in the middle of the game." },
  { name: "June", file: "06-june", caption: "City walks, still holding on." },
  { name: "July", file: "07-july", caption: "Night hug, looking only at you." },
  { name: "August", file: "08-august", caption: "Canyoneering, hand in hand." },
  { name: "September", file: "09-september", caption: "Mountain air and your smile." },
  { name: "October", file: "10-october", caption: "Dinner date, cheek kiss included." },
  { name: "November", file: "11-november", caption: "Elevator selfies, still laughing." },
  { name: "December", file: "12-december", caption: "City lights, ending the year with you." },
];

const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP"];

const sky = document.getElementById("sky");
const fireworks = document.getElementById("fireworks");
const skyCtx = sky.getContext("2d");
const fwCtx = fireworks.getContext("2d");

const scenes = [...document.querySelectorAll(".scene")];
const photoFrame = document.getElementById("photoFrame");
const monthPhoto = document.getElementById("monthPhoto");
const monthName = document.getElementById("monthName");
const monthCaption = document.getElementById("monthCaption");
const monthCount = document.getElementById("monthCount");
const monthDots = document.getElementById("monthDots");
const polaroid = document.getElementById("polaroid");
const envelopeBtn = document.getElementById("envelopeBtn");
const letter = document.getElementById("letter");

let monthIndex = 0;
let stars = [];
let particles = [];
let rockets = [];
let skyRunning = true;
let touchStartX = 0;

function resizeCanvas(canvas) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  canvas.getContext("2d").setTransform(ratio, 0, 0, ratio, 0, 0);
}

function makeStars() {
  stars = Array.from({ length: 70 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() > 0.8 ? 2 : 1,
    twinkle: Math.random() * Math.PI * 2,
  }));
}

function drawSky(time) {
  skyCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const gradient = skyCtx.createLinearGradient(0, 0, 0, window.innerHeight);
  gradient.addColorStop(0, "#1a0b33");
  gradient.addColorStop(0.55, "#140824");
  gradient.addColorStop(1, "#2a1038");
  skyCtx.fillStyle = gradient;
  skyCtx.fillRect(0, 0, window.innerWidth, window.innerHeight);

  stars.forEach((star) => {
    const alpha = 0.35 + Math.abs(Math.sin(time / 700 + star.twinkle)) * 0.65;
    skyCtx.fillStyle = `rgba(255, 236, 210, ${alpha})`;
    skyCtx.fillRect(star.x, star.y, star.size, star.size);
  });

  skyCtx.fillStyle = "#ffe9a8";
  skyCtx.beginPath();
  skyCtx.arc(window.innerWidth - 58, 72, 18, 0, Math.PI * 2);
  skyCtx.fill();
  skyCtx.fillStyle = "#1a0b33";
  skyCtx.beginPath();
  skyCtx.arc(window.innerWidth - 50, 68, 16, 0, Math.PI * 2);
  skyCtx.fill();
}

function spawnRocket(x = Math.random() * window.innerWidth) {
  rockets.push({
    x,
    y: window.innerHeight + 10,
    vx: (Math.random() - 0.5) * 1.4,
    vy: -(7 + Math.random() * 3.5),
    hue: Math.random() > 0.5 ? 330 : 45,
  });
}

function explode(x, y, hue) {
  const count = 42 + Math.floor(Math.random() * 18);
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.6 + Math.random() * 3.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      hue: hue + Math.random() * 20,
      size: Math.random() > 0.7 ? 3 : 2,
    });
  }
}

function drawFireworks() {
  fwCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  rockets = rockets.filter((rocket) => {
    rocket.x += rocket.vx;
    rocket.y += rocket.vy;
    rocket.vy += 0.045;
    fwCtx.fillStyle = `hsl(${rocket.hue} 100% 70%)`;
    fwCtx.fillRect(rocket.x, rocket.y, 3, 8);
    if (rocket.vy >= -1.2) {
      explode(rocket.x, rocket.y, rocket.hue);
      return false;
    }
    return true;
  });

  particles = particles.filter((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.035;
    particle.life -= 0.016;
    fwCtx.globalAlpha = Math.max(particle.life, 0);
    fwCtx.fillStyle = `hsl(${particle.hue} 100% 68%)`;
    fwCtx.fillRect(particle.x, particle.y, particle.size, particle.size);
    fwCtx.globalAlpha = 1;
    return particle.life > 0;
  });
}

function loop(time) {
  if (!skyRunning) return;
  drawSky(time);
  drawFireworks();
  requestAnimationFrame(loop);
}

function showScene(name) {
  scenes.forEach((scene) => {
    scene.classList.toggle("is-active", scene.dataset.scene === name);
  });
}

function burstShow(times = 8) {
  for (let i = 0; i < times; i += 1) {
    setTimeout(() => spawnRocket(40 + Math.random() * (window.innerWidth - 80)), i * 180);
  }
}

function photoCandidates(file) {
  return EXTENSIONS.map((ext) => `photos/${file}.${ext}`);
}

function loadMonthPhoto(file) {
  return new Promise((resolve) => {
    const candidates = photoCandidates(file);
    const tryNext = (index) => {
      if (index >= candidates.length) {
        resolve(null);
        return;
      }
      const image = new Image();
      image.onload = () => resolve(candidates[index]);
      image.onerror = () => tryNext(index + 1);
      image.src = candidates[index];
    };
    tryNext(0);
  });
}

async function renderMonth() {
  const month = MONTHS[monthIndex];
  monthName.textContent = month.name;
  monthCaption.textContent = month.caption;
  monthCount.textContent = `${monthIndex + 1} / ${MONTHS.length}`;
  monthPhoto.alt = `${month.name} 2026`;
  polaroid.style.animation = "none";
  void polaroid.offsetWidth;
  polaroid.style.animation = "";

  [...monthDots.children].forEach((dot, index) => {
    dot.classList.toggle("is-on", index === monthIndex);
  });

  const src = await loadMonthPhoto(month.file);
  if (src) {
    monthPhoto.src = src;
    photoFrame.classList.add("has-photo");
  } else {
    monthPhoto.removeAttribute("src");
    photoFrame.classList.remove("has-photo");
  }
}

function goMonth(nextIndex) {
  monthIndex = (nextIndex + MONTHS.length) % MONTHS.length;
  renderMonth();
}

function buildDots() {
  monthDots.innerHTML = MONTHS.map(() => "<span></span>").join("");
}

const ourSong = document.getElementById("ourSong");
const songToggle = document.getElementById("songToggle");

async function startSong() {
  if (!ourSong) return;
  try {
    ourSong.volume = 0.85;
    await ourSong.play();
    songToggle.hidden = false;
    songToggle.textContent = "♪";
    songToggle.setAttribute("aria-label", "Pause our song");
  } catch (error) {
    songToggle.hidden = false;
    songToggle.textContent = "♪";
    songToggle.setAttribute("aria-label", "Play our song");
  }
}

function toggleSong() {
  if (ourSong.paused) {
    startSong();
    return;
  }
  ourSong.pause();
  songToggle.textContent = "♪";
  songToggle.setAttribute("aria-label", "Play our song");
}

function openCapsule() {
  startSong();
  burstShow(10);
  showScene("sky");
}

function openLetter() {
  envelopeBtn.hidden = true;
  letter.hidden = false;
}

function resetExperience() {
  monthIndex = 0;
  envelopeBtn.hidden = false;
  letter.hidden = true;
  renderMonth();
  showScene("seal");
  if (!ourSong.paused) {
    ourSong.currentTime = 0;
  }
}

document.getElementById("openBtn").addEventListener("click", openCapsule);
songToggle.addEventListener("click", toggleSong);
document.getElementById("burstBtn").addEventListener("click", () => {
  burstShow(12);
  setTimeout(() => showScene("memories"), 900);
});
document.getElementById("nextMonth").addEventListener("click", () => {
  if (monthIndex === MONTHS.length - 1) {
    showScene("letter");
    return;
  }
  goMonth(monthIndex + 1);
});
document.getElementById("prevMonth").addEventListener("click", () => goMonth(monthIndex - 1));
document.getElementById("finaleBtn").addEventListener("click", () => {
  burstShow(14);
  showScene("finale");
});
document.getElementById("replayBtn").addEventListener("click", resetExperience);
envelopeBtn.addEventListener("click", openLetter);

document.getElementById("scene-sky").addEventListener("click", (event) => {
  if (event.target.closest("button")) return;
  spawnRocket(event.clientX);
});

const stage = document.getElementById("polaroidStage");
stage.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
stage.addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) < 40) return;
  if (delta < 0) {
    if (monthIndex === MONTHS.length - 1) showScene("letter");
    else goMonth(monthIndex + 1);
  } else {
    goMonth(monthIndex - 1);
  }
}, { passive: true });

window.addEventListener("resize", () => {
  resizeCanvas(sky);
  resizeCanvas(fireworks);
  makeStars();
});

resizeCanvas(sky);
resizeCanvas(fireworks);
makeStars();
buildDots();
renderMonth();
requestAnimationFrame(loop);
