// Typing effect
const phrases = ["Web Developer", "Designer", "Lifelong Learner"];
const typedEl = document.getElementById("typed");
let p = 0, c = 0, deleting = false;

function type() {
  const word = phrases[p];
  typedEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) {
    c++;
    setTimeout(type, 90);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1400);
  } else if (c > 0) {
    c--;
    setTimeout(type, 45);
  } else {
    deleting = false;
    p = (p + 1) % phrases.length;
    setTimeout(type, 300);
  }
}
type();

// Reveal cards and animate skill bars on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll(".fill").forEach((f) => {
      f.style.width = f.dataset.level + "%";
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll(".card").forEach((card) => observer.observe(card));

// Dark mode toggle (remembers choice)
const toggle = document.getElementById("theme-toggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  toggle.textContent = theme === "dark" ? "☀️" : "🌙";
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
