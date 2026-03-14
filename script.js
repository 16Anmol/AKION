// ---- Sticky nav shadow ----
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
});

// ---- Hamburger ----
const hamburger = document.getElementById("hamburger");
const navMobile = document.getElementById("navMobile");

hamburger.addEventListener("click", () => {
  const open = hamburger.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", open);
  navMobile.classList.toggle("open", open);
});

function closeMenu() {
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", false);
  navMobile.classList.remove("open");
}

// ---- Intersection observer for fade-up & stagger ----
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".fade-up, .stagger").forEach((el) => io.observe(el));

// ---- Form submission ----
const form = document.getElementById("contactForm");
const toast = document.getElementById("toast");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // Show toast
  toast.classList.add("show");
  form.reset();
  setTimeout(() => toast.classList.remove("show"), 4000);
});
