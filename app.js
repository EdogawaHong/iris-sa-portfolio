// Minimalist Gallery SPA Router & Interactive Components for Iris Sa (Phượng Nguyễn)

(function () {
  const state = {
    lang: "vi",
    heroIndex: 0,
    heroTimer: null,
    activeFilter: "all",
    featuredVisibleCount: 12,
    announcementView: 0,
    lightboxItems: [],
    lightboxIndex: 0
  };

  const ARROW_SVG = `<svg width="26" height="10" viewBox="0 0 26 10" fill="none" stroke="currentColor" stroke-width="1"><line x1="0" y1="5" x2="24" y2="5"/><polyline points="20,1 24.5,5 20,9"/></svg>`;
  const BACK_ARROW_SVG = `<svg width="24" height="10" viewBox="0 0 24 10" fill="none" stroke="currentColor" stroke-width="1"><line x1="24" y1="5" x2="1.5" y2="5"/><polyline points="6,1 1.5,5 6,9"/></svg>`;

  const appEl = document.getElementById("app");
  const headerEl = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  // Lightbox elements
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxMeta = document.getElementById("lightbox-meta");
  const lightboxNote = document.getElementById("lightbox-note");

  // Reader modal elements
  const readerModal = document.getElementById("reader-modal");
  const readerKicker = document.getElementById("reader-kicker");
  const readerBody = document.getElementById("reader-body");
  const readerPrintBtn = document.getElementById("reader-print");

  let LIVE_DATA = SITE_DATA;

  function t(path) {
    return path.split(".").reduce((obj, key) => (obj ? obj[key] : ""), LIVE_DATA.ui[state.lang]);
  }

  function localized(val) {
    if (val && typeof val === "object" && (val.vi !== undefined || val.en !== undefined)) {
      return val[state.lang] || val.vi || val.en;
    }
    return val || "";
  }

  function getRoute() {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    return raw.startsWith("/") ? raw : "/" + raw;
  }

  function updateStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });
    const emailLink = document.getElementById("footer-email-link");
    if (emailLink && LIVE_DATA.artist.email) {
      emailLink.textContent = LIVE_DATA.artist.email;
      emailLink.href = `mailto:${LIVE_DATA.artist.email}`;
    }
    const igLink = document.getElementById("footer-instagram-link");
    if (igLink && LIVE_DATA.artist.instagramUrl) {
      igLink.href = LIVE_DATA.artist.instagramUrl;
    }
    document.querySelectorAll(".site-wordmark, .footer-wordmark").forEach((el) => {
      if (LIVE_DATA.artist.name) el.textContent = LIVE_DATA.artist.name;
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  function updateActiveNav(route) {
    const baseRoute = "/" + (route.split("/")[1] || "");
    document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((link) => {
      const target = link.getAttribute("data-route");
      link.classList.toggle("active", target === baseRoute);
    });
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }

  function stopHeroTimer() {
    if (state.heroTimer) {
      clearInterval(state.heroTimer);
      state.heroTimer = null;
    }
  }

  // =========================================================================
  // RENDERERS
  // =========================================================================

  function renderHome() {
    const slides = LIVE_DATA.heroSlides;
    if (state.heroIndex >= slides.length) state.heroIndex = 0;
    const featuredWorks = LIVE_DATA.artworks.filter((w) => w.featuredOnHome !== false);
    const works = (featuredWorks.length ? featuredWorks : LIVE_DATA.artworks).slice(0, 10);
    const articles = LIVE_DATA.articles.slice(0, 3);
    const stageViews = [
      {
        label: t("home.galleryView1"),
        image: LIVE_DATA.exhibitionsList[0]?.image || "assets/images/installation-triptych.jpg",
        workId: "installation-view-mo-1"
      },
      {
        label: t("home.galleryView2"),
        image: LIVE_DATA.exhibitionsList[0]?.secondaryImage || "assets/images/installation-nocturne.jpg",
        workId: "installation-view-mo-2"
      },
      {
        label: t("home.galleryView3"),
        image: LIVE_DATA.exhibitionsList[1]?.image || "assets/images/exhibition-art021.jpg",
        workId: "art021-shanghai-view"
      }
    ];
    const currentStage = stageViews[state.announcementView] || stageViews[0];

    appEl.innerHTML = `
      <div class="page-enter">
        <!-- 1. Hero Full-Bleed Slideshow -->
        <section class="hero-section" aria-label="Hero showcase">
          ${slides
            .map(
              (slide, idx) => `
            <div class="hero-slide ${idx === state.heroIndex ? "active" : ""}" data-slide="${idx}">
              <img src="${slide.image}" alt="${slide.alt}" />
              <div class="hero-scrim"></div>
              <div class="container hero-content">
                <blockquote class="hero-quote">${localized(slide.quote)}</blockquote>
                <p class="hero-author">Iris Sa —</p>
              </div>
            </div>`
            )
            .join("")}
          <div class="hero-bottom-bar">
            <div class="container hero-bottom-inner">
              <p class="hero-caption" id="hero-caption">${localized(slides[state.heroIndex].caption)}</p>
              <div class="hero-dots" role="tablist" aria-label="Slideshow navigation">
                ${slides
                  .map(
                    (_, idx) => `
                  <button type="button" class="hero-dot ${idx === state.heroIndex ? "active" : ""}" data-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- 2. ABOUT Section -->
        <section class="home-about">
          <div class="container home-about-layout">
            <div>
              <div class="hairline-rule"></div>
              <h2 class="section-label">${t("home.aboutLabel")}</h2>
            </div>
            <div>
              <p class="about-lead">${t("home.aboutLead")}</p>
              <a href="#/about" class="arrow-link">${t("home.readMore")} ${ARROW_SVG}</a>
            </div>
          </div>
        </section>

        <!-- 3. FEATURED WORKS (5×2 Grid + View More button at bottom) -->
        <section class="home-featured">
          <div class="container">
            <div class="section-header-row">
              <div class="section-header-left">
                <div class="hairline-rule"></div>
                <h2 class="section-label">${t("home.featuredLabel")}</h2>
              </div>
            </div>

            <div class="featured-home-grid">
              ${works
                .map(
                  (work, idx) => `
                <button type="button" class="home-work-card" data-lightbox-idx="${idx}" aria-label="${localized(work.title)}">
                  <img src="${work.image}" alt="${localized(work.title)}" loading="lazy" />
                  <div class="home-work-overlay">
                    <span>${localized(work.title)}</span>
                    <small>${work.year}</small>
                  </div>
                </button>`
                )
                .join("")}
            </div>

            <div class="featured-bottom-cta">
              <a href="#/featured-works" class="gallery-more-btn">
                <span>${t("home.readMore")}</span>
                ${ARROW_SVG}
              </a>
            </div>
          </div>
        </section>

        <!-- 4. NEWSROOM Band -->
        <section class="newsroom-band">
          <div class="container newsroom-grid">
            <div>
              <div class="hairline-rule"></div>
              <h2 class="section-label">${t("home.newsroomLabel")}</h2>
              <p class="newsroom-subtext">
                ${t("home.viewAllArticlesPrefix")}
                <a href="#/library" class="underline-link">${t("home.here")}</a>
              </p>
            </div>

            <div class="newsroom-list">
              ${articles
                .map(
                  (art) => `
                <article class="article-item">
                  <p class="article-meta">${art.date} · ${art.source}</p>
                  <h3 class="article-title">${localized(art.title)}</h3>
                  <p class="article-excerpt">${localized(art.excerpt)}</p>
                  <div class="article-actions">
                    <button type="button" class="arrow-link" data-article-id="${art.id}">
                      ${t("home.readMore")} ${ARROW_SVG}
                    </button>
                  </div>
                </article>`
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- 5. ANNOUNCEMENTS Section -->
        <section class="announcements-section">
          <div class="container announcements-grid">
            <div>
              <div class="hairline-rule"></div>
              <h2 class="section-label">${t("home.announcementsLabel")}</h2>
              <p class="announcement-kicker">${t("home.announcementType")}</p>
              <h3 class="announcement-title">${t("home.announcementTitle")}</h3>
              <p class="announcement-sub">${t("home.announcementSub")}</p>
              <p class="announcement-details">
                ${t("home.announcementVenue")}<br />
                ${t("home.announcementDate")}
              </p>
              <a href="#/exhibitions" class="arrow-link">${t("home.announcementCta")} ${ARROW_SVG}</a>
            </div>

            <div class="announcement-stage">
              <div class="announcement-visual-box">
                <div class="announcement-navy-accent" aria-hidden="true"></div>
                <div class="announcement-frame" id="announcement-frame" data-work-id="${currentStage.workId}">
                  <img id="announcement-img" src="${currentStage.image}" alt="${t("home.announcementTitle")}" />
                </div>
              </div>
              <div class="stage-switcher" role="tablist">
                ${stageViews
                  .map(
                    (view, idx) => `
                  <button type="button" class="stage-tab ${idx === state.announcementView ? "active" : ""}" data-stage-idx="${idx}">
                    ${view.label}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    // Bind hero controls
    const setSlide = (idx) => {
      state.heroIndex = (idx + slides.length) % slides.length;
      appEl.querySelectorAll(".hero-slide").forEach((s, i) => s.classList.toggle("active", i === state.heroIndex));
      appEl.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === state.heroIndex));
      const cap = document.getElementById("hero-caption");
      if (cap) cap.textContent = localized(slides[state.heroIndex].caption);
    };

    appEl.querySelectorAll(".hero-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        setSlide(Number(dot.dataset.dot));
        stopHeroTimer();
        state.heroTimer = setInterval(() => setSlide(state.heroIndex + 1), 6200);
      });
    });

    stopHeroTimer();
    state.heroTimer = setInterval(() => setSlide(state.heroIndex + 1), 6200);

    // Bind home featured lightbox
    appEl.querySelectorAll("[data-lightbox-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(works, Number(btn.dataset.lightboxIdx));
      });
    });

    // Bind article reader modal
    bindArticleButtons();

    // Bind announcement gallery switcher
    appEl.querySelectorAll("[data-stage-idx]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.dataset.stageIdx);
        state.announcementView = idx;
        const chosen = stageViews[idx];
        const imgEl = document.getElementById("announcement-img");
        const frameEl = document.getElementById("announcement-frame");
        if (imgEl) imgEl.src = chosen.image;
        if (frameEl) frameEl.dataset.workId = chosen.workId;
        appEl.querySelectorAll("[data-stage-idx]").forEach((b, i) => b.classList.toggle("active", i === idx));
      });
    });

    const frameEl = document.getElementById("announcement-frame");
    if (frameEl) {
      frameEl.addEventListener("click", () => {
        const idx = works.findIndex((w) => w.id === frameEl.dataset.workId);
        openLightbox(works, idx >= 0 ? idx : 0);
      });
    }
  }

  function renderAbout() {
    const bio = t("about.bioParagraphs");
    const portraitSrc = LIVE_DATA.artist.portraitImage || "assets/images/installation-nocturne.jpg";
    const portraitCap = LIVE_DATA.artist.portraitCaption
      ? localized(LIVE_DATA.artist.portraitCaption)
      : state.lang === "vi"
        ? "Không gian triển lãm cá nhân “Nơi bóng tối thở” (Where Shadows Breathe), Mơ Art Space, Hà Nội, 2026."
        : "Installation view of “Where Shadows Breathe”, Mơ Art Space, Hanoi, 2026.";

    appEl.innerHTML = `
      <div class="page-enter">
        <section class="page-section" style="padding-bottom: 64px;">
          <div class="container">
            <div class="hairline-rule"></div>
            <p class="section-label">${t("about.label")}</p>
            <h1 class="page-title-lg">${t("about.title")}</h1>
            <p class="page-subtitle">${t("about.subtitle")}</p>

            <div class="about-top-grid">
              <div class="bio-copy">
                ${bio.map((p) => `<p>${p}</p>`).join("")}
              </div>
              <figure class="about-visual" style="margin:0;">
                <img src="${portraitSrc}" alt="Iris Sa — Where Shadows Breathe Installation" />
                <figcaption>${portraitCap}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section class="curatorial-band">
          <div class="container">
            <div class="hairline-rule"></div>
            <p class="section-label">${t("about.curatorialLabel")}</p>
            <blockquote class="curatorial-quote">${t("about.curatorialQuote")}</blockquote>
            <p class="curatorial-author">${t("about.curatorialAuthor")}</p>
          </div>
        </section>

        <section class="page-section" style="padding-top: 0;">
          <div class="container">
            <div class="cv-grid">
              <div>
                <h2 class="cv-column-title">${t("about.soloTitle")}</h2>
                <ul class="cv-list">
                  ${LIVE_DATA.cvData.solo
                    .map(
                      (item) => `
                    <li>
                      <span class="cv-year">${item.year}</span>
                      <span>${localized(item)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>

              <div>
                <h2 class="cv-column-title">${t("about.groupTitle")}</h2>
                <ul class="cv-list">
                  ${LIVE_DATA.cvData.group
                    .map(
                      (item) => `
                    <li>
                      <span class="cv-year">${item.year}</span>
                      <span>${localized(item)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderFeaturedWorks() {
    const filters = [
      { key: "all", label: t("featured.filters.all") },
      { key: "painting", label: t("featured.filters.painting") },
      { key: "ceramic", label: t("featured.filters.ceramic") },
      { key: "installation", label: t("featured.filters.installation") }
    ];

    const filteredWorks =
      state.activeFilter === "all"
        ? LIVE_DATA.artworks
        : LIVE_DATA.artworks.filter((w) => w.category === state.activeFilter);

    const visibleWorks = filteredWorks.slice(0, state.featuredVisibleCount);
    const remaining = filteredWorks.length - visibleWorks.length;

    appEl.innerHTML = `
      <div class="page-enter">
        <section class="page-section">
          <div class="container">
            <div class="hairline-rule"></div>
            <h1 class="section-label">${t("featured.label")}</h1>
            <p class="page-intro">${t("featured.intro")}</p>

            <div class="filter-bar" role="tablist">
              ${filters
                .map(
                  (f) => `
                <button type="button" class="filter-btn ${state.activeFilter === f.key ? "active" : ""}" data-filter="${f.key}">
                  ${f.label}
                </button>`
                )
                .join("")}
            </div>

            <div class="featured-3col-grid">
              ${visibleWorks
                .map(
                  (work, idx) => `
                <article class="museum-card" data-work-idx="${idx}">
                  <div class="museum-card-media">
                    <img src="${work.image}" alt="${localized(work.title)}" loading="lazy" />
                  </div>
                  <div class="museum-card-meta">
                    <h2 class="museum-card-title">${localized(work.title)}</h2>
                    <p class="museum-card-detail">${localized(work.medium)}</p>
                    <p class="museum-card-detail">${work.dimensions}</p>
                    <p class="museum-card-detail">${work.year}</p>
                  </div>
                </article>`
                )
                .join("")}
            </div>

            ${
              remaining > 0
                ? `<div class="featured-bottom-cta">
                    <button type="button" class="gallery-more-btn" id="load-more-works-btn">
                      <span>${t("home.readMore")} (${remaining})</span>
                      ${ARROW_SVG}
                    </button>
                  </div>`
                : ""
            }
          </div>
        </section>
      </div>
    `;

    appEl.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter;
        state.featuredVisibleCount = 12;
        renderFeaturedWorks();
      });
    });

    const loadMoreBtn = document.getElementById("load-more-works-btn");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        state.featuredVisibleCount += 12;
        renderFeaturedWorks();
      });
    }

    appEl.querySelectorAll("[data-work-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(filteredWorks, Number(card.dataset.workIdx));
      });
    });
  }

  function renderCollections() {
    appEl.innerHTML = `
      <div class="page-enter">
        <section class="page-section">
          <div class="container">
            <div class="hairline-rule"></div>
            <h1 class="section-label">${t("collections.label")}</h1>
            <p class="page-intro">${t("collections.intro")}</p>

            <div class="collections-grid">
              ${LIVE_DATA.collections
                .map(
                  (col) => `
                <a href="#/collections/${col.slug}" class="collection-card">
                  <div class="collection-thumb">
                    <img src="${col.cover}" alt="${localized(col.title)}" loading="lazy" />
                  </div>
                  <h2 class="collection-card-title">${localized(col.title)}</h2>
                  <p class="collection-card-sub">${localized(col.subtitle)} · ${col.year}</p>
                </a>`
                )
                .join("")}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderCollectionDetail(slug) {
    const col = LIVE_DATA.collections.find((c) => c.slug === slug) || LIVE_DATA.collections[0];
    const items = (col.artworkIds || [])
      .map((id) => LIVE_DATA.artworks.find((w) => w.id === id))
      .filter(Boolean);
    const lead = items[0];
    const rest = items.slice(1);

    appEl.innerHTML = `
      <div class="page-enter">
        <section class="page-section">
          <div class="container">
            <div class="collection-back">
              <a href="#/collections" class="arrow-link">${BACK_ARROW_SVG} ${t("collections.backToCollections")}</a>
            </div>

            <div class="collection-hero-split">
              <div>
                <div class="hairline-rule"></div>
                <p class="section-label">${localized(col.subtitle)} · ${col.year}</p>
                <h1 class="page-title-lg">${localized(col.title)}</h1>
                <p class="page-intro" style="margin-top:20px;margin-bottom:0;">${localized(col.description)}</p>
              </div>
              ${
                lead
                  ? `
                <div class="collection-lead-card" data-col-idx="0">
                  <img src="${lead.fullImage || lead.image}" alt="${localized(lead.title)}" />
                  <div class="museum-card-meta" style="text-align:left;">
                    <h2 class="museum-card-title">${localized(lead.title)}</h2>
                    <p class="museum-card-detail">${localized(lead.medium)} · ${lead.dimensions} · ${lead.year}</p>
                  </div>
                </div>`
                  : ""
              }
            </div>

            <div class="collection-staggered">
              ${rest
                .map(
                  (work, idx) => `
                <div class="stagger-item ${rest.length === 1 ? "full-span" : ""}" data-col-idx="${idx + 1}">
                  <img src="${work.image}" alt="${localized(work.title)}" loading="lazy" />
                  <div class="museum-card-meta" style="text-align:left;">
                    <h2 class="museum-card-title">${localized(work.title)}</h2>
                    <p class="museum-card-detail">${localized(work.medium)} · ${work.dimensions} · ${work.year}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </section>
      </div>
    `;

    appEl.querySelectorAll("[data-col-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(items, Number(el.dataset.colIdx));
      });
    });
  }

  function renderLibrary() {
    appEl.innerHTML = `
      <div class="page-enter">
        <section class="page-section" style="padding-bottom: 56px;">
          <div class="container">
            <div class="library-hero-row">
              <div>
                <div class="hairline-rule"></div>
                <h1 class="section-label">${t("library.label")}</h1>
                <p class="page-intro" style="margin-bottom:0;">
                  ${
                    state.lang === "vi"
                      ? "Tuyển tập bài viết giám tuyển, phê bình mỹ thuật và tư liệu báo chí về thực hành hội họa và gốm của Iris Sa."
                      : "Curatorial essays, art criticism, and selected press documentation covering Iris Sa’s paintings and ceramics."
                  }
                </p>
              </div>
              <img class="library-hero-img" src="assets/images/painting-lotus-pond.jpg" alt="Twilight Lotus Sanctuary — Iris Sa" />
            </div>
          </div>
        </section>

        <section class="newsroom-band">
          <div class="container newsroom-grid">
            <div>
              <div class="hairline-rule"></div>
              <h2 class="section-label">${t("library.newsroom")}</h2>
            </div>

            <div class="newsroom-list">
              ${LIVE_DATA.articles
                .map(
                  (art) => `
                <article class="article-item">
                  <p class="article-meta">${art.date} · ${art.source}</p>
                  <h3 class="article-title">${localized(art.title)}</h3>
                  <p class="article-excerpt">${localized(art.excerpt)}</p>
                  <div class="article-actions">
                    <button type="button" class="arrow-link" data-article-id="${art.id}">
                      ${t("library.readMore")} ${ARROW_SVG}
                    </button>
                  </div>
                </article>`
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="page-section press-list-section">
          <div class="container">
            <div class="hairline-rule"></div>
            <h2 class="section-label">${t("library.pressLinksTitle")}</h2>
            <div>
              ${LIVE_DATA.cvData.press
                .map(
                  (p) => `
                <div class="press-row">
                  <span class="press-pub">${p.publication}</span>
                  <span class="press-title">${p.title}</span>
                  <span class="press-year">${p.year}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </section>
      </div>
    `;

    bindArticleButtons();
  }

  function renderExhibitions() {
    appEl.innerHTML = `
      <div class="page-enter">
        <section class="page-section">
          <div class="container">
            <div class="hairline-rule"></div>
            <h1 class="section-label">${t("exhibitions.label")}</h1>
            <p class="page-intro">${t("exhibitions.intro")}</p>

            ${LIVE_DATA.exhibitionsList
              .map(
                (exh) => `
              <article class="exhibition-block">
                <div>
                  <p class="exhibition-type">${localized(exh.type)}</p>
                  <h2 class="exhibition-heading">${localized(exh.title)}</h2>
                  <ul class="exhibition-facts">
                    <li><strong>${t("exhibitions.curatorLabel")}:</strong> ${exh.curator}</li>
                    <li><strong>${t("exhibitions.venueLabel")}:</strong> ${localized(exh.venue)}</li>
                    <li><strong>${t("exhibitions.dateLabel")}:</strong> ${localized(exh.date)}</li>
                  </ul>
                  <p style="color:var(--ink-soft);margin:0 0 28px;">${localized(exh.description)}</p>
                  <a href="#/contact" class="arrow-link">${t("exhibitions.inquireCta")} ${ARROW_SVG}</a>
                </div>
                <div class="exhibition-media-stack">
                  <img src="${exh.image}" alt="${localized(exh.title)}" data-exh-img="${exh.image}" data-exh-title="${localized(exh.title)}" />
                  ${
                    exh.secondaryImage
                      ? `<img src="${exh.secondaryImage}" alt="${localized(exh.title)} — View II" data-exh-img="${exh.secondaryImage}" data-exh-title="${localized(exh.title)}" />`
                      : ""
                  }
                </div>
              </article>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;

    appEl.querySelectorAll("[data-exh-img]").forEach((img) => {
      img.addEventListener("click", () => {
        openLightbox(
          [
            {
              image: img.dataset.exhImg,
              fullImage: img.dataset.exhImg,
              title: { vi: img.dataset.exhTitle, en: img.dataset.exhTitle },
              medium: { vi: "Ảnh không gian triển lãm", en: "Exhibition installation view" },
              dimensions: "",
              year: "2025–2026",
              note: { vi: "", en: "" }
            }
          ],
          0
        );
      });
    });
  }

  function renderContact() {
    appEl.innerHTML = `
      <div class="page-enter">
        <section class="page-section">
          <div class="container contact-layout">
            <div>
              <div class="hairline-rule"></div>
              <h1 class="section-label">${t("contact.label")}</h1>
              <h2 class="page-title-lg">${t("contact.heading")}</h2>
              <p class="page-intro" style="margin-top:16px;">${t("contact.intro")}</p>
              <p class="footer-text"><strong>Studio:</strong> ${t("footer.studioAddress")}</p>
              <p class="footer-text"><strong>Email:</strong> <a href="mailto:${LIVE_DATA.artist.email || "studio@irissa-art.com"}" class="underline-link">${LIVE_DATA.artist.email || "studio@irissa-art.com"}</a></p>
            </div>

            <div id="contact-form-wrap">
              <form class="contact-form" id="contact-form">
                <div class="form-row-2">
                  <div class="field-group">
                    <label for="firstName">${t("contact.firstName")}</label>
                    <input type="text" id="firstName" name="firstName" required />
                  </div>
                  <div class="field-group">
                    <label for="lastName">${t("contact.lastName")}</label>
                    <input type="text" id="lastName" name="lastName" required />
                  </div>
                </div>

                <div class="field-group">
                  <label for="email">${t("contact.email")}</label>
                  <input type="email" id="email" name="email" required />
                </div>

                <div class="field-group">
                  <label for="subject">${t("contact.subject")}</label>
                  <input type="text" id="subject" name="subject" />
                </div>

                <div class="field-group">
                  <label for="message">${t("contact.message")}</label>
                  <textarea id="message" name="message" required></textarea>
                </div>

                <button type="submit" class="pill-submit-btn">${t("contact.submit")}</button>
              </form>
            </div>
          </div>
        </section>
      </div>
    `;

    const form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector("button[type='submit']");
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = state.lang === "vi" ? "Đang gửi..." : "Sending...";
        }
        const payload = {
          firstName: form.firstName.value,
          lastName: form.lastName.value,
          email: form.email.value,
          subject: form.subject.value,
          message: form.message.value
        };
        try {
          if (window.FIREBASE_PORTFOLIO?.submitInquiry) {
            await window.FIREBASE_PORTFOLIO.submitInquiry(payload);
          }
          const wrap = document.getElementById("contact-form-wrap");
          wrap.innerHTML = `
            <div class="contact-success">
              <h3>${t("contact.successTitle")}</h3>
              <p style="color:var(--ink-soft);margin-bottom:28px;">${
                state.lang === "vi"
                  ? "Tin nhắn của bạn đã được lưu an toàn vào hệ thống quản trị Firebase của studio Iris Sa. Chúng tôi sẽ phản hồi sớm nhất."
                  : "Your message has been delivered securely to Iris Sa’s studio archive. We will respond shortly."
              }</p>
              <button type="button" class="arrow-link" id="reset-contact-btn">${t("contact.sendAnother")} ${ARROW_SVG}</button>
            </div>
          `;
          document.getElementById("reset-contact-btn").addEventListener("click", renderContact);
        } catch (err) {
          console.error("Inquiry submit failed:", err);
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t("contact.submit");
          }
          alert(
            state.lang === "vi"
              ? "Không thể gửi tin nhắn lúc này. Vui lòng thử lại sau."
              : "Could not submit your inquiry right now. Please try again."
          );
        }
      });
    }
  }

  // =========================================================================
  // MODALS (Lightbox, Article Reader, Printable Artist CV)
  // =========================================================================

  function openLightbox(items, index) {
    state.lightboxItems = items;
    state.lightboxIndex = index;
    updateLightboxView();
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function updateLightboxView() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.fullImage || item.image;
    lightboxImg.alt = localized(item.title);
    lightboxTitle.textContent = localized(item.title);
    const parts = [localized(item.medium), item.dimensions, item.year].filter(Boolean);
    lightboxMeta.textContent = parts.join(" · ");
    lightboxNote.textContent = localized(item.note);

    const multi = state.lightboxItems.length > 1;
    document.getElementById("lightbox-prev").style.display = multi ? "flex" : "none";
    document.getElementById("lightbox-next").style.display = multi ? "flex" : "none";
  }

  function closeLightbox() {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function bindArticleButtons() {
    appEl.querySelectorAll("[data-article-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const art = LIVE_DATA.articles.find((a) => a.id === btn.dataset.articleId);
        if (!art) return;
        readerKicker.textContent = art.source;
        readerPrintBtn.style.display = "none";
        readerBody.innerHTML = `
          <h2>${localized(art.title)}</h2>
          <p class="reader-date">${art.date} · Iris Sa (Phượng Nguyễn)</p>
          ${localized(art.body)
            .map((p) => `<p>${p}</p>`)
            .join("")}
        `;
        openReaderModal();
      });
    });
  }

  function openCvModal() {
    readerKicker.textContent = t("modal.cvKicker");
    readerPrintBtn.style.display = "inline-block";
    readerPrintBtn.textContent = t("modal.printCv");
    readerBody.innerHTML = `
      <h2>Iris Sa (Phượng Nguyễn)</h2>
      <p class="reader-date">${
        state.lang === "vi" ? "Sinh năm 1998 · Hà Nội, Việt Nam" : "Born 1998 · Hanoi, Vietnam"
      }</p>
      <p>${t("home.aboutLead")}</p>
      <h3 class="cv-column-title" style="margin-top:28px;">${t("about.soloTitle")}</h3>
      <ul class="cv-list">
        ${LIVE_DATA.cvData.solo
          .map((item) => `<li><span class="cv-year">${item.year}</span><span>${localized(item)}</span></li>`)
          .join("")}
      </ul>
      <h3 class="cv-column-title" style="margin-top:28px;">${t("about.groupTitle")}</h3>
      <ul class="cv-list">
        ${LIVE_DATA.cvData.group
          .map((item) => `<li><span class="cv-year">${item.year}</span><span>${localized(item)}</span></li>`)
          .join("")}
      </ul>
      <h3 class="cv-column-title" style="margin-top:28px;">${t("library.pressLinksTitle")}</h3>
      <ul class="cv-list">
        ${LIVE_DATA.cvData.press
          .map((p) => `<li><span class="cv-year">${p.year}</span><span><strong>${p.publication}</strong> — ${p.title}</span></li>`)
          .join("")}
      </ul>
    `;
    openReaderModal();
  }

  function openReaderModal() {
    readerModal.classList.add("open");
    readerModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeReaderModal() {
    readerModal.classList.remove("open");
    readerModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // =========================================================================
  // ROUTER
  // =========================================================================

  function renderCurrentRoute(scrollTop = true) {
    stopHeroTimer();
    closeMobileMenu();

    const route = getRoute();
    updateActiveNav(route);
    updateStaticTranslations();

    if (route === "/" || route === "") {
      renderHome();
    } else if (route === "/about") {
      renderAbout();
    } else if (route === "/featured-works") {
      renderFeaturedWorks();
    } else if (route === "/collections") {
      renderCollections();
    } else if (route.startsWith("/collections/")) {
      const slug = route.replace("/collections/", "");
      renderCollectionDetail(slug);
    } else if (route === "/library") {
      renderLibrary();
    } else if (route === "/exhibitions") {
      renderExhibitions();
    } else if (route === "/contact") {
      renderContact();
    } else {
      renderHome();
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  // =========================================================================
  // GLOBAL EVENT LISTENERS
  // =========================================================================

  window.addEventListener("hashchange", () => renderCurrentRoute(true));

  window.addEventListener("scroll", () => {
    headerEl.classList.toggle("scrolled", window.scrollY > 12);
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang !== state.lang) {
        state.lang = nextLang;
        renderCurrentRoute(false);
      }
    });
  });

  const openCvFooterBtn = document.getElementById("open-cv-footer");
  if (openCvFooterBtn) openCvFooterBtn.addEventListener("click", openCvModal);

  // Lightbox controls
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    updateLightboxView();
  });
  document.getElementById("lightbox-next").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    updateLightboxView();
  });
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Reader controls
  document.getElementById("reader-close").addEventListener("click", closeReaderModal);
  readerPrintBtn.addEventListener("click", () => window.print());
  readerModal.addEventListener("click", (e) => {
    if (e.target === readerModal) closeReaderModal();
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (lightboxModal.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
        updateLightboxView();
      }
      if (e.key === "ArrowRight") {
        state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
        updateLightboxView();
      }
    } else if (readerModal.classList.contains("open")) {
      if (e.key === "Escape") closeReaderModal();
    }
  });

  // Initial render (instant paint from defaults, then seamless live hydrate from Firestore)
  renderCurrentRoute(false);

  async function bootFirebaseData() {
    let attempts = 0;
    while (!window.FIREBASE_PORTFOLIO && attempts < 40) {
      await new Promise((r) => setTimeout(r, 50));
      attempts++;
    }
    if (window.FIREBASE_PORTFOLIO?.hydrateSiteData) {
      const updated = await window.FIREBASE_PORTFOLIO.hydrateSiteData(SITE_DATA);
      if (updated && updated._source === "firestore") {
        LIVE_DATA = updated;
        renderCurrentRoute(false);
      }
    }
  }
  bootFirebaseData();
})();
