/* =========================================================
   VEDANTA SAHA — PORTFOLIO INTERACTIONS
   Keep frequently changed settings in the sections below.
   ========================================================= */

/* ---------- HERO BACKGROUND CONFIGURATION ----------
   type: "image", "video", or "none"
   Put your files inside assets/images/ or assets/videos/.
   Example:
   type: "video",
   video: "assets/videos/hero-bg.mp4"
----------------------------------------------------- */
const HERO_BACKGROUND = {
  type: "none",
  image: "assets/images/hero-bg.jpg",
  video: "assets/videos/hero-bg.mp4",
  mobileImage: "", // Optional: e.g. "assets/images/hero-mobile.jpg"
  overlayOpacity: 0.57,
  blur: 0,
  position: "center"
};

/* ---------- THEME TOGGLE ---------- */
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle?.querySelector(".theme-icon");

function updateThemeIcon() {
  if (!themeIcon) return;
  themeIcon.textContent = root.dataset.theme === "light" ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", root.dataset.theme === "light" ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeIcon();

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = nextTheme;
  try { localStorage.setItem("vs-theme", nextTheme); } catch (error) {}
  updateThemeIcon();
});

/* ---------- HERO MEDIA ---------- */
function configureHeroBackground() {
  const media = document.getElementById("heroMedia");
  const image = document.getElementById("heroImage");
  const video = document.getElementById("heroVideo");
  const shade = document.querySelector(".hero-shade");
  if (!media || !image || !video) return;

  media.style.filter = HERO_BACKGROUND.blur ? `blur(${HERO_BACKGROUND.blur}px)` : "none";
  if (shade) {
    shade.style.background = `linear-gradient(90deg, rgba(8,10,7,.88), rgba(8,10,7,${HERO_BACKGROUND.overlayOpacity}) 58%, rgba(8,10,7,.25)), linear-gradient(0deg, rgba(8,10,7,.7), transparent 38%)`;
  }

  if (HERO_BACKGROUND.type === "image") {
    const source = window.matchMedia("(max-width: 700px)").matches && HERO_BACKGROUND.mobileImage
      ? HERO_BACKGROUND.mobileImage : HERO_BACKGROUND.image;
    image.src = source;
    image.style.objectPosition = HERO_BACKGROUND.position;
    image.onload = () => media.classList.add("has-image");
    image.onerror = () => media.classList.remove("has-image");
  } else if (HERO_BACKGROUND.type === "video") {
    video.src = HERO_BACKGROUND.video;
    video.poster = HERO_BACKGROUND.image || "";
    video.style.objectPosition = HERO_BACKGROUND.position;
    video.addEventListener("canplay", () => media.classList.add("has-video"), { once: true });
    video.addEventListener("error", () => {
      media.classList.remove("has-video");
      if (HERO_BACKGROUND.image) {
        image.src = HERO_BACKGROUND.image;
        image.onload = () => media.classList.add("has-image");
      }
    }, { once: true });
    const playAttempt = video.play();
    if (playAttempt?.catch) playAttempt.catch(() => {
      media.classList.remove("has-video");
      if (HERO_BACKGROUND.image) {
        image.src = HERO_BACKGROUND.image;
        image.onload = () => media.classList.add("has-image");
      }
    });
  }
}
configureHeroBackground();

/* ---------- HERO TYPEWRITER ---------- 
   Edit this list to change the rotating hero phrases. */
const HERO_PHRASES = [
  "building AI solutions",
  "exploring machine learning",
  "turning ideas into reality",
  "creating for the web"
];
const typingTarget = document.getElementById("typingText");
const typingReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typingTarget && !typingReducedMotion) {
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;
  const typeSpeed = 78;
  const deleteSpeed = 42;
  const holdAfterTyping = 1350;
  const holdAfterDeleting = 350;

  function typeHeroPhrase() {
    const phrase = HERO_PHRASES[phraseIndex];
    typingTarget.textContent = phrase.slice(0, characterIndex);

    if (!deleting && characterIndex < phrase.length) {
      characterIndex++;
      window.setTimeout(typeHeroPhrase, typeSpeed);
    } else if (!deleting) {
      deleting = true;
      window.setTimeout(typeHeroPhrase, holdAfterTyping);
    } else if (characterIndex > 0) {
      characterIndex--;
      window.setTimeout(typeHeroPhrase, deleteSpeed);
    } else {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % HERO_PHRASES.length;
      window.setTimeout(typeHeroPhrase, holdAfterDeleting);
    }
  }
  typeHeroPhrase();
}


/* ---------- MOBILE NAVIGATION ---------- */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
function closeMenu() {
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
  mainNav?.classList.remove("open");
  document.body.classList.remove("menu-open");
}
menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav?.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 700) closeMenu();
});

/* ---------- SCROLL PROGRESS + HEADER ---------- */
const progressBar = document.getElementById("scrollProgress");
const header = document.querySelector(".site-header");
let scrollTicking = false;
function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
  header?.classList.toggle("scrolled", window.scrollY > 24);
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollUI();

/* ---------- SCROLL REVEALS ---------- */
const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

/* ---------- ACTIVE NAV LINK ---------- */
const navLinks = [...document.querySelectorAll(".main-nav a")];
const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));
}

/* ---------- SMALL UTILITIES ---------- */
const year = document.getElementById("currentYear");
if (year) year.textContent = new Date().getFullYear();

// Optional magnetic interaction on desktop only.
if (window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
  document.querySelectorAll(".button-primary").forEach(button => {
    button.addEventListener("mousemove", event => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
      button.style.transform = `translate(${x}px, ${y - 2}px)`;
    });
    button.addEventListener("mouseleave", () => button.style.transform = "");
  });
}
