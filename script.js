(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Footer year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Mobile navigation drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navMenu.classList.toggle("is-open", isOpen);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navToggle.getAttribute("aria-expanded") === "true" &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active navigation link tracking
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    trackedSections.forEach((section) => activeObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Section fade-and-rise reveal animation
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.01,
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Automatic image-or-placeholder handling
        Place matching files inside images/ and they appear automatically.
     ------------------------------------------------------------------------ */
  const mediaSlots = Array.from(document.querySelectorAll(".media-slot"));

  mediaSlots.forEach((slot) => {
    const img = slot.querySelector("img");
    if (!img) return;

    function markLoaded() {
      slot.classList.add("has-image");
      slot.classList.remove("is-missing");
    }

    function markMissing() {
      slot.classList.remove("has-image");
      slot.classList.add("is-missing");
    }

    img.addEventListener("load", markLoaded);
    img.addEventListener("error", markMissing);

    // Handle images that already finished loading or failing before JS ran
    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        markMissing();
      }
    }
  });

  /* ------------------------------------------------------------------------
     6. Lightbox modal (click to enlarge, close, next/previous, Escape & arrows)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxPlaceholder = document.getElementById("lightbox-placeholder");
  const lightboxPlaceholderFile = document.getElementById("lightbox-placeholder-file");
  const lightboxPlaceholderNote = document.getElementById("lightbox-placeholder-note");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const prevButton = document.getElementById("lightbox-prev");
  const nextButton = document.getElementById("lightbox-next");
  const closeButton = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  let lastTrigger = null;
  let activeGallery = [];
  let activeIndex = -1;

  function renderLightboxItem(slot) {
    if (!lightbox || !lightboxImage || !lightboxPlaceholder || !lightboxCaption) return;

    if (slot.dataset.gallery) {
      lightbox.dataset.gallery = slot.dataset.gallery;
    } else {
      delete lightbox.dataset.gallery;
    }

    const img = slot.querySelector("img");
    const filename = slot.dataset.filename || "";
    const ratio = slot.dataset.ratio || "";
    const hasCaptionAttr = Object.prototype.hasOwnProperty.call(slot.dataset, "caption");
    const caption = hasCaptionAttr ? slot.dataset.caption : filename;
    const hasLoadedImage = slot.classList.contains("has-image") && img && img.naturalWidth > 0;

    if (hasLoadedImage) {
      lightboxImage.src = img.currentSrc || img.src;
      lightboxImage.alt = img.alt || caption;
      lightboxImage.hidden = false;
      lightboxPlaceholder.hidden = true;
    } else {
      lightboxImage.hidden = true;
      lightboxImage.removeAttribute("src");
      lightboxImage.alt = "";
      lightboxPlaceholder.style.setProperty(
        "--lightbox-ratio",
        ratio ? ratio.replace(":", " / ") : "4 / 3"
      );
      if (ratio === "4:5") {
        lightboxPlaceholder.dataset.shape = "portrait";
      } else if (ratio === "1:1") {
        lightboxPlaceholder.dataset.shape = "square";
      } else {
        delete lightboxPlaceholder.dataset.shape;
      }
      lightboxPlaceholderFile.textContent = filename;
      lightboxPlaceholderNote.textContent =
        `Add ${filename} (${ratio} recommended) inside the images/ folder to replace this placeholder automatically.`;
      lightboxPlaceholder.hidden = false;
    }

    lightboxCaption.textContent = caption;
    lightboxCaption.hidden = !caption;

    const hasMultiple = activeGallery.length > 1;
    if (prevButton) prevButton.hidden = !hasMultiple;
    if (nextButton) nextButton.hidden = !hasMultiple;
    if (lightboxCounter) {
      if (hasMultiple && activeIndex >= 0) {
        lightboxCounter.textContent = `${activeIndex + 1} / ${activeGallery.length}`;
        lightboxCounter.hidden = false;
      } else {
        lightboxCounter.hidden = true;
      }
    }
  }

  function openLightbox(slot) {
    if (!lightbox) return;

    const galleryName = slot.dataset.gallery;
    if (galleryName) {
      activeGallery = Array.from(document.querySelectorAll(`.media-slot[data-gallery="${galleryName}"]`));
      activeIndex = activeGallery.indexOf(slot);
    } else {
      activeGallery = [slot];
      activeIndex = 0;
    }

    renderLightboxItem(slot);
    lastTrigger = slot;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");

    if (closeButton) {
      closeButton.focus();
    }
  }

  function stepLightbox(direction) {
    if (activeGallery.length <= 1) return;
    activeIndex = (activeIndex + direction + activeGallery.length) % activeGallery.length;
    renderLightboxItem(activeGallery[activeIndex]);
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    delete lightbox.dataset.gallery;
    document.body.classList.remove("lightbox-open");
    lightboxImage.removeAttribute("src");
    activeGallery = [];
    activeIndex = -1;

    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  mediaSlots.forEach((slot) => {
    slot.addEventListener("click", () => openLightbox(slot));
  });

  if (prevButton) {
    prevButton.addEventListener("click", () => stepLightbox(-1));
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => stepLightbox(1));
  }

  if (lightbox) {
    lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      }
    });
  }
})();
// Loading skeleton
(() => {
  const sk = document.getElementById('skeleton');
  const hide = () => sk && sk.classList.add('done');
  addEventListener('load', hide);
  setTimeout(hide, 2500);

  document.querySelectorAll('main img:not(#home img):not(.tool-dock img)').forEach(img => {
    if (img.complete) return;
    img.classList.add('sk');
    const done = () => img.classList.remove('sk');
    img.addEventListener('load', done);
    img.addEventListener('error', done);
  });
})();

// Slide in on scroll
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const items = document.querySelectorAll('.section-title, .project-title, .about-media, .about-copy > *, .media-slot:not(.about-media .media-slot), #brand-identity img, .info-item');
  const io = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, n) => {
      const el = e.target;
      el.classList.remove('wait');
      el.animate(
        [{ opacity: 0, translate: el.dataset.from }, { opacity: 1, translate: '0px' }],
        { duration: 800, delay: n * 100, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
      );
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -60px 0px' });

  items.forEach((el, i) => {
    el.dataset.from = i % 2 ? '80px' : '-80px';
    el.classList.add('wait');
    io.observe(el);
  });
})();