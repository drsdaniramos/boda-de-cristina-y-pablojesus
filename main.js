// =======================
// Reveal al hacer scroll
// =======================
const elements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

elements.forEach((el) => observer.observe(el));

// =======================
// Cuenta atrás (días/horas)
// =======================
// Fecha boda: 27-06-2026
// Pon la hora real si quieres ajustar (ej. ceremonia 18:30)
const WEDDING_DATE = "2026-06-27T18:30:00";

const elDays = document.getElementById("cd-days");
const elHours = document.getElementById("cd-hours");
const elNote = document.getElementById("cd-note");

function pad2(n){ return String(n).padStart(2, "0"); }

function updateCountdown(){
  const target = new Date(WEDDING_DATE).getTime();
  const now = Date.now();
  let diff = target - now;

  if (Number.isNaN(target)) {
    if (elNote) elNote.textContent = "Fecha inválida. Revisa WEDDING_DATE.";
    return;
  }

  if (diff <= 0){
    if (elDays) elDays.textContent = "0";
    if (elHours) elHours.textContent = "00";
    if (elNote) elNote.textContent = "¡Hoy es el gran día! 💙";
    return;
  }

  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;

  if (elDays) elDays.textContent = String(days);
  if (elHours) elHours.textContent = pad2(hours);
  if (elNote) elNote.textContent = "Cuenta atrás para el gran día";
}

updateCountdown();
setInterval(updateCountdown, 60 * 1000); // cada minuto

// =======================
// Parallax suave en HERO
// =======================
const hero = document.querySelector(".hero");
const heroParallaxEls = document.querySelectorAll(".hero-parallax");

let ticking = false;

function heroParallax(){
  if (!hero || heroParallaxEls.length === 0) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const rect = hero.getBoundingClientRect();
  const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
  const y = progress * 20;

  heroParallaxEls.forEach(el => {
    el.style.transform = `translate3d(0, ${y}px, 0) scale(1.04)`;
  });

  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(heroParallax);
    ticking = true;
  }
});

window.addEventListener("resize", heroParallax);
heroParallax();

// =======================
// Copiar IBAN
// =======================
const copyBtn = document.getElementById("copyIbanBtn");
const ibanText = document.getElementById("ibanText");
const copyMsg = document.getElementById("copyIbanMsg");

async function copyToClipboard(text){
  // Preferido: Clipboard API
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "absolute";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
}

if (copyBtn && ibanText && copyMsg) {
  copyBtn.addEventListener("click", async () => {
    const raw = ibanText.textContent.trim();
    try {
      await copyToClipboard(raw);
      copyMsg.textContent = "Copiado ✓";
      copyBtn.textContent = "Copiado";
      setTimeout(() => {
        copyMsg.textContent = "";
        copyBtn.textContent = "Copiar IBAN";
      }, 1600);
    } catch (e) {
      copyMsg.textContent = "No se ha podido copiar. Mantén pulsado y copia manualmente.";
    }
  });
}
