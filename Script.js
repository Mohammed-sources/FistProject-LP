// Script.js

// Mobile Menu Toggle Functionality
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const body = document.body;

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  body.classList.toggle("menu-open");
  menuToggle.textContent = navMenu.classList.contains("active") ? "✕" : "☰";
});

// Close menu when a nav link is clicked
const navLinks = document.querySelectorAll(".nav-menu a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    body.classList.remove("menu-open");
    // Reset toggle icon to ☰
    menuToggle.textContent = "☰";
  });
});

// Smooth scroll when link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault(); // prevent default jump
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    // Scroll smoothly
    targetSection.scrollIntoView({ behavior: "smooth", block: "start" });

    // Remove active class from all links
    navLinks.forEach((link) => link.classList.remove("active"));

    // Add active class to clicked link
    this.classList.add("active");
  });
});

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 100; // offset for header
  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (
      section.offsetTop <= scrollPos &&
      section.offsetTop + section.offsetHeight > scrollPos
    ) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
});

const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("header-small");
  } else {
    header.classList.remove("header-small");
  }
});
