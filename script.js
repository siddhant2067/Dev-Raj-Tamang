
/* =========================================
   PERSONAL PORTFOLIO - JAVASCRIPT
   File: js/script.js
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

  });

  // Close menu after clicking a navigation link

  document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.textContent = "☰";

    });

  });

  // Close menu when clicking outside

  document.addEventListener("click", event => {

    if (
      !menuToggle.contains(event.target) &&
      !navLinks.contains(event.target)
    ) {

      navLinks.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.textContent = "☰";

    }

  });

}


/* =========================================
   2. TYPING ANIMATION
========================================= */

const words = [
  "Full Stack Developer.",
  "Web Developer.",
  "Robotics Enthusiast.",
  "Young Innovator.",
  "Technology Explorer."
];

const typing = document.getElementById("typing");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

  if (!typing) return;

  const currentWord = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typing.textContent = currentWord.substring(0, charIndex);

  let speed = deleting ? 45 : 90;

  if (!deleting && charIndex === currentWord.length) {

    deleting = true;

    speed = 1300;

  }

  else if (deleting && charIndex === 0) {

    deleting = false;

    wordIndex = (wordIndex + 1) % words.length;

    speed = 400;

  }

  setTimeout(typeEffect, speed);

}

if (typing) {
  typeEffect();
}


/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {

    observer.observe(element);

  });

} else {

  revealElements.forEach(element => {

    element.classList.add("visible");

  });

}


/* =========================================
   4. ACTIVE NAVIGATION ON SCROLL
========================================= */

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

  let currentSection = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {

      currentSection = section.id;

    }

  });

  navItems.forEach(link => {

    const target = link.getAttribute("href");

    link.classList.toggle(
      "active",
      target === "#" + currentSection
    );

  });

}

window.addEventListener("scroll", updateActiveNavigation, {
  passive: true
});

updateActiveNavigation();


/* =========================================
   5. DYNAMIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   6. PROJECT CARD INTERACTION
========================================= */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.classList.add("hovered");

  });

  card.addEventListener("mouseleave", () => {

    card.classList.remove("hovered");

  });

});


/* =========================================
   7. SMOOTH SCROLL FOR INTERNAL LINKS
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const targetElement = document.querySelector(targetId);

    if (targetElement) {

      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

    }

  });

});


/* =========================================
   8. CONSOLE WELCOME MESSAGE
========================================= */

console.log(
  "%c Welcome to my Portfolio! ",
  "background:#6c8cff;color:white;padding:10px;font-size:16px;font-weight:bold;border-radius:5px;"
);

console.log(
  "%c Designed and developed with passion in Nepal 🇳🇵",
  "color:#49d9df;font-size:13px;"
);


/* =========================================
   END OF JAVASCRIPT
========================================= */
