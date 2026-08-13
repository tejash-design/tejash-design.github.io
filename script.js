/* ==========================================================================
   TEJASH ROY PORTFOLIO
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // MOBILE MENU
  // =========================================================

  const menu = document.querySelector(".menu-links");
  const hamburger = document.querySelector(".hamburger-icon");

  function setMenu(open) {
    if (!menu || !hamburger) return;

    menu.classList.toggle("open", open);
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  }

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      const isOpen = menu?.classList.contains("open");
      setMenu(!isOpen);
    });
  }

  document.querySelectorAll(".menu-links a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (event) => {
    if (!menu || !hamburger) return;

    const clickedInsideMenu =
      menu.contains(event.target) || hamburger.contains(event.target);

    if (!clickedInsideMenu) {
      setMenu(false);
    }
  });

  // =========================================================
  // REVEAL ON SCROLL
  // =========================================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("in-view");
    });
  }

  // =========================================================
  // TYPING EFFECT
  // =========================================================

  const roleElement = document.getElementById("typed-role");

  if (roleElement) {
    const roles = [
      "Full Stack Developer",
      "Frontend Developer",
      "Backend Developer",
      "React Developer",
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeRole() {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        roleElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex += 1;

        if (charIndex === currentRole.length) {
          deleting = true;
          window.setTimeout(typeRole, 1800);
          return;
        }

        window.setTimeout(typeRole, 85);
      } else {
        roleElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex -= 1;

        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(typeRole, 400);
          return;
        }

        window.setTimeout(typeRole, 45);
      }
    }

    typeRole();
  }

  // =========================================================
  // CURRENT YEAR
  // =========================================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // =========================================================
  // ACTIVE DESKTOP NAVIGATION
  // =========================================================

  const navTabs = document.querySelectorAll(".nav-tab");
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNav() {
    if (!navTabs.length || !sections.length) return;

    const scrollPosition = window.scrollY + 180;
    let currentSection = "profile";

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentSection = section.id;
      }
    });

    navTabs.forEach((tab) => {
      tab.classList.toggle(
        "active",
        tab.dataset.target === currentSection
      );
    });
  }

  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveNav();
          ticking = false;
        });

        ticking = true;
      }
    },
    { passive: true }
  );

  updateActiveNav();

  // =========================================================
  // ESCAPE CLOSES MOBILE MENU
  // =========================================================

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });

  // =========================================================
  // RESIZE SAFETY
  // =========================================================

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1200) {
      setMenu(false);
    }
  });
});
