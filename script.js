const snowLayer = document.querySelector("#snow");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (snowLayer && !reduceMotion) {
  for (let i = 0; i < 25; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = i % 3 === 0 ? "✦" : "•";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${9 + Math.random() * 13}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.fontSize = `${5 + Math.random() * 7}px`;
    snowLayer.append(flake);
  }

  document.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary) return;

    for (let i = 0; i < 9; i += 1) {
      const flake = document.createElement("span");
      const duration = 850 + Math.random() * 500;
      flake.className = "click-snowflake";
      flake.textContent = i % 2 === 0 ? "\u2744" : "\u2726";
      flake.style.left = `${event.clientX + (Math.random() - 0.5) * 30}px`;
      flake.style.top = `${event.clientY + (Math.random() - 0.5) * 20}px`;
      flake.style.fontSize = `${9 + Math.random() * 8}px`;
      flake.style.setProperty("--drift", `${(Math.random() - 0.5) * 72}px`);
      flake.style.setProperty("--fall", `${40 + Math.random() * 55}px`);
      flake.style.setProperty("--fall-duration", `${duration}ms`);
      snowLayer.append(flake);
      window.setTimeout(() => flake.remove(), duration + 120);
    }
  });
}

const letterCard = document.querySelector("#letter-card");
const letterToggle = document.querySelector("#letter-toggle");
const letterCopy = document.querySelector("#letter-copy");
const envelopeHint = document.querySelector("#envelope-hint");

function openLetter() {
  if (!letterCard || !letterToggle || !letterCopy) return;
  letterCard.classList.add("is-open");
  letterToggle.setAttribute("aria-expanded", "true");
  letterToggle.hidden = true;
  letterCopy.hidden = false;
  if (envelopeHint) envelopeHint.textContent = "Mở ra nhé, người mình thương";
}

document.querySelector("#hero-open")?.addEventListener("click", () => {
  document.querySelector("#letter")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  window.setTimeout(openLetter, reduceMotion ? 0 : 450);
});

letterToggle?.addEventListener("click", openLetter);

const hugButton = document.querySelector("#hug-button");
const hugMessage = document.querySelector("#hug-message");

hugButton?.addEventListener("click", () => {
  if (hugMessage) hugMessage.textContent = "Ôm chị Cat thật lâu nhé. Merry Christmas, người mình thương! ♡";
  const bounds = hugButton.getBoundingClientRect();
  for (let i = 0; i < 9; i += 1) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = i % 2 === 0 ? "♥" : "♡";
    heart.style.left = `${bounds.left + bounds.width / 2 + (Math.random() - 0.5) * 150}px`;
    heart.style.top = `${bounds.top + (Math.random() - 0.5) * 30}px`;
    heart.style.animationDelay = `${Math.random() * 180}ms`;
    document.body.append(heart);
    window.setTimeout(() => heart.remove(), 1500);
  }
});

const backgroundMusic = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");

function updateMusicControl(isPlaying) {
  if (!musicToggle || !musicLabel) return;
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Tắt nhạc nền" : "Bật nhạc nền");
  musicLabel.textContent = isPlaying ? "Tắt nhạc" : "Bật nhạc";
}

if (backgroundMusic && musicToggle) {
  backgroundMusic.volume = 0.38;
  backgroundMusic.addEventListener("play", () => updateMusicControl(true));
  backgroundMusic.addEventListener("pause", () => updateMusicControl(false));

  const autoplayAttempt = backgroundMusic.play();
  autoplayAttempt?.catch(() => {
    if (backgroundMusic.paused) updateMusicControl(false);
  });

  musicToggle.addEventListener("click", () => {
    if (!backgroundMusic.paused) {
      backgroundMusic.pause();
      return;
    }

    const playAttempt = backgroundMusic.play();
    playAttempt?.catch(() => {
      if (backgroundMusic.paused) updateMusicControl(false);
    });
  });
}
