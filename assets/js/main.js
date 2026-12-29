/**
 * =========================================================================
 * Mayur English Boarding School — Pure Vanilla JavaScript Interactions
 * Zero frameworks, zero external runtime dependencies.
 * =========================================================================
 */
(function () {
  "use strict";

  const data = window.SCHOOL_DATA || {};

  // Helper: safe text escaping before injecting into HTML templates
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Helper: allow only safe HTTP(S) or relative paths for URLs
  function sanitizeUrl(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (trimmed.startsWith("./") || trimmed.startsWith("/")) return trimmed;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (_) {
      return "";
    }
    return "";
  }

  // Helper: safe DOM lookup
  function qs(selector, root) {
    return (root || document).querySelector(selector);
  }
  function qsa(selector, root) {
    return Array.from((root || document).querySelectorAll(selector));
  }

  /* -------------------- 1. Render Content from school-data.js -------------------- */
  function renderStatistics() {
    const grid = qs("#stats-grid");
    if (!grid || !Array.isArray(data.statistics)) return;

    grid.innerHTML = data.statistics
      .map((item) => {
        const isNumeric = typeof item.value === "number" && Number.isFinite(item.value);
        const valueHtml = isNumeric
          ? `<div class="stat-value" data-counter="${item.value}" data-suffix="${escapeHtml(item.suffix || "")}">0${escapeHtml(item.suffix || "")}</div>`
          : `<div class="stat-value stat-value--placeholder">${escapeHtml(item.placeholder || "To be updated")}</div>`;

        return `
          <div class="stat-item">
            ${valueHtml}
            <div class="stat-label">${escapeHtml(item.label)}</div>
            <div class="stat-note">${escapeHtml(item.note || "")}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderLeadership() {
    const grid = qs("#leadership-grid");
    if (!grid || !Array.isArray(data.leadership)) return;

    grid.innerHTML = data.leadership
      .map(
        (person) => `
        <article class="leadership-card">
          <p class="leadership-role">${escapeHtml(person.role)}</p>
          <h4 class="leadership-name">${escapeHtml(person.name)}</h4>
          <p class="leadership-bio">${escapeHtml(person.bio)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderWhyChooseUs() {
    const grid = qs("#why-choose-grid");
    if (!grid || !Array.isArray(data.whyChooseUs)) return;

    grid.innerHTML = data.whyChooseUs
      .map((item, idx) => {
        const modifier =
          idx === 0
            ? "bento-card--featured"
            : idx === 4
              ? "bento-card--teal"
              : "";
        return `
        <article class="bento-card ${modifier}">
          <span class="bento-index">${escapeHtml(item.number)}.</span>
          <h3 class="bento-title">${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>
      `;
      })
      .join("");
  }

  function renderPrincipal() {
    const container = qs("#principal-section");
    if (!container || !data.principal) return;
    const p = data.principal;
    const safePhoto = sanitizeUrl(p.photo);

    const mediaHtml = safePhoto
      ? `<img src="${escapeHtml(safePhoto)}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`
      : `
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#DCE9DF" stroke-width="1.2" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5" />
        </svg>
        <p class="portrait-placeholder-label">Principal Photograph Placeholder</p>
        <p class="portrait-placeholder-sub">Add official portrait path in assets/js/school-data.js</p>
      `;

    const paragraphs = Array.isArray(p.message)
      ? p.message.map((text) => `<p class="principal-paragraph">${escapeHtml(text)}</p>`).join("")
      : "";

    container.innerHTML = `
      <div class="portrait-frame">${mediaHtml}</div>
      <div class="principal-copy">
        <p class="kicker">Principal's Message</p>
        <h2 class="section-title" id="principal-heading">A Word from Our Leadership</h2>
        <p class="principal-greeting">${escapeHtml(p.greeting || "")}</p>
        ${paragraphs}
        <div class="principal-signature">
          <p>${escapeHtml(p.closing || "")}</p>
          <p class="principal-name">${escapeHtml(p.name)}</p>
          <p class="principal-role">${escapeHtml(p.designation)}</p>
        </div>
      </div>
    `;
  }

  function renderAcademics() {
    const programsGrid = qs("#programs-grid");
    if (programsGrid && Array.isArray(data.academicPrograms)) {
      programsGrid.innerHTML = data.academicPrograms
        .map((prog) => {
          const safePhoto = sanitizeUrl(prog.image);
          const mediaHtml = safePhoto
            ? `
              <div class="program-media">
                <img
                  src="${escapeHtml(safePhoto)}"
                  alt="${escapeHtml(prog.imageAlt || prog.title)}"
                  width="${escapeHtml(prog.imageWidth || 640)}"
                  height="${escapeHtml(prog.imageHeight || 480)}"
                  loading="lazy"
                  decoding="async"
                  referrerpolicy="no-referrer"
                />
              </div>
            `
            : "";

          return `
          <article class="program-card${mediaHtml ? " program-card--has-media" : ""}">
            ${mediaHtml}
            <div class="program-content">
              <div class="program-meta">
                <span>${escapeHtml(prog.code)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(prog.grades)}</span>
              </div>
              <h3 class="program-title">${escapeHtml(prog.title)}</h3>
              <p class="program-summary">${escapeHtml(prog.summary)}</p>
              <ul class="program-list">
                ${(prog.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
              </ul>
            </div>
          </article>
        `;
        })
        .join("");
    }

    const detailsGrid = qs("#academic-details-grid");
    if (detailsGrid && Array.isArray(data.academicDetails)) {
      detailsGrid.innerHTML = data.academicDetails
        .map(
          (detail) => `
          <article class="detail-item">
            <p class="detail-item-label">${escapeHtml(detail.label)}</p>
            <h3 class="detail-item-title">${escapeHtml(detail.title)}</h3>
            <p>${escapeHtml(detail.body)}</p>
          </article>
        `
        )
        .join("");
    }
  }

  function renderFacilities() {
    const grid = qs("#facilities-grid");
    if (!grid || !Array.isArray(data.facilities)) return;

    grid.innerHTML = data.facilities
      .map(
        (fac) => `
        <article class="media-card">
          <div class="media-thumb">
            <img
              src="${escapeHtml(sanitizeUrl(fac.image))}"
              alt="${escapeHtml(fac.imageAlt || fac.title)}"
              loading="lazy"
              decoding="async"
              width="960"
              height="720"
              referrerpolicy="no-referrer"
            />
          </div>
          <div class="media-card-body">
            <p class="media-card-meta">${escapeHtml(fac.status)}</p>
            <h3 class="media-card-title">${escapeHtml(fac.title)}</h3>
            <p>${escapeHtml(fac.description)}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderTeachers() {
    const grid = qs("#teachers-grid");
    if (!grid || !Array.isArray(data.teachers)) return;

    grid.innerHTML = data.teachers
      .map((teacher) => {
        const photoUrl = sanitizeUrl(teacher.photo);
        const avatar = photoUrl
          ? `<img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(teacher.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`
          : escapeHtml(teacher.initials || "ME");
        return `
          <article class="teacher-card">
            <div class="teacher-top">
              <div class="teacher-avatar" aria-hidden="true">${avatar}</div>
              <div>
                <h3 class="teacher-name">${escapeHtml(teacher.name)}</h3>
                <p class="teacher-meta">${escapeHtml(teacher.designation)} · ${escapeHtml(teacher.subject)}</p>
              </div>
            </div>
            <p class="teacher-bio">${escapeHtml(teacher.bio)}</p>
          </article>
        `;
      })
      .join("");
  }

  function renderTestimonials() {
    const grid = qs("#testimonials-grid");
    if (!grid || !Array.isArray(data.testimonials)) return;

    grid.innerHTML = data.testimonials
      .map(
        (t) => `
        <figure class="testimonial-card">
          <blockquote class="testimonial-quote">&ldquo;${escapeHtml(t.quote)}&rdquo;</blockquote>
          <figcaption>
            <p class="testimonial-name">${escapeHtml(t.attribution)}</p>
            <p class="testimonial-role">${escapeHtml(t.role)}</p>
          </figcaption>
        </figure>
      `
      )
      .join("");
  }

  function renderFaqs() {
    const container = qs("#admission-faq");
    if (!container || !Array.isArray(data.admissionFaqs)) return;

    container.innerHTML = data.admissionFaqs
      .map(
        (faq, idx) => `
        <div class="accordion-item">
          <button
            type="button"
            class="accordion-trigger"
            aria-expanded="${idx === 0 ? "true" : "false"}"
            aria-controls="faq-panel-${idx}"
          >
            <span>${escapeHtml(faq.question)}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div class="accordion-panel ${idx === 0 ? "is-open" : ""}" id="faq-panel-${idx}" ${idx === 0 ? "" : "aria-hidden=\"true\""}>
            <div class="accordion-panel-inner">
              <p>${escapeHtml(faq.answer)}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    qsa(".accordion-trigger", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const panel = qs("#" + btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", String(!expanded));
        if (panel) {
          panel.classList.toggle("is-open", !expanded);
          panel.setAttribute("aria-hidden", String(expanded));
        }
      });
    });
  }

  function renderContactAndFooter() {
    const c = data.contact || {};
    const dl = qs("#contact-details-list");
    if (dl) {
      const cleanPhone = (val) => String(val || "").replace(/[^\d+]/g, "");
      const phone1Html = c.phonePrimary
        ? `<a href="tel:${escapeHtml(cleanPhone(c.phonePrimary))}">${escapeHtml(c.phonePrimary)}</a>`
        : "";
      const phone2Html = c.phoneSecondary
        ? ` / <a href="tel:${escapeHtml(cleanPhone(c.phoneSecondary))}">${escapeHtml(c.phoneSecondary)}</a>`
        : "";
      const emailHtml =
        c.email && c.email.includes("@")
          ? `<a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a>`
          : escapeHtml(c.email || "");

      dl.innerHTML = `
        <div class="contact-dl-row">
          <dt class="contact-label">Contact Numbers</dt>
          <dd class="contact-value">${phone1Html}${phone2Html}</dd>
        </div>
        <div class="contact-dl-row">
          <dt class="contact-label">Official Email</dt>
          <dd class="contact-value">${emailHtml}</dd>
        </div>
        <div class="contact-dl-row">
          <dt class="contact-label">Office Hours</dt>
          <dd class="contact-value">${escapeHtml(c.officeHours || "")}</dd>
        </div>
      `;
    }

    const footerPhone = qs("#footer-phone");
    const footerEmail = qs("#footer-email");
    if (footerPhone && c.phonePrimary) {
      const phones = [c.phonePrimary, c.phoneSecondary].filter(Boolean).join(" / ");
      footerPhone.textContent = "Phone: " + phones;
    }
    if (footerEmail && c.email) footerEmail.textContent = "Email: " + c.email;

    // Verified Google Maps embed iframe + direct link
    const mapContainer = qs("#map-container");
    const safeMapUrl = sanitizeUrl(c.mapEmbedUrl);
    const safeMapLink = sanitizeUrl(c.mapLinkUrl);
    if (mapContainer && safeMapUrl) {
      mapContainer.classList.add("has-map");
      const footerBar = safeMapLink
        ? `<div class="map-footer-bar"><span>PH35+8Q3, Dhangadhi 10900</span><a href="${escapeHtml(safeMapLink)}" target="_blank" rel="noopener noreferrer">Get Directions &rarr;</a></div>`
        : "";
      mapContainer.innerHTML = `<iframe src="${escapeHtml(safeMapUrl)}" title="Mayur English Boarding School location map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>${footerBar}`;
    }

    // Social media links (only render active links if verified URLs exist)
    const socialConfig = [
      {
        key: "facebook",
        label: "Facebook",
        svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V9.9H7.6V13h2.7v8h3.2Z"/></svg>`
      },
      {
        key: "instagram",
        label: "Instagram",
        svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`
      },
      {
        key: "youtube",
        label: "YouTube",
        svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.9 12 4.9 12 4.9s-6 0-7.7.4a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.4 7.7.4 7.7.4s6 0 7.7-.4a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15V9l5.2 3L10 15Z"/></svg>`
      }
    ];

    const activeSocial = socialConfig.filter((s) => sanitizeUrl(c.social && c.social[s.key]));
    const contactSocial = qs("#contact-social-links");
    const footerSocial = qs("#footer-social-links");

    if (activeSocial.length > 0) {
      if (contactSocial) {
        contactSocial.innerHTML = activeSocial
          .map(
            (s) =>
              `<a class="social-link-btn" href="${escapeHtml(sanitizeUrl(c.social[s.key]))}" target="_blank" rel="noopener noreferrer">${s.svg}<span>${escapeHtml(s.label)}</span></a>`
          )
          .join("");
      }
      if (footerSocial) {
        footerSocial.innerHTML = activeSocial
          .map(
            (s) =>
              `<a href="${escapeHtml(sanitizeUrl(c.social[s.key]))}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label)}">${s.svg}</a>`
          )
          .join("");
      }
    } else {
      if (contactSocial) {
        contactSocial.innerHTML = `<p class="social-link-placeholder">Official social media links will be published here once verified.</p>`;
      }
      if (footerSocial) {
        footerSocial.innerHTML = socialConfig
          .map(
            (s) =>
              `<a href="#contact" title="${escapeHtml(s.label)} link pending verification" aria-label="${escapeHtml(s.label)} link pending verification">${s.svg}</a>`
          )
          .join("");
      }
    }
  }

  /* -------------------- 2. Gallery Filter, Lightbox & Videos -------------------- */
  let filteredGallery = [];
  let currentLightboxIndex = 0;

  function renderGallery(filter) {
    const grid = qs("#gallery-grid");
    if (!grid || !Array.isArray(data.gallery)) return;

    filteredGallery =
      !filter || filter === "all"
        ? data.gallery.slice()
        : data.gallery.filter((item) => item.category === filter);

    grid.innerHTML = filteredGallery
      .map(
        (item, index) => `
        <button type="button" class="gallery-item${filter ? " is-entering" : ""}" data-lightbox-index="${index}" style="--reveal-delay:${Math.min(index * 55, 275)}ms" aria-label="View ${escapeHtml(item.title)}">
          <div class="gallery-item-media">
            <img
              src="${escapeHtml(sanitizeUrl(item.image))}"
              alt="${escapeHtml(item.alt || item.title)}"
              loading="lazy"
              decoding="async"
              width="${escapeHtml(item.width || 640)}"
              height="${escapeHtml(item.height || 480)}"
              referrerpolicy="no-referrer"
            />
          </div>
          <div class="gallery-item-body">
            <p class="gallery-item-meta">${escapeHtml(item.categoryLabel)}</p>
            <p class="gallery-item-title">${escapeHtml(item.title)}</p>
          </div>
        </button>
      `
      )
      .join("");

    qsa(".gallery-item", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.getAttribute("data-lightbox-index")));
      });
    });
  }

  function initGalleryFilters() {
    const tabs = qsa(".filter-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.getAttribute("data-filter");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderGallery(filter);
      });
    });
  }

  const lightboxModal = qs("#lightbox-modal");
  const lightboxImg = qs("#lightbox-image");
  const lightboxTitle = qs("#lightbox-title");
  const lightboxDesc = qs("#lightbox-description");

  function updateLightboxView(animate) {
    const item = filteredGallery[currentLightboxIndex];
    if (!item || !lightboxImg) return;

    const applyContent = () => {
      lightboxImg.src = sanitizeUrl(item.image);
      lightboxImg.alt = item.alt || item.title;
      if (lightboxTitle) lightboxTitle.textContent = item.title;
      if (lightboxDesc) lightboxDesc.textContent = item.caption || "";
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && !prefersReduced) {
      lightboxImg.classList.add("is-switching");
      window.setTimeout(() => {
        applyContent();
        lightboxImg.classList.remove("is-switching");
      }, 140);
    } else {
      lightboxImg.classList.remove("is-switching");
      applyContent();
    }
  }

  function openLightbox(index) {
    if (!lightboxModal || !filteredGallery.length) return;
    currentLightboxIndex = Math.max(0, Math.min(index, filteredGallery.length - 1));
    updateLightboxView();
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = qs("[data-close-lightbox].modal-close", lightboxModal);
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    document.body.style.overflow = "";
  }

  function initLightbox() {
    if (!lightboxModal) return;
    qsa("[data-close-lightbox]", lightboxModal).forEach((el) =>
      el.addEventListener("click", closeLightbox)
    );
    const prevBtn = qs("#lightbox-prev");
    const nextBtn = qs("#lightbox-next");
    const goPrev = () => {
      if (!filteredGallery.length) return;
      currentLightboxIndex = (currentLightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
      updateLightboxView(true);
    };
    const goNext = () => {
      if (!filteredGallery.length) return;
      currentLightboxIndex = (currentLightboxIndex + 1) % filteredGallery.length;
      updateLightboxView(true);
    };
    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);

    // Mobile touch swipe navigation inside lightbox
    const stage = qs(".lightbox-stage", lightboxModal);
    if (stage) {
      let touchStartX = 0;
      let touchStartY = 0;
      stage.addEventListener(
        "touchstart",
        (e) => {
          if (e.changedTouches && e.changedTouches.length) {
            touchStartX = e.changedTouches[0].clientX;
            touchStartY = e.changedTouches[0].clientY;
          }
        },
        { passive: true }
      );
      stage.addEventListener(
        "touchend",
        (e) => {
          if (!e.changedTouches || !e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) goNext();
            else goPrev();
          }
        },
        { passive: true }
      );
    }
  }

  // Global keyboard support for lightbox
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (lightboxModal && !lightboxModal.hidden) closeLightbox();
      closeAllDropdowns();
      closeMobileMenu();
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (event.key === "ArrowRight") qs("#lightbox-next")?.click();
      if (event.key === "ArrowLeft") qs("#lightbox-prev")?.click();
    }
  });

  /* -------------------- 3. Navigation, Dropdowns & Scroll Spy -------------------- */
  const mobileToggle = qs("#mobile-menu-toggle");
  const mobileDrawer = qs("#mobile-nav-drawer");

  function closeMobileMenu() {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileToggle.setAttribute("aria-label", "Open navigation menu");
    mobileDrawer.hidden = true;
  }

  function closeAllDropdowns() {
    qsa(".nav-item-dropdown").forEach((item) => {
      item.classList.remove("is-open");
      const btn = qs(".nav-dropdown-trigger", item);
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function initNavigation() {
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener("click", () => {
        const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
        mobileToggle.setAttribute("aria-expanded", String(!isOpen));
        mobileToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        mobileDrawer.hidden = isOpen;
      });

      qsa("[data-mobile-link]", mobileDrawer).forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });
    }

    qsa(".nav-item-dropdown").forEach((dropdown) => {
      const trigger = qs(".nav-dropdown-trigger", dropdown);
      if (!trigger) return;
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !dropdown.classList.contains("is-open");
        closeAllDropdowns();
        dropdown.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-item-dropdown")) closeAllDropdowns();
    });

    // Header elevation, scroll progress bar, hero parallax & back-to-top visibility
    const header = qs("#site-header");
    const backToTop = qs("#back-to-top");
    const progressBar = qs("#scroll-progress-bar");
    const heroSection = qs("#home");
    const leafTop = qs(".hero-leaf--top");
    const leafBottom = qs(".hero-leaf--bottom");
    const heroPhotoFrame = qs(".hero-photo-frame");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const updateScrollEffects = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.max(0, Math.min(1, y / maxScroll));

      if (header) header.classList.toggle("is-scrolled", y > 16);

      if (backToTop) {
        const showTop = y >= 480;
        backToTop.classList.toggle("is-visible", showTop);
        backToTop.setAttribute("aria-hidden", String(!showTop));
        backToTop.setAttribute("tabindex", showTop ? "0" : "-1");
      }

      if (progressBar) {
        progressBar.style.setProperty("--scroll-progress", progress.toFixed(4));
      }

      if (!prefersReduced && heroSection) {
        const heroHeight = heroSection.offsetHeight || 720;
        if (y <= heroHeight + 160) {
          const clamped = Math.min(y, heroHeight);
          if (leafTop) {
            leafTop.style.setProperty("--leaf-top-y", (clamped * 0.14).toFixed(1) + "px");
            leafTop.style.setProperty("--leaf-top-rot", (clamped * 0.015).toFixed(2) + "deg");
          }
          if (leafBottom) {
            leafBottom.style.setProperty("--leaf-bottom-y", (clamped * -0.1).toFixed(1) + "px");
            leafBottom.style.setProperty("--leaf-bottom-rot", (clamped * -0.012).toFixed(2) + "deg");
          }
          if (heroPhotoFrame) {
            heroPhotoFrame.style.setProperty("--hero-photo-y", (clamped * 0.055).toFixed(1) + "px");
          }
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollEffects);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScrollEffects();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      });
    }

    // Active section highlight
    const sections = qsa("main section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            qsa("[data-nav-section]").forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("data-nav-section") === id);
            });
            qsa("[data-nav-group]").forEach((btn) => {
              const group = (btn.getAttribute("data-nav-group") || "").split(",");
              btn.classList.toggle("is-active", group.includes(id));
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* -------------------- 4. Scroll Animations & Counters -------------------- */
  function animateCounter(el) {
    const target = Number(el.getAttribute("data-counter"));
    const suffix = el.getAttribute("data-suffix") || "";
    if (!Number.isFinite(target)) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }

    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initObservers() {
    // Tag staggered cards & rows for calm editorial scroll entrances
    const staggerGroups = [
      ".about-stacked-rows > .about-row",
      "#leadership-grid > .leadership-card",
      "#why-choose-grid > .bento-card",
      "#programs-grid > .program-card",
      "#academic-details-grid > .detail-item",
      "#facilities-grid > .media-card",
      "#teachers-grid > .teacher-card",
      "#testimonials-grid > .testimonial-card",
      ".steps-list > li",
      "#admission-faq > .accordion-item",
      "#contact-details-list > .contact-dl-row"
    ];

    staggerGroups.forEach((selector) => {
      qsa(selector).forEach((el, idx) => {
        el.classList.add("reveal-item");
        el.style.setProperty("--reveal-delay", Math.min(idx * 65, 325) + "ms");
      });
    });

    qsa(".portrait-frame, .contact-map").forEach((el) => {
      el.classList.add("reveal-scale");
    });

    const targets = qsa(".reveal, .reveal-item, .reveal-scale");
    const markSettled = (el, delayMs) => {
      window.setTimeout(() => {
        el.classList.add("is-settled");
      }, delayMs);
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => {
        el.classList.add("is-visible", "is-settled");
      });
      qsa("[data-counter]").forEach(animateCounter);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add("is-visible");
            const delayRaw = parseInt(el.style.getPropertyValue("--reveal-delay"), 10) || 0;
            markSettled(el, delayRaw + 760);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" }
    );
    targets.forEach((el) => revealObserver.observe(el));

    const counters = qsa("[data-counter]");
    if (counters.length) {
      const counterObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  /* -------------------- 5. Form Validation & Submission -------------------- */
  function setFieldError(inputId, errorId, message) {
    const input = qs("#" + inputId);
    const err = qs("#" + errorId);
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
    if (err) err.textContent = message || "";
    return !message;
  }

  function isValidPhone(value) {
    const digits = value.replace(/[\s\-+()]/g, "");
    return /^\d{7,15}$/.test(digits);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  async function submitFormPayload(formType, payload, statusEl, formEl) {
    const endpoint = sanitizeUrl(data.brand && data.brand.formEndpoint);
    statusEl.hidden = false;

    if (!endpoint) {
      statusEl.className = "form-status form-status--success";
      statusEl.textContent =
        "Validation successful. Because this static site does not yet have a configured backend or email delivery endpoint, no enquiry has been transmitted. Configure brand.formEndpoint in assets/js/school-data.js to receive live submissions.";
      formEl.reset();
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ formType, ...payload })
      });
      if (!response.ok) throw new Error("Server returned " + response.status);
      statusEl.className = "form-status form-status--success";
      statusEl.textContent =
        "Thank you. Your submission has been received by the configured enquiry endpoint.";
      formEl.reset();
    } catch (_) {
      statusEl.className = "form-status form-status--error";
      statusEl.textContent =
        "We could not deliver your submission right now. Please check the configured endpoint or contact the school office directly.";
    }
  }

  function initForms() {
    const admissionForm = qs("#admission-form");
    if (admissionForm) {
      admissionForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const statusEl = qs("#admission-form-status");
        const studentName = qs("#adm-student-name").value.trim();
        const parentName = qs("#adm-parent-name").value.trim();
        const phone = qs("#adm-phone").value.trim();
        const grade = qs("#adm-grade").value.trim();
        const previousSchool = qs("#adm-prev-school").value.trim();
        const message = qs("#adm-message").value.trim();

        const ok1 = setFieldError("adm-student-name", "err-adm-student-name", studentName.length >= 2 ? "" : "Please enter the student's full name.");
        const ok2 = setFieldError("adm-parent-name", "err-adm-parent-name", parentName.length >= 2 ? "" : "Please enter the parent or guardian name.");
        const ok3 = setFieldError("adm-phone", "err-adm-phone", isValidPhone(phone) ? "" : "Please enter a valid contact number (7–15 digits).");
        const ok4 = setFieldError("adm-grade", "err-adm-grade", grade.length >= 1 ? "" : "Please specify the applying grade or level.");

        if (!ok1 || !ok2 || !ok3 || !ok4) {
          statusEl.hidden = false;
          statusEl.className = "form-status form-status--error";
          statusEl.textContent = "Please review and correct the highlighted fields before submitting.";
          return;
        }

        submitFormPayload(
          "admission_enquiry",
          { studentName, parentName, phone, grade, previousSchool, message },
          statusEl,
          admissionForm
        );
      });
    }

    const contactForm = qs("#contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const statusEl = qs("#contact-form-status");
        const name = qs("#cnt-name").value.trim();
        const phone = qs("#cnt-phone").value.trim();
        const email = qs("#cnt-email").value.trim();
        const subject = qs("#cnt-subject").value.trim();
        const message = qs("#cnt-message").value.trim();

        const ok1 = setFieldError("cnt-name", "err-cnt-name", name.length >= 2 ? "" : "Please enter your name.");
        const ok2 = setFieldError("cnt-phone", "err-cnt-phone", isValidPhone(phone) ? "" : "Please enter a valid phone number.");
        const ok3 = setFieldError("cnt-email", "err-cnt-email", !email || isValidEmail(email) ? "" : "Please enter a valid email address.");
        const ok4 = setFieldError("cnt-subject", "err-cnt-subject", subject.length >= 2 ? "" : "Please enter a subject.");
        const ok5 = setFieldError("cnt-message", "err-cnt-message", message.length >= 10 ? "" : "Please enter a message of at least 10 characters.");

        if (!ok1 || !ok2 || !ok3 || !ok4 || !ok5) {
          statusEl.hidden = false;
          statusEl.className = "form-status form-status--error";
          statusEl.textContent = "Please complete all required fields accurately.";
          return;
        }

        submitFormPayload(
          "contact_message",
          { name, phone, email, subject, message },
          statusEl,
          contactForm
        );
      });
    }
  }

  /* -------------------- 6. Broken Image Safety Fallback -------------------- */
  function initImageFallbacks() {
    document.addEventListener(
      "error",
      (event) => {
        const img = event.target;
        if (img && img.tagName === "IMG") {
          img.classList.add("is-broken");
          const parent = img.parentElement;
          if (parent && !parent.querySelector(".img-fallback-label")) {
            const label = document.createElement("span");
            label.className = "img-fallback-label";
            label.textContent = img.getAttribute("alt") || "Image unavailable";
            parent.classList.add("img-fallback-wrap");
            parent.appendChild(label);
          }
        }
      },
      true
    );
  }

  /* -------------------- 7. Footer Year & Canonical URL Helper -------------------- */
  function initMeta() {
    const yearEl = qs("#current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Keep canonical/og:url synced with actual deployment URL when not using placeholder
    if (window.location.protocol.startsWith("http")) {
      const currentUrl = window.location.origin + window.location.pathname;
      const canonical = qs("#canonical-link");
      const ogUrl = qs("#og-url");
      if (canonical && canonical.href.includes("YOUR-OFFICIAL-DOMAIN.example")) {
        canonical.setAttribute("href", currentUrl);
      }
      if (ogUrl && (ogUrl.getAttribute("content") || "").includes("YOUR-OFFICIAL-DOMAIN.example")) {
        ogUrl.setAttribute("content", currentUrl);
      }
    }
  }

  /* -------------------- Boot -------------------- */
  function init() {
    initMeta();
    initImageFallbacks();
    renderStatistics();
    renderLeadership();
    renderWhyChooseUs();
    renderPrincipal();
    renderAcademics();
    renderFacilities();
    renderTeachers();
    renderGallery("all");
    initGalleryFilters();
    initLightbox();
    renderTestimonials();
    renderFaqs();
    renderContactAndFooter();
    initNavigation();
    initForms();
    initObservers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
