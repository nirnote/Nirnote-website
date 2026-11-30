
/* =========================================
   NIRNOTE — MAIN JAVASCRIPT
   ========================================= */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

  });


  // Close menu after selecting a navigation link

  const navItems = navLinks.querySelectorAll("a");

  navItems.forEach((link) => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

    });

  });

}


/* 2. CLOSE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", (event) => {

  if (!menuToggle || !navLinks) return;

  const clickedInsideMenu = navLinks.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

  }

});


/* 3. SMOOTH SCROLLING */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});


/* 4. REVEAL ELEMENTS ON SCROLL */

const revealElements = document.querySelectorAll(
  ".intro, .featured, .philosophy, .reasons, .services-preview, .final-cta"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("revealed");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

  });

}


/* 5. FOOTER YEAR */

const footerCopyright = document.querySelector(".footer-bottom span");

if (footerCopyright) {

  const currentYear = new Date().getFullYear();

  footerCopyright.textContent =
    `© ${currentYear} NIRNOTE. ALL RIGHTS RESERVED.`;

}


/* 6. CURRENT PAGE NAVIGATION */

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach((link) => {

  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {

    link.classList.add("active");

  } else {

    link.classList.remove("active");

  }

});

