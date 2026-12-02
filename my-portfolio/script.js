// =========================
// Portfolio interactions
// =========================

// 1. Language switch (English / Italian)
const languageButton = document.querySelector("#language-btn");
let currentLanguage = "en";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-it]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });

  languageButton.textContent = language === "en" ? "IT" : "EN";
  languageButton.setAttribute(
    "aria-label",
    language === "en" ? "Passa all'italiano" : "Switch to English"
  );
}

languageButton.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "it" : "en");
});

// 2. Current year in the footer
document.querySelector("#year").textContent = new Date().getFullYear();

// 3. Reveal sections when they enter the viewport
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// 4. Small terminal typing effect
const typedCommand = document.querySelector("#typed-command");
const commands = ["npm run create", "git status", "python learn.py"];
let commandIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeCommand() {
  if (!typedCommand || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (typedCommand) typedCommand.textContent = commands[0];
    return;
  }

  const command = commands[commandIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typedCommand.textContent = command.slice(0, characterIndex);

  let delay = deleting ? 45 : 85;

  if (!deleting && characterIndex === command.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    commandIndex = (commandIndex + 1) % commands.length;
    delay = 350;
  }

  window.setTimeout(typeCommand, delay);
}

typeCommand();

// 5. Mobile navigation
const menuButton = document.querySelector("#menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// 6. Highlight the navigation link for the current section
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));
}
