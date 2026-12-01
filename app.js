
// ==============================
// 01. INITIALIZATION
// ==============================

document.addEventListener("DOMContentLoaded", () => {

  initMobileMenu();
  initProjectFilters();
  initScrollAnimations();
  initNavigation();
  initBackToTop();

});


// ==============================
// 02. MOBILE MENU
// ==============================

function initMobileMenu() {

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (!menuButton || !navigation) return;

  function closeMenu() {

    navigation.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.textContent = "Menu";

  }

  menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.textContent = isOpen ? "Close" : "Menu";

  });

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

  });

  document.addEventListener("click", event => {

    if (
      !navigation.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {

      closeMenu();

    }

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      closeMenu();

    }

  });

}


// ==============================
// 03. PROJECT FILTERS
// ==============================

function initProjectFilters() {

  const filters = document.querySelectorAll(".filter");

  const projects = document.querySelectorAll(
    ".project-card[data-category]"
  );

  if (!filters.length || !projects.length) return;

  filters.forEach(button => {

    button.addEventListener("click", () => {

      const selectedCategory = button.dataset.filter;

      // Update active filter

      filters.forEach(filter => {

        filter.setAttribute(
          "aria-pressed",
          String(filter === button)
        );

      });

      // Show matching projects

      projects.forEach(project => {

        const category = project.dataset.category;

        const shouldShow =
          selectedCategory === "all" ||
          category === selectedCategory;

        project.hidden = !shouldShow;

        project.classList.remove("reveal");

        if (shouldShow) {

          requestAnimationFrame(() => {

            if (!project.hidden) {

              project.classList.add("reveal");

            }

          });

        }

      });

    });

  });

}


// ==============================
// 04. SCROLL ANIMATIONS
// ==============================

function initScrollAnimations() {

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) return;

  const elements = document.querySelectorAll(
    ".hero > div, .project-card, .panel, " +
    ".section-head, .project-detail, .phone-shot, " +
    ".footer-box"
  );

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("reveal");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12
    }

  );

  elements.forEach(element => {

    observer.observe(element);

  });

}


// ==============================
// 05. SMOOTH NAVIGATION
// ==============================

function initNavigation() {

  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.getElementById(
        targetId.substring(1)
      );

      if (!target) return;

      event.preventDefault();

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      target.scrollIntoView({

        behavior: reducedMotion ? "instant" : "smooth",

        block: "start"

      });

      history.pushState(null, "", targetId);

    });

  });

}


// ==============================
// 06. BACK TO TOP BUTTON
// ==============================

function initBackToTop() {

  const button = document.createElement("button");

  button.textContent = "↑";

  button.setAttribute("aria-label", "Back to top");

  button.title = "Back to top";

  Object.assign(button.style, {

    position: "fixed",

    bottom: "24px",

    right: "24px",

    width: "46px",

    height: "46px",

    borderRadius: "50%",

    border: "1px solid var(--line)",

    background: "var(--paper)",

    color: "var(--ink)",

    fontSize: "22px",

    boxShadow: "0 4px 18px rgba(0,0,0,0.08)",

    zIndex: "90"

  });

  button.hidden = true;

  document.body.appendChild(button);

  function updateButton() {

    button.hidden = window.scrollY <= 500;

  }

  window.addEventListener("scroll", updateButton, {

    passive: true

  });

  updateButton();

  button.addEventListener("click", () => {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({

      top: 0,

      behavior: reducedMotion ? "instant" : "smooth"

    });

  });

}
