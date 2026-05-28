/**
 * RUSH WEBSITE — Main Application
 * All content loads from config.js (RUSH_CONFIG)
 */

(function () {
  "use strict";

  const cfg = () => window.RUSH_CONFIG;
  if (!cfg()) {
    console.error(
      "RUSH_CONFIG not found. Ensure config.js loads before app.js (check the Network tab if opening via file://)."
    );
    return;
  }

  /* ─── Apply theme colors from config ─── */
  function applyTheme() {
    const c = cfg().colors;
    const root = document.documentElement;
    const map = {
      "--bg": c.bg,
      "--bg-secondary": c.bgSecondary,
      "--violet": c.violet,
      "--violet-deep": c.violetDeep,
      "--purple": c.purple,
      "--purple-glow": c.purpleGlow,
      "--purple-bright": c.purpleBright,
      "--accent": c.accent,
      "--text": c.text,
      "--text-muted": c.textMuted,
      "--glass": c.glass,
      "--glass-border": c.glassBorder,
      "--gradient-start": c.gradientStart,
      "--gradient-end": c.gradientEnd,
    };
    Object.entries(map).forEach(([k, v]) => root.style.setProperty(k, v));
  }

  /* ─── Text helpers ─── */
  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text != null) el.textContent = text;
  }

  function setHTML(id, html) {
    const el = document.getElementById(id);
    if (el && html != null) el.innerHTML = html;
  }

  function getSocialIconSvg(platform) {
    const key = String(platform || "").toLowerCase();
    const icons = {
      x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2h3.5l-7.7 8.8L24 22h-7.4l-5.8-7.5L4.2 22H.7l8.2-9.4L0 2h7.6l5.2 6.9L18.9 2zm-1.3 17.8h2.1L6.4 4.1H4.2l13.4 15.7z"/></svg>',
      instagram:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 1.9A3.9 3.9 0 0 0 3.9 7.8v8.4a3.9 3.9 0 0 0 3.9 3.9h8.4a3.9 3.9 0 0 0 3.9-3.9V7.8a3.9 3.9 0 0 0-3.9-3.9H7.8zm8.9 1.5a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.9a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2z"/></svg>',
      linkedin:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.2 8.5H2.7V21h3.5V8.5zM4.4 3A2 2 0 1 0 4.4 7a2 2 0 0 0 0-4zm6.1 5.5H7.1V21h3.4v-6.3c0-1.7.3-3.3 2.4-3.3 2 0 2.1 1.9 2.1 3.4V21h3.4v-6.9c0-3.4-.7-6-4.6-6-1.9 0-3.1 1-3.7 2.1h-.1V8.5z"/></svg>',
      youtube:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 7.2a3 3 0 0 0-2.1-2.1C19.5 4.5 12 4.5 12 4.5s-7.5 0-9.4.6A3 3 0 0 0 .5 7.2 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-4.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
    };
    return icons[key] || icons.x;
  }

  function escapeAttr(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }

  /* ─── Render navigation ─── */
  function renderNav() {
    const { nav, site } = cfg();
    document.querySelectorAll("[data-site-name]").forEach((el) => {
      el.textContent = site.name;
    });
    const linksEl = document.getElementById("nav-links");
    linksEl.innerHTML = nav.links
      .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
      .join("");
    const cta = document.getElementById("nav-cta");
    cta.textContent = nav.cta.label;
    cta.href = nav.cta.href;
  }

  /* ─── Render hero ─── */
  function renderHero() {
    const h = cfg().hero;
    setText("hero-eyebrow", h.eyebrow);
    const title = h.titleLines[h.activeTitleIndex] ?? h.titleLines[0];
    setHTML(
      "hero-title",
      `<span class="line glow">${title}</span>`
    );
    setText("hero-subtitle", h.subtitle);

    const buttonsEl = document.getElementById("hero-buttons");
    buttonsEl.innerHTML = h.buttons
      .map(
        (b) =>
          `<a href="${b.href}" class="btn btn-${b.style}">${b.label}</a>`
      )
      .join("");

    const statsEl = document.getElementById("hero-stats");
    if (statsEl && Array.isArray(h.stats)) {
      statsEl.innerHTML = h.stats
        .map(
          (s) =>
            `<div class="hero-stat"><div class="hero-stat-value">${s.value}</div><div class="hero-stat-label">${s.label}</div></div>`
        )
        .join("");
    }
  }

  /* ─── Render about ─── */
  function renderAbout() {
    const a = cfg().about;
    setText("about-label", a.label);
    setText("about-title", a.title);
    setText("about-intro", a.intro);
    document.getElementById("about-paragraphs").innerHTML = a.paragraphs
      .map((p) => `<p class="about-paragraph">${p}</p>`)
      .join("");
    document.getElementById("about-highlights").innerHTML = a.highlights
      .map(
        (h) => `
        <div class="highlight-card glass-card reveal">
          <div class="highlight-icon">${h.icon}</div>
          <h3>${h.title}</h3>
          <p>${h.text}</p>
        </div>`
      )
      .join("");
  }

  /* ─── Render services (dynamic from config) ─── */
  function renderServices() {
    const s = cfg().services;
    setText("services-label", s.label);
    setText("services-title", s.title);
    document.getElementById("services-grid").innerHTML = s.items
      .map(
        (item) => `
        <article class="service-card glass-card reveal">
          <div class="service-icon">${item.icon}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>`
      )
      .join("");
  }

  /* ─── Gallery lightbox settings (edit here) ─── */
  const GALLERY_LIGHTBOX = {
    thumbMaxWidth: 480,
    thumbQuality: 55,
    fullMaxWidth: 1600,
    fullQuality: 90,
  };

  function getGalleryThumbUrl(url) {
    if (!url) return url;
    if (url.includes("images.unsplash.com")) {
      try {
        const u = new URL(url);
        u.searchParams.set("w", String(GALLERY_LIGHTBOX.thumbMaxWidth));
        u.searchParams.set("q", String(GALLERY_LIGHTBOX.thumbQuality));
        u.searchParams.set("auto", "format");
        u.searchParams.set("fit", "crop");
        return u.toString();
      } catch {
        return url;
      }
    }
    if (url.includes("placehold.co")) {
      const h = Math.round(GALLERY_LIGHTBOX.thumbMaxWidth * 0.65);
      return url.replace(/\d+x\d+/, `${GALLERY_LIGHTBOX.thumbMaxWidth}x${h}`);
    }
    return url;
  }

  function getGalleryFullUrl(url) {
    if (!url) return url;
    if (url.includes("images.unsplash.com")) {
      try {
        const u = new URL(url);
        u.searchParams.set("w", String(GALLERY_LIGHTBOX.fullMaxWidth));
        u.searchParams.set("q", String(GALLERY_LIGHTBOX.fullQuality));
        u.searchParams.set("auto", "format");
        u.searchParams.set("fit", "crop");
        return u.toString();
      } catch {
        return url;
      }
    }
    return url;
  }

  function renderGallery() {
    const g = cfg().gallery;
    setText("gallery-label", g.label);
    setText("gallery-title", g.title);
    const fallbackImg = "./images/gallery-placeholder.svg";
    document.getElementById("gallery-grid").innerHTML = g.items
      .map((item) => {
        const fullUrl = getGalleryFullUrl(item.image || fallbackImg);
        const thumbUrl = getGalleryThumbUrl(item.image || fallbackImg);
        const visual = `<div class="gallery-visual"><img class="gallery-image gallery-image--thumb" src="${thumbUrl}" data-full-src="${fullUrl}" alt="${item.title}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImg}';" /></div>`;
        return `
        <article class="gallery-item glass-card reveal" data-full="${escapeAttr(fullUrl)}" data-title="${escapeAttr(item.title)}" data-caption="${escapeAttr(item.caption)}" tabindex="0" role="button" aria-label="Open image: ${escapeAttr(item.title)}">
          <div class="gallery-glow"></div>
          ${visual}
          <div class="gallery-overlay">
            <span class="gallery-type">${item.type}</span>
            <h3>${item.title}</h3>
            <p>${item.caption}</p>
            <span class="gallery-open-hint">Click to view</span>
          </div>
        </article>`;
      })
      .join("");
  }

  function initGalleryLightbox() {
    const lightbox = document.getElementById("gallery-lightbox");
    const lbImg = document.getElementById("gallery-lightbox-img");
    const lbCaption = document.getElementById("gallery-lightbox-caption");
    const grid = document.getElementById("gallery-grid");
    if (!lightbox || !lbImg || !grid) return;

    function openLightbox(fullSrc, title, caption) {
      lbImg.src = fullSrc;
      lbImg.alt = title || "Gallery image";
      lbCaption.textContent = caption || title || "";
      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("gallery-lightbox-open");
      lightbox.querySelector(".gallery-lightbox-close")?.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("gallery-lightbox-open");
      lbImg.removeAttribute("src");
    }

    grid.addEventListener("click", (e) => {
      const item = e.target.closest(".gallery-item");
      if (!item) return;
      e.preventDefault();
      const full = item.dataset.full || item.querySelector(".gallery-image")?.dataset.fullSrc;
      if (!full) return;
      openLightbox(full, item.dataset.title, item.dataset.caption);
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const item = e.target.closest(".gallery-item");
      if (!item) return;
      e.preventDefault();
      const full = item.dataset.full;
      if (full) openLightbox(full, item.dataset.title, item.dataset.caption);
    });

    lightbox.querySelectorAll("[data-gallery-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  /* ─── Render reviews (dynamic from config) ─── */
  let reviewIndex = 0;

  function renderReviews() {
    const r = cfg().reviews;
    setText("reviews-label", r.label);
    setText("reviews-title", r.title);

    const track = document.getElementById("reviews-track");
    track.innerHTML = r.items
      .map(
        (item) => `
        <div class="review-card glass-card">
          <p class="review-text">${item.text}</p>
          <div class="review-author">
            <div class="review-avatar">${item.avatar}</div>
            <div>
              <div class="review-name">${item.name}</div>
              <div class="review-role">${item.role}</div>
            </div>
          </div>
        </div>`
      )
      .join("");

    const dots = document.getElementById("reviews-dots");
    dots.innerHTML = r.items
      .map((_, i) => `<button class="review-dot${i === 0 ? " active" : ""}" data-index="${i}" aria-label="Review ${i + 1}"></button>`)
      .join("");

    dots.querySelectorAll(".review-dot").forEach((dot) => {
      dot.addEventListener("click", () => goToReview(parseInt(dot.dataset.index, 10)));
    });
  }

  function goToReview(index) {
    const items = cfg().reviews.items;
    reviewIndex = (index + items.length) % items.length;
    const track = document.getElementById("reviews-track");
    track.style.transform = `translateX(-${reviewIndex * 100}%)`;
    document.querySelectorAll(".review-dot").forEach((d, i) => {
      d.classList.toggle("active", i === reviewIndex);
    });
  }

  function initReviewSlider() {
    document.getElementById("review-prev").addEventListener("click", () => goToReview(reviewIndex - 1));
    document.getElementById("review-next").addEventListener("click", () => goToReview(reviewIndex + 1));
    let autoplay = setInterval(() => goToReview(reviewIndex + 1), 6000);
    document.querySelector(".reviews-slider")?.addEventListener("mouseenter", () => clearInterval(autoplay));
    document.querySelector(".reviews-slider")?.addEventListener("mouseleave", () => {
      autoplay = setInterval(() => goToReview(reviewIndex + 1), 6000);
    });
  }

  /* ─── Render FAQ (dynamic from config) ─── */
  function renderFAQ() {
    const f = cfg().faq;
    setText("faq-label", f.label);
    setText("faq-title", f.title);
    document.getElementById("faq-list").innerHTML = f.items
      .map(
        (item, i) => `
        <div class="faq-item" data-faq="${i}">
          <button class="faq-question" type="button" aria-expanded="false">
            <span>${item.question}</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            <p>${item.answer}</p>
          </div>
        </div>`
      )
      .join("");

    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const wasOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((el) => {
          el.classList.remove("open");
          el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ─── Render contact (dynamic from config) ─── */
  function renderContact() {
    const c = cfg().contact;
    setText("contact-label", c.label);
    setText("contact-title", c.title);
    setText("contact-subtitle", c.subtitle);

    const waLink = c.whatsapp.enabled
      ? `<a href="https://wa.me/${c.whatsapp.number}?text=${encodeURIComponent(c.whatsapp.message)}" class="whatsapp-btn" target="_blank" rel="noopener">WhatsApp Connect</a>`
      : "";

    document.getElementById("contact-info").innerHTML = `
      <div class="contact-detail">
        <div class="contact-detail-icon">☎</div>
        <div>
          <h4>Phone</h4>
          <p><a href="tel:${c.phone.replace(/\s/g, "")}">${c.phone}</a></p>
        </div>
      </div>
      <div class="contact-detail">
        <div class="contact-detail-icon">✉</div>
        <div>
          <h4>Email</h4>
          <p><a href="mailto:${c.email}">${c.email}</a></p>
        </div>
      </div>
      <div class="contact-detail">
        <div class="contact-detail-icon">◎</div>
        <div>
          <h4>Address</h4>
          <p>${c.address}</p>
        </div>
      </div>
      ${waLink}
    `;
    document.getElementById("contact-panel").innerHTML = `
      <h3 class="contact-panel-title">Business Details</h3>
      <p class="contact-panel-text">
        Form section removed as requested. You can keep this space for business details,
        office timing, support note, or any custom message from config.js.
      </p>
      <div class="contact-panel-items">
        <div class="contact-panel-item">
          <span class="contact-panel-key">Office Hours</span>
          <span class="contact-panel-value">Mon - Sat, 10:00 AM - 7:00 PM</span>
        </div>
        <div class="contact-panel-item">
          <span class="contact-panel-key">Response Time</span>
          <span class="contact-panel-value">Within 24 hours</span>
        </div>
        <div class="contact-panel-item">
          <span class="contact-panel-key">Best Contact</span>
          <span class="contact-panel-value">Phone / WhatsApp / Email</span>
        </div>
      </div>
      <a class="btn btn-primary contact-panel-btn" href="tel:${c.phone.replace(/\s/g, "")}">Call Now</a>
    `;
  }

  /* ─── Render footer ─── */
  function renderFooter() {
    const f = cfg().footer;
    const year = cfg().site.year;
    setText("footer-description", f.description);
    setText("footer-copyright", f.copyright.replace("{year}", year));

    document.getElementById("footer-links").innerHTML = `
      <h4>Navigate</h4>
      <ul>${f.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul>
    `;

    document.getElementById("footer-social").innerHTML = `
      <h4>Connect</h4>
      <div class="social-icons">
        ${f.social
          .map(
            (s) =>
              `<a href="${s.href}" class="social-link" target="_blank" rel="noopener" aria-label="${s.platform}">${getSocialIconSvg(s.platform)}</a>`
          )
          .join("")}
      </div>
    `;
  }

  /* ─── Loader ─── */
  function initLoader() {
    const loader = document.getElementById("loader");
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.classList.add("hidden");
        document.body.classList.add("loaded");
      }, 2000);
    });
  }

  /* ─── Cursor glow ─── */
  function initCursor() {
    const glow = document.getElementById("cursor-glow");
    if (!glow || window.matchMedia("(hover: none)").matches) return;
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0;
    document.addEventListener("mousemove", (e) => {
      x = e.clientX;
      y = e.clientY;
    });
    function tick() {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      glow.style.left = cx + "px";
      glow.style.top = cy + "px";
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ─── Header scroll ─── */
  function initHeader() {
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 50);
    });
  }

  /* ─── Mobile nav ─── */
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.querySelector(".nav");
    let lockedScrollY = 0;

    const lockBodyScroll = () => {
      lockedScrollY = window.scrollY || window.pageYOffset || 0;
      document.body.style.top = `-${lockedScrollY}px`;
      document.body.classList.add("menu-open");
    };

    const unlockBodyScroll = () => {
      document.body.classList.remove("menu-open");
      document.body.style.top = "";
      const html = document.documentElement;
      const previousScrollBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, lockedScrollY);
      requestAnimationFrame(() => {
        html.style.scrollBehavior = previousScrollBehavior;
      });
    };

    const syncMenuScrollLock = () => {
      if (nav.classList.contains("open")) {
        lockBodyScroll();
      } else {
        unlockBodyScroll();
      }
    };

    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      syncMenuScrollLock();
    });

    document.querySelectorAll(".nav-links a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        syncMenuScrollLock();
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && nav.classList.contains("open")) {
        nav.classList.remove("open");
        syncMenuScrollLock();
      }
    });
  }

  /* ─── Scroll reveal ─── */
  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  /* ═══════════════════════════════════════════════════════════
     STARS CANVAS — subtle background stars
     ═══════════════════════════════════════════════════════════ */
  function initStars() {
    const canvas = document.getElementById("stars-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let w, h;

    function resize() {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
      canvas.style.width = canvas.offsetWidth + "px";
      canvas.style.height = canvas.offsetHeight + "px";
      stars = Array.from({ length: 80 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.2,
        a: Math.random() * 0.5 + 0.1,
        tw: Math.random() * Math.PI * 2,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const t = Date.now() * 0.001;
      stars.forEach((s) => {
        const alpha = s.a + Math.sin(t + s.tw) * 0.15;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 243, 255, ${alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  /* ─── Init all ─── */
  function init() {
    applyTheme();
    document.title = `${cfg().site.name} — ${cfg().site.tagline}`;
    renderNav();
    renderHero();
    renderAbout();
    renderServices();
    renderGallery();
    initGalleryLightbox();
    renderReviews();
    renderFAQ();
    renderContact();
    renderFooter();
    initLoader();
    initCursor();
    initHeader();
    initMobileNav();
    initReveal();
    initReviewSlider();
    initStars();

    // Re-observe dynamically added reveal elements
    setTimeout(initReveal, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
