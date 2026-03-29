(function () {
  "use strict";

  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");
  var header = document.querySelector(".site-header");

  function setNavOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!open);
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    window.addEventListener(
      "resize",
      function () {
        if (window.innerWidth > 768) setNavOpen(false);
      },
      { passive: true }
    );
  }

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var gallery = document.querySelector("[data-gallery]");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = lightbox ? lightbox.querySelector(".lightbox__img") : null;
  var closeBtn = lightbox ? lightbox.querySelector(".lightbox__close") : null;

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) {
      requestAnimationFrame(function () {
        closeBtn.focus();
      });
    }
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    lightboxImg.alt = "";
    document.body.style.overflow = "";
  }

  if (gallery && lightbox) {
    gallery.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("click", function () {
        openLightbox(img.currentSrc || img.src, img.alt);
      });
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target === lightboxImg) closeLightbox();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  var form = document.getElementById("rsvp-form");
  var statusEl = document.getElementById("form-status");

  document.querySelectorAll(".section--reveal").forEach(function (section) {
    section.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.setProperty("--reveal-i", String(i));
    });
  });

  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else if (revealEls.length) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var name = data.get("name");
      var attendance = data.get("attendance");
      statusEl.textContent =
        "Cảm ơn " +
        (name || "bạn") +
        "! " +
        (attendance === "yes"
          ? "Chúng mình rất mong được đón bạn trong ngày vui."
          : "Chúng mình tiếc vì không gặp bạn — hy vọng sẽ có dịp khác.");
      form.reset();
      statusEl.focus();
    });
  }
})();
