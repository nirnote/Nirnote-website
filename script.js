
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


/* =================================
   NIRNOTE — INQUIRY INTERACTIONS
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const openButton = document.getElementById("open-inquiry");
  const closeButton = document.getElementById("close-inquiry");
  const overlay = document.getElementById("inquiry-overlay");
  const form = document.getElementById("inquiry-form");
  const successMessage = document.getElementById("inquiry-success");
  const status = document.getElementById("inquiry-status");
  const submitButton = document.getElementById("inquiry-submit");

  if (!openButton || !closeButton || !overlay || !form) return;

  const WORKER_URL =
    "https://nirnote-contact.hello-nirnote.workers.dev";

  let closingTimer;
  let successTimer;

  function openInquiry() {
    clearTimeout(closingTimer);
    clearTimeout(successTimer);

    overlay.classList.remove("is-closing", "is-success");
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  function closeInquiry() {
    clearTimeout(successTimer);

    overlay.classList.remove("is-success");
    overlay.classList.add("is-closing");

    closingTimer = setTimeout(() => {
      overlay.classList.remove("is-open", "is-closing");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";

      form.reset();
      status.textContent = "";
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send inquiry <span>↗</span>';
    }, 400);
  }

  function showSuccess() {
    overlay.classList.add("is-success");
    status.textContent = "";

    successTimer = setTimeout(() => {
      closeInquiry();
    }, 3000);
  }

  openButton.addEventListener("click", openInquiry);
  closeButton.addEventListener("click", closeInquiry);

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      overlay.classList.contains("is-open") &&
      !overlay.classList.contains("is-closing")
    ) {
      closeInquiry();
    }
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeInquiry();
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    status.textContent = "";

    const formData = Object.fromEntries(
      new FormData(form).entries()
    );

    try {
      const response = await fetch(WORKER_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to send your inquiry."
        );
      }

      showSuccess();

    } catch (error) {
      console.error("NIRNOTE inquiry error:", error);

      status.textContent =
        "Something went wrong. Please try again.";

      submitButton.disabled = false;
      submitButton.innerHTML = 'Send inquiry <span>↗</span>';
    }
  });
   // Open inquiry form when arriving from another page
if (new URLSearchParams(window.location.search).get("inquiry") === "open") {
  openInquiry();

  // Remove the query parameter so refreshing won't reopen the form
  window.history.replaceState(
    {},
    document.title,
    window.location.pathname + window.location.hash
  );
}
});
