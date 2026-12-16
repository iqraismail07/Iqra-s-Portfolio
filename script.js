/**
 * ============================================================================
 * PORTFOLIO RENDERER & INTERACTIVITY (script.js)
 * ============================================================================
 * Reads window.PORTFOLIO_CONTENT from content.js, escapes/sanitizes all
 * text and URLs before rendering, hides empty sections/links automatically,
 * and handles navigation, scroll-spy highlights, certificate previews, and form.
 */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /**
   * Escapes special HTML characters in a string so dynamic text can never
   * be interpreted as HTML markup.
   */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Returns trimmed text safely (empty string for non-strings/null).
   */
  function cleanText(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  /**
   * Detects placeholder strings such as "[University Name]" or "[https://...]".
   */
  function isPlaceholder(value) {
    const text = cleanText(value);
    return text.startsWith("[") && text.endsWith("]");
  }

  /**
   * Validates URLs and relative file paths to prevent javascript: or data: injection.
   * Returns null if empty, placeholder, or unsafe.
   */
  function sanitizeUrl(rawUrl, options) {
    const opts = options || {};
    const url = cleanText(rawUrl);
    if (!url || isPlaceholder(url)) {
      return null;
    }

    if (opts.allowMailto && url.toLowerCase().startsWith("mailto:")) {
      return url;
    }

    // Allow safe relative paths like "images/photo.jpg" or "cv/Iqra_Ismail_CV.pdf"
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url) && !url.startsWith("//")) {
      return url;
    }

    try {
      const parsed = new URL(url, window.location.href);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (_) {
      return null;
    }

    return null;
  }

  /**
   * Helper to create a DOM element with safe textContent (never innerHTML).
   */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (text !== undefined && text !== null) {
      void escapeHtml(text);
      el.textContent = String(text);
    }
    return el;
  }

  /**
   * Builds small inline SVG icons safely using createElementNS (no user input).
   */
  function createSvgIcon(kind) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");

    function addPath(d, isFilled) {
      const p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", d);
      if (isFilled) {
        p.setAttribute("fill", "currentColor");
        p.setAttribute("stroke", "none");
      }
      svg.appendChild(p);
    }

    function addRect(x, y, w, h, rx) {
      const r = document.createElementNS(SVG_NS, "rect");
      r.setAttribute("x", String(x));
      r.setAttribute("y", String(y));
      r.setAttribute("width", String(w));
      r.setAttribute("height", String(h));
      if (rx) r.setAttribute("rx", String(rx));
      svg.appendChild(r);
    }

    function addCircle(cx, cy, rVal) {
      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", String(cx));
      c.setAttribute("cy", String(cy));
      c.setAttribute("r", String(rVal));
      svg.appendChild(c);
    }

    if (kind === "github") {
      addPath(
        "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
        true
      );
    } else if (kind === "linkedin") {
      addPath(
        "M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z",
        true
      );
    } else if (kind === "mail") {
      addRect(3, 5, 18, 14, 2);
      addPath("M3 7l9 6 9-6");
    } else if (kind === "link-linkedin") {
      addRect(3, 3, 18, 18, 3);
      addPath("M8 11v5");
      addPath("M8 8v.01");
      addPath("M12 16v-5");
      addPath("M16 16v-3a2 2 0 00-4 0");
    } else if (kind === "link-github") {
      addPath("M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21");
    } else if (kind === "database") {
      addPath("M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z");
      addPath("M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6");
      addPath("M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6");
    } else if (kind === "web") {
      addCircle(12, 12, 9);
      addPath("M3.6 9h16.8");
      addPath("M3.6 15h16.8");
      addPath("M12 3a14 14 0 010 18");
      addPath("M12 3a14 14 0 000 18");
    } else if (kind === "math") {
      addPath("M18 5H6l6 7-6 7h12");
    } else if (kind === "applied") {
      addPath("M3 19h18");
      addPath("M5 21V5");
      addPath("M5 16c3-7 5-7 8-1s5 2 7-7");
    } else if (kind === "interests") {
      addPath("M12 3l2.6 5.3 5.9.9-4.3 4.2 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.2 5.9-.9L12 3z");
    } else if (kind === "leadership") {
      addCircle(12, 8, 5);
      addPath("M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5");
    } else if (kind === "tools") {
      addPath("M14.7 6.3a4 4 0 00-5.4 5.4l-5.6 5.6a1.5 1.5 0 002.1 2.1l5.6-5.6a4 4 0 005.4-5.4l-2.3 2.3-2.1-2.1 2.3-2.3z");
    } else {
      // "code" default icon
      addPath("M8 8l-4 4 4 4");
      addPath("M16 8l4 4-4 4");
      addPath("M13.5 5l-3 14");
    }

    return svg;
  }

  function getSkillIconKind(categoryName) {
    const c = cleanText(categoryName).toLowerCase();
    if (c.includes("applied")) return "applied";
    if (c.includes("math") || c.includes("stat")) return "math";
    if (c.includes("data") || c.includes("sql")) return "database";
    if (c.includes("web") || c.includes("front")) return "web";
    if (c.includes("tool")) return "tools";
    return "code";
  }

  /**
   * Computes 1-2 uppercase initials from a full name.
   */
  function getInitials(name) {
    const parts = cleanText(name).split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "II";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function setSectionVisible(sectionId, visible) {
    const section = document.getElementById(sectionId);
    if (section) {
      section.hidden = !visible;
      section.dataset.visible = visible ? "true" : "false";
    }
  }

  /**
   * Alternates dark/navy backgrounds and assigns sequential 01, 02... section
   * labels and watermarks only across visible sections.
   */
  function updateSectionChrome() {
    const sections = Array.from(document.querySelectorAll("main > section"));
    let visibleIndex = 0;

    const isTabView = document.body.classList.contains("tab-view");

    sections.forEach(function (sec) {
      sec.classList.remove("section-alt");
      if (sec.hidden) return;

      if (!isTabView && visibleIndex % 2 === 1) {
        sec.classList.add("section-alt");
      }

      const numStr = String(visibleIndex).padStart(2, "0");
      const label = sec.getAttribute("data-nav-label") || "";
      const eyebrow = sec.querySelector("[data-eyebrow]");
      const watermark = sec.querySelector("[data-watermark]");

      if (eyebrow) {
        eyebrow.textContent = "\u25C6 " + numStr + " \u00B7 " + label.toUpperCase();
      }
      if (watermark) {
        watermark.textContent = numStr;
      }

      visibleIndex += 1;
    });
  }

  /**
   * Builds the sticky navigation bar from currently visible sections.
   */
  function buildNavigation(contact) {
    const navList = document.getElementById("nav-links");
    if (navList) {
      navList.textContent = "";
      const sections = document.querySelectorAll("main > section");
      sections.forEach(function (section, idx) {
        if (section.hidden) return;
        const label = section.getAttribute("data-nav-label");
        if (!label) return;

        const li = document.createElement("li");
        const link = createEl("a", idx === 0 ? "active" : "", label);
        link.href = "#" + section.id;
        link.dataset.target = section.id;
        link.addEventListener("click", closeMobileNav);
        li.appendChild(link);
        navList.appendChild(li);
      });
    }

    // Header right-side social icon buttons (only shown when valid URLs are set)
    const navSocial = document.getElementById("nav-social");
    if (navSocial) {
      navSocial.textContent = "";
      const safeLinkedIn = sanitizeUrl(contact.linkedin);
      const safeGithub = sanitizeUrl(contact.github);

      if (safeLinkedIn) {
        const a = createEl("a", "icon-btn");
        a.href = safeLinkedIn;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", "LinkedIn profile");
        a.appendChild(createSvgIcon("linkedin"));
        navSocial.appendChild(a);
      }

      if (safeGithub) {
        const a = createEl("a", "icon-btn");
        a.href = safeGithub;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", "GitHub profile");
        a.appendChild(createSvgIcon("github"));
        navSocial.appendChild(a);
      }
    }
  }

  function activateTab(rawId, options) {
    const opts = options || {};
    const visibleSections = Array.from(document.querySelectorAll("main > section")).filter(
      function (sec) {
        return !sec.hidden;
      }
    );
    if (visibleSections.length === 0) return;

    const cleanId = cleanText(rawId).replace(/^#/, "");
    const targetSection =
      visibleSections.find(function (sec) {
        return sec.id === cleanId;
      }) || visibleSections[0];

    visibleSections.forEach(function (sec) {
      sec.classList.toggle("active-view", sec.id === targetSection.id);
    });

    const navLinks = Array.from(document.querySelectorAll("#nav-links a"));
    navLinks.forEach(function (link) {
      const isMatch = link.dataset.target === targetSection.id;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (opts.updateHash) {
      const nextHash = "#" + targetSection.id;
      if (window.location.hash !== nextHash) {
        if (window.history && typeof window.history.pushState === "function") {
          window.history.pushState(null, "", nextHash);
        } else {
          window.location.hash = nextHash;
        }
      }
    }

    if (!opts.skipScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setupTabNavigation() {
    document.addEventListener("click", function (event) {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl || targetEl.hidden || !targetEl.matches("main > section")) return;

      event.preventDefault();
      closeMobileNav();
      activateTab(targetId, { updateHash: true, skipScroll: false });
    });

    window.addEventListener("hashchange", function () {
      activateTab(window.location.hash || "home", {
        updateHash: false,
        skipScroll: false
      });
    });

    activateTab(window.location.hash || "home", {
      updateHash: false,
      skipScroll: true
    });
  }

  function setupHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    function syncScrolled() {
      header.classList.toggle("scrolled", window.scrollY > 18);
    }

    window.addEventListener("scroll", syncScrolled, { passive: true });
    syncScrolled();
  }

  function closeMobileNav() {
    const nav = document.getElementById("primary-nav");
    const toggle = document.getElementById("nav-toggle");
    if (nav && toggle) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  }

  function setupMobileNav() {
    const nav = document.getElementById("primary-nav");
    const toggle = document.getElementById("nav-toggle");
    if (!nav || !toggle) return;

    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        closeMobileNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Section Renderers
     ------------------------------------------------------------------------ */

  let activeTypewriterTimer = null;

  function setupTypewriter(roleEl, phrases, fallbackText) {
    if (activeTypewriterTimer) {
      clearTimeout(activeTypewriterTimer);
      activeTypewriterTimer = null;
    }

    roleEl.textContent = "";
    const items = Array.isArray(phrases) ? phrases.map(cleanText).filter(Boolean) : [];
    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (items.length === 0 || reduceMotion) {
      const text = fallbackText || items[0] || "";
      roleEl.textContent = text;
      roleEl.hidden = !text;
      return;
    }

    roleEl.hidden = false;
    roleEl.setAttribute("aria-label", fallbackText || items[0]);

    const textSpan = createEl("span", "typing-text", "");
    const cursorSpan = createEl("span", "typing-cursor", "|");
    cursorSpan.setAttribute("aria-hidden", "true");
    roleEl.appendChild(textSpan);
    roleEl.appendChild(cursorSpan);

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function tick() {
      const currentPhrase = items[phraseIndex];

      if (!isDeleting) {
        charIndex += 1;
        textSpan.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex >= currentPhrase.length) {
          isDeleting = true;
          activeTypewriterTimer = setTimeout(tick, 1700);
          return;
        }
        activeTypewriterTimer = setTimeout(tick, 55);
      } else {
        charIndex -= 1;
        textSpan.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex <= 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % items.length;
          activeTypewriterTimer = setTimeout(tick, 320);
          return;
        }
        activeTypewriterTimer = setTimeout(tick, 30);
      }
    }

    textSpan.textContent = items[0].slice(0, 1);
    charIndex = 1;
    activeTypewriterTimer = setTimeout(tick, 75);
  }

  function renderHero(hero, visibility) {
    const name = cleanText(hero.name) || "Iqra Ismail";
    const role = cleanText(hero.role);
    const intro = cleanText(hero.intro);
    const badge = cleanText(hero.badge);
    const safeCvUrl = sanitizeUrl(hero.cvLink);
    const typingRoles = Array.isArray(hero.typingRoles)
      ? hero.typingRoles.map(cleanText).filter(Boolean)
      : [];
    const highlights = Array.isArray(hero.highlights)
      ? hero.highlights.map(cleanText).filter(Boolean)
      : [];
    const overview = Array.isArray(hero.overview)
      ? hero.overview.filter(function (item) {
          return item && (cleanText(item.label) || cleanText(item.value));
        })
      : [];

    document.title = role
      ? name + " \u2014 " + role.split("|")[0].trim() + " | Portfolio"
      : name + " | Portfolio";

    const brandEl = document.getElementById("nav-brand");
    if (brandEl) brandEl.textContent = name;

    const badgeEl = document.getElementById("hero-badge");
    if (badgeEl) {
      if (badge) {
        badgeEl.textContent = badge;
        badgeEl.hidden = false;
      } else {
        badgeEl.textContent = "";
        badgeEl.hidden = true;
      }
    }

    const nameEl = document.getElementById("hero-name");
    if (nameEl) nameEl.textContent = name;

    const roleEl = document.getElementById("hero-role");
    if (roleEl) {
      setupTypewriter(roleEl, typingRoles, role);
    }

    const introEl = document.getElementById("hero-intro");
    if (introEl) {
      introEl.textContent = intro;
      introEl.hidden = !intro;
    }

    const highlightsEl = document.getElementById("hero-highlights");
    if (highlightsEl) {
      highlightsEl.textContent = "";
      if (highlights.length > 0) {
        highlights.forEach(function (item) {
          highlightsEl.appendChild(createEl("li", "pill", item));
        });
        highlightsEl.hidden = false;
      } else {
        highlightsEl.hidden = true;
      }
    }

    const portraitNameEl = document.getElementById("portrait-name");
    if (portraitNameEl) portraitNameEl.textContent = name;

    const portraitRoleEl = document.getElementById("portrait-role");
    if (portraitRoleEl) {
      portraitRoleEl.textContent = role ? role.split("|")[0].trim() : "";
      portraitRoleEl.hidden = !role;
    }

    // Buttons: View projects, View CV, Download CV, Contact me
    const actionsEl = document.getElementById("hero-actions");
    if (actionsEl) {
      actionsEl.textContent = "";

      if (visibility.projects) {
        const projBtn = createEl("a", "btn btn-primary", "View projects \u2192");
        projBtn.href = "#projects";
        actionsEl.appendChild(projBtn);
      }

      if (safeCvUrl) {
        const viewCvLabel = cleanText(hero.cvViewText) || "View CV";
        const viewCvBtn = createEl("button", "btn btn-secondary", viewCvLabel);
        viewCvBtn.type = "button";
        viewCvBtn.addEventListener("click", function () {
          openCvModal(name + " \u2014 Curriculum Vitae", safeCvUrl);
        });
        actionsEl.appendChild(viewCvBtn);

        const cvLabel = cleanText(hero.cvButtonText) || "Download CV";
        const cvBtn = createEl("a", "btn btn-outline", cvLabel);
        cvBtn.href = safeCvUrl;
        cvBtn.setAttribute("download", "");
        cvBtn.target = "_blank";
        cvBtn.rel = "noopener noreferrer";
        actionsEl.appendChild(cvBtn);
      }

      if (visibility.contact) {
        const contactBtn = createEl("a", "btn btn-outline", "Contact me");
        contactBtn.href = "#contact";
        actionsEl.appendChild(contactBtn);
      }
    }

    // Round Photo with automatic initials fallback
    const avatarEl = document.getElementById("hero-avatar");
    if (avatarEl) {
      avatarEl.textContent = "";
      const safePhoto = sanitizeUrl(hero.photo);

      function showInitials() {
        avatarEl.textContent = "";
        avatarEl.appendChild(createEl("span", "avatar-initials", getInitials(name)));
      }

      if (safePhoto) {
        const img = document.createElement("img");
        img.className = "avatar-img";
        img.src = safePhoto;
        img.alt = name + " profile photo";
        img.addEventListener("error", showInitials);
        avatarEl.appendChild(img);
      } else {
        showInitials();
      }
    }

    // Home Overview Bento Strip
    const overviewEl = document.getElementById("home-overview");
    if (overviewEl) {
      overviewEl.textContent = "";
      if (overview.length > 0) {
        const grid = createEl("div", "home-overview-grid");

        overview.forEach(function (item) {
          const target = cleanText(item.target);
          const targetId = target.startsWith("#") ? target.slice(1) : "";
          const targetSection = targetId ? document.getElementById(targetId) : null;
          const isNavigable = Boolean(targetSection && !targetSection.hidden);

          const card = createEl(
            isNavigable ? "a" : "div",
            "card overview-card"
          );
          if (isNavigable) {
            card.href = "#" + targetId;
          }

          const head = createEl("div", "overview-card-head");
          const iconBox = createEl("span", "overview-icon");
          iconBox.appendChild(createSvgIcon(cleanText(item.icon) || "code"));
          head.appendChild(iconBox);

          const label = cleanText(item.label);
          if (label) {
            head.appendChild(createEl("span", "overview-label", label));
          }

          if (isNavigable) {
            head.appendChild(createEl("span", "overview-arrow", "\u2192"));
          }
          card.appendChild(head);

          const value = cleanText(item.value);
          if (value) {
            card.appendChild(createEl("h3", "overview-value", value));
          }

          const detail = cleanText(item.detail);
          if (detail) {
            card.appendChild(createEl("p", "overview-detail", detail));
          }

          grid.appendChild(card);
        });

        overviewEl.appendChild(grid);
        overviewEl.hidden = false;
      } else {
        overviewEl.hidden = true;
      }
    }
  }

  function renderAbout(about) {
    const container = document.getElementById("about-content");
    if (!container) return false;
    container.textContent = "";

    const bio = cleanText(about.bio);
    const highlights = Array.isArray(about.highlights)
      ? about.highlights.filter(function (item) {
          return item && (cleanText(item.label) || cleanText(item.value));
        })
      : [];
    const interests = Array.isArray(about.interests)
      ? about.interests.map(cleanText).filter(Boolean)
      : [];
    const languages = Array.isArray(about.languages)
      ? about.languages.map(cleanText).filter(Boolean)
      : [];
    const leadership = Array.isArray(about.leadership)
      ? about.leadership.filter(function (item) {
          return item && (cleanText(item.role) || cleanText(item.organization));
        })
      : [];

    if (
      !bio &&
      highlights.length === 0 &&
      interests.length === 0 &&
      languages.length === 0 &&
      leadership.length === 0
    ) {
      return false;
    }

    if (bio) {
      const bioCard = createEl("div", "card about-bio-card");
      bioCard.appendChild(createEl("p", "about-bio", bio));
      container.appendChild(bioCard);
    }

    if (highlights.length > 0) {
      const highlightsGrid = createEl("div", "about-highlights");
      highlights.forEach(function (item) {
        const card = createEl("div", "card about-highlight-card");
        const label = cleanText(item.label);
        const value = cleanText(item.value);
        const detail = cleanText(item.detail);
        if (label) card.appendChild(createEl("span", "about-highlight-label", label));
        if (value) card.appendChild(createEl("h3", "about-highlight-value", value));
        if (detail) card.appendChild(createEl("p", "about-highlight-detail", detail));
        highlightsGrid.appendChild(card);
      });
      container.appendChild(highlightsGrid);
    }

    if (interests.length > 0 || languages.length > 0 || leadership.length > 0) {
      const cols = createEl(
        "div",
        leadership.length > 1 && (interests.length > 0 || languages.length > 0)
          ? "about-columns has-wide-leadership"
          : "about-columns"
      );
      let cardIndex = 1;

      function createAboutBentoCard(title, subtitle, iconKind, extraClass) {
        const card = createEl(
          "div",
          extraClass ? "card about-card " + extraClass : "card about-card"
        );
        card.appendChild(
          createEl(
            "span",
            "index-badge coursework-badge",
            String(cardIndex).padStart(2, "0")
          )
        );
        cardIndex += 1;

        const tile = createEl("div", "icon-tile");
        tile.appendChild(createSvgIcon(iconKind));
        card.appendChild(tile);

        card.appendChild(createEl("h3", "skill-title", title));
        if (subtitle) {
          card.appendChild(createEl("p", "skill-subtitle", subtitle));
        }
        return card;
      }

      if (interests.length > 0) {
        const card = createAboutBentoCard(
          "Interests",
          "Focus Areas & Curiosity",
          "interests"
        );
        const list = createEl("ul", "pill-list");
        interests.forEach(function (item) {
          list.appendChild(createEl("li", "pill", item));
        });
        card.appendChild(list);
        cols.appendChild(card);
      }

      if (languages.length > 0) {
        const card = createAboutBentoCard(
          "Languages",
          "Communication",
          "web"
        );
        const list = createEl("ul", "pill-list");
        languages.forEach(function (lang) {
          list.appendChild(createEl("li", "pill", lang));
        });
        card.appendChild(list);
        cols.appendChild(card);
      }

      if (leadership.length > 0) {
        const isWide = leadership.length > 1;
        const card = createAboutBentoCard(
          "Leadership & Involvement",
          "Responsibility, Teamwork & Speaking",
          "leadership",
          isWide ? "about-card-wide" : ""
        );
        const list = createEl(
          "div",
          isWide ? "leadership-list leadership-grid" : "leadership-list"
        );

        leadership.forEach(function (item) {
          const entry = createEl("div", "leadership-item");
          const titleText = [cleanText(item.role), cleanText(item.organization)]
            .filter(Boolean)
            .join(" \u2014 ");
          if (titleText) {
            entry.appendChild(createEl("h4", "card-title", titleText));
          }
          const period = cleanText(item.period);
          if (period) {
            entry.appendChild(createEl("span", "period-pill", period));
          }
          const desc = cleanText(item.description);
          if (desc) {
            entry.appendChild(createEl("p", "card-text", desc));
          }
          list.appendChild(entry);
        });

        card.appendChild(list);
        cols.appendChild(card);
      }

      container.appendChild(cols);
    }

    return true;
  }

  function renderEducation(educationList) {
    const container = document.getElementById("education-list");
    const courseworkContainer = document.getElementById("education-coursework");
    if (!container) return false;
    container.textContent = "";
    if (courseworkContainer) {
      courseworkContainer.textContent = "";
      courseworkContainer.hidden = true;
    }

    const items = Array.isArray(educationList)
      ? educationList.filter(function (ed) {
          return ed && (cleanText(ed.degree) || cleanText(ed.institution));
        })
      : [];

    if (items.length === 0) return false;

    const allCoursework = [];

    items.forEach(function (ed) {
      const card = createEl("article", "card timeline-card");
      const degree = cleanText(ed.degree);
      const institution = cleanText(ed.institution);
      const department = cleanText(ed.department);
      const period = cleanText(ed.period);
      const cgpa = cleanText(ed.cgpa);
      const details = cleanText(ed.details);

      const topRow = createEl("div", "timeline-top");
      if (degree) topRow.appendChild(createEl("h3", "card-title", degree));

      if (period || cgpa) {
        const badges = createEl("div", "edu-badges");
        if (period) badges.appendChild(createEl("span", "period-pill", period));
        if (cgpa) badges.appendChild(createEl("span", "cgpa-badge", "CGPA " + cgpa));
        topRow.appendChild(badges);
      }

      card.appendChild(topRow);

      if (institution) card.appendChild(createEl("p", "card-subtitle", institution));
      if (department) card.appendChild(createEl("p", "edu-dept", department));
      if (details) card.appendChild(createEl("p", "card-text", details));

      // Degree Progress Bar (Completed vs Remaining Semesters)
      if (ed.progress && Number(ed.progress.totalSemesters) > 0) {
        const total = Math.max(1, Math.floor(Number(ed.progress.totalSemesters)));
        const rawCompleted = Math.floor(Number(ed.progress.completedSemesters) || 0);
        const completed = Math.min(total, Math.max(0, rawCompleted));
        const remaining = total - completed;
        const pct = Math.round((completed / total) * 1000) / 10;
        const remPct = Math.round((100 - pct) * 10) / 10;
        const statusLabel = cleanText(ed.progress.statusLabel);

        const progWrap = createEl("div", "degree-progress");

        const header = createEl("div", "progress-header");
        header.appendChild(
          createEl(
            "span",
            "progress-title",
            "Degree Progress \u2014 " + completed + " of " + total + " Semesters"
          )
        );
        header.appendChild(
          createEl("span", "progress-stats", pct + "% Completed \u2022 " + remaining + " Remaining")
        );
        progWrap.appendChild(header);

        const track = createEl("div", "progress-track");
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", "Degree completion progress");
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", String(total));
        track.setAttribute("aria-valuenow", String(completed));

        const fill = createEl("div", "progress-fill");
        fill.style.width = pct + "%";
        track.appendChild(fill);
        progWrap.appendChild(track);

        const legend = createEl("div", "progress-legend");
        legend.appendChild(
          createEl(
            "span",
            "",
            statusLabel || "Completed: " + completed + " Semesters"
          )
        );
        legend.appendChild(
          createEl("span", "", remaining + " Semesters Remaining (" + remPct + "% left)")
        );
        progWrap.appendChild(legend);

        if (total <= 12) {
          const steps = createEl("div", "semester-steps");
          for (let s = 1; s <= total; s += 1) {
            let stepClass = "sem-step";
            let label = "Sem " + s;
            if (s <= completed) {
              stepClass += " done";
            } else if (s === completed + 1) {
              stepClass += " next";
              label = "Sem " + s + " (Running)";
            }
            steps.appendChild(createEl("div", stepClass, label));
          }
          progWrap.appendChild(steps);
        }

        card.appendChild(progWrap);
      }

      if (Array.isArray(ed.coursework)) {
        ed.coursework.forEach(function (group) {
          if (
            group &&
            cleanText(group.category) &&
            Array.isArray(group.subjects) &&
            group.subjects.map(cleanText).filter(Boolean).length > 0
          ) {
            allCoursework.push({
              category: cleanText(group.category),
              subjects: group.subjects.map(cleanText).filter(Boolean)
            });
          }
        });
      }

      container.appendChild(card);
    });

    if (courseworkContainer && allCoursework.length > 0) {
      courseworkContainer.hidden = false;
      courseworkContainer.appendChild(
        createEl("h3", "coursework-heading", "Coursework & Subjects")
      );

      const grid = createEl("div", "coursework-grid");
      allCoursework.forEach(function (group, idx) {
        const card = createEl("div", "card coursework-card");
        card.appendChild(
          createEl("span", "index-badge coursework-badge", String(idx + 1).padStart(2, "0"))
        );

        const tile = createEl("div", "icon-tile");
        tile.appendChild(createSvgIcon(getSkillIconKind(group.category)));
        card.appendChild(tile);

        card.appendChild(createEl("h4", "skill-title", group.category));
        card.appendChild(
          createEl(
            "p",
            "skill-subtitle",
            group.subjects.length + " Core Subjects"
          )
        );

        const list = createEl("ul", "pill-list");
        group.subjects.forEach(function (subject) {
          list.appendChild(createEl("li", "pill", subject));
        });
        card.appendChild(list);
        grid.appendChild(card);
      });

      courseworkContainer.appendChild(grid);
    }

    return true;
  }

  function renderSkills(skillGroups) {
    const container = document.getElementById("skills-grid");
    if (!container) return false;
    container.textContent = "";

    const groups = Array.isArray(skillGroups)
      ? skillGroups.filter(function (g) {
          return (
            g &&
            cleanText(g.category) &&
            Array.isArray(g.items) &&
            g.items.map(cleanText).filter(Boolean).length > 0
          );
        })
      : [];

    if (groups.length === 0) return false;

    groups.forEach(function (group) {
      const category = cleanText(group.category);
      const subtitle = cleanText(group.subtitle);
      const card = createEl("div", "card skill-card");

      const tile = createEl("div", "icon-tile");
      tile.appendChild(createSvgIcon(getSkillIconKind(category)));
      card.appendChild(tile);

      card.appendChild(createEl("h3", "skill-title", category));
      if (subtitle) {
        card.appendChild(createEl("p", "skill-subtitle", subtitle));
      }

      const list = createEl("ul", "pill-list");
      group.items.map(cleanText).filter(Boolean).forEach(function (skill) {
        list.appendChild(createEl("li", "pill", skill));
      });

      card.appendChild(list);
      container.appendChild(card);
    });

    return true;
  }

  function renderProjects(projectList) {
    const container = document.getElementById("projects-grid");
    if (!container) return false;
    container.textContent = "";

    const projects = Array.isArray(projectList)
      ? projectList.filter(function (p) {
          return p && cleanText(p.title);
        })
      : [];

    if (projects.length === 0) return false;

    projects.forEach(function (proj, index) {
      const card = createEl("article", "card project-card");

      const safeShot = sanitizeUrl(proj.screenshot);
      if (safeShot) {
        const img = document.createElement("img");
        img.className = "project-screenshot";
        img.src = safeShot;
        img.alt = cleanText(proj.title) + " screenshot";
        img.loading = "lazy";
        img.addEventListener("error", function () {
          img.remove();
        });
        card.appendChild(img);
      }

      const topRow = createEl("div", "project-top");
      topRow.appendChild(createEl("h3", "card-title", cleanText(proj.title)));
      topRow.appendChild(
        createEl("span", "index-badge", String(index + 1).padStart(2, "0"))
      );
      card.appendChild(topRow);

      const desc = cleanText(proj.description);
      if (desc) {
        card.appendChild(createEl("p", "card-text", desc));
      }

      const tags = Array.isArray(proj.tags)
        ? proj.tags.map(cleanText).filter(Boolean)
        : [];
      const category = cleanText(proj.category);

      if (tags.length > 0) {
        const tagWrap = createEl("div", "project-tags");
        tags.forEach(function (tag) {
          tagWrap.appendChild(createEl("span", "tag", tag));
        });
        card.appendChild(tagWrap);
      }

      const rawGithub = cleanText(proj.githubUrl);
      const rawDemo = cleanText(proj.demoUrl);
      const safeGithub = sanitizeUrl(rawGithub);
      const safeDemo = sanitizeUrl(rawDemo);

      if (rawGithub || rawDemo) {
        const linksWrap = createEl("div", "project-links");

        if (safeGithub) {
          const ghBtn = createEl("a", "btn btn-secondary btn-sm", "GitHub \u2197");
          ghBtn.href = safeGithub;
          ghBtn.target = "_blank";
          ghBtn.rel = "noopener noreferrer";
          linksWrap.appendChild(ghBtn);
        } else if (isPlaceholder(rawGithub)) {
          linksWrap.appendChild(
            createEl("span", "placeholder-hint", "GitHub: " + rawGithub)
          );
        }

        if (safeDemo) {
          const demoBtn = createEl("a", "btn btn-primary btn-sm", "Live Demo \u2197");
          demoBtn.href = safeDemo;
          demoBtn.target = "_blank";
          demoBtn.rel = "noopener noreferrer";
          linksWrap.appendChild(demoBtn);
        } else if (isPlaceholder(rawDemo)) {
          linksWrap.appendChild(
            createEl("span", "placeholder-hint", "Demo: " + rawDemo)
          );
        }

        if (linksWrap.childNodes.length > 0) {
          card.appendChild(linksWrap);
        }
      }

      container.appendChild(card);
    });

    return true;
  }

  /* ------------------------------------------------------------------------
     Certificate Lightbox Modal & Renderer
     ------------------------------------------------------------------------ */
  function openCertModal(title, imgUrl) {
    const modal = document.getElementById("cert-modal");
    const modalTitle = document.getElementById("cert-modal-title");
    const modalImg = document.getElementById("cert-modal-img");
    const modalError = document.getElementById("cert-modal-error");
    if (!modal || !modalTitle || !modalImg || !modalError) return;

    modalTitle.textContent = title || "Certificate";
    modalError.hidden = true;
    modalImg.hidden = false;
    modalImg.alt = title || "Certificate preview";
    modalImg.src = imgUrl;

    modalImg.onerror = function () {
      modalImg.hidden = true;
      modalError.hidden = false;
    };

    modal.hidden = false;
    const closeBtn = document.getElementById("cert-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function setupCertModal() {
    const modal = document.getElementById("cert-modal");
    const closeBtn = document.getElementById("cert-modal-close");
    const backdrop = document.getElementById("cert-modal-backdrop");
    if (!modal) return;

    function closeModal() {
      modal.hidden = true;
      const modalImg = document.getElementById("cert-modal-img");
      if (modalImg) modalImg.src = "";
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     CV Preview Modal
     ------------------------------------------------------------------------ */
  function openCvModal(title, pdfUrl) {
    const modal = document.getElementById("cv-modal");
    const modalTitle = document.getElementById("cv-modal-title");
    const modalFrame = document.getElementById("cv-modal-frame");
    const openLink = document.getElementById("cv-modal-open");
    const downloadLink = document.getElementById("cv-modal-download");
    if (!modal || !modalTitle || !modalFrame) return;

    modalTitle.textContent = title || "Curriculum Vitae";
    modalFrame.src = pdfUrl + "#view=FitH";
    if (openLink) openLink.href = pdfUrl;
    if (downloadLink) downloadLink.href = pdfUrl;

    modal.hidden = false;
    const closeBtn = document.getElementById("cv-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function setupCvModal() {
    const modal = document.getElementById("cv-modal");
    const closeBtn = document.getElementById("cv-modal-close");
    const backdrop = document.getElementById("cv-modal-backdrop");
    if (!modal) return;

    function closeModal() {
      modal.hidden = true;
      const modalFrame = document.getElementById("cv-modal-frame");
      if (modalFrame) modalFrame.src = "about:blank";
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  function renderCertificates(certList) {
    const container = document.getElementById("certificates-grid");
    if (!container) return false;
    container.textContent = "";

    const certs = Array.isArray(certList)
      ? certList.filter(function (c) {
          return c && cleanText(c.title);
        })
      : [];

    if (certs.length === 0) return false;

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    certs.forEach(function (cert, index) {
      const card = createEl("article", "card cert-card");
      const title = cleanText(cert.title);
      const issuer = cleanText(cert.issuer);
      const year = cleanText(cert.year);
      const description = cleanText(cert.description);
      const safeFile = sanitizeUrl(cert.file);
      const isPdf = safeFile ? /\.pdf(\?.*)?$/i.test(safeFile) : false;
      const numLabel = String(index + 1).padStart(2, "0");

      const info = createEl("div");

      if (safeFile && !isPdf) {
        const wrap = createEl("div", "cert-thumb-wrap");
        wrap.setAttribute("role", "button");
        wrap.setAttribute("tabindex", "0");
        wrap.setAttribute("aria-label", "Enlarge certificate: " + title);
        wrap.appendChild(createEl("span", "cert-corner-num", numLabel));

        const thumb = document.createElement("img");
        thumb.className = "cert-thumb";
        thumb.src = safeFile;
        thumb.alt = title;
        thumb.loading = "lazy";

        wrap.addEventListener("click", function () {
          openCertModal(title, safeFile);
        });
        wrap.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openCertModal(title, safeFile);
          }
        });

        if (!reduceMotion) {
          wrap.addEventListener("mousemove", function (event) {
            const rect = wrap.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            wrap.style.transform =
              "perspective(700px) rotateX(" +
              (-y * 8).toFixed(2) +
              "deg) rotateY(" +
              (x * 8).toFixed(2) +
              "deg)";
          });

          wrap.addEventListener("mouseleave", function () {
            wrap.style.transform = "";
          });
        }

        thumb.addEventListener("error", function () {
          wrap.remove();
        });

        wrap.appendChild(thumb);
        wrap.appendChild(createEl("span", "cert-zoom-hint", "Click to enlarge"));
        info.appendChild(wrap);
      }

      info.appendChild(
        createEl("span", "cert-number", "CERTIFICATE " + numLabel)
      );
      info.appendChild(createEl("h3", "card-title", title));
      if (issuer) info.appendChild(createEl("p", "card-subtitle", issuer));
      if (year) info.appendChild(createEl("span", "period-pill", year));
      if (description) info.appendChild(createEl("p", "cert-desc", description));
      card.appendChild(info);

      if (safeFile && isPdf) {
        const actionWrap = createEl("div", "project-links");
        const pdfLink = createEl("a", "btn btn-secondary btn-sm", "Open PDF \u2197");
        pdfLink.href = safeFile;
        pdfLink.target = "_blank";
        pdfLink.rel = "noopener noreferrer";
        actionWrap.appendChild(pdfLink);
        card.appendChild(actionWrap);
      }

      container.appendChild(card);
    });

    return true;
  }

  function renderContact(contact) {
    const container = document.getElementById("contact-layout");
    if (!container) return false;
    container.textContent = "";

    const rawEmail = cleanText(contact.email);
    const rawLinkedin = cleanText(contact.linkedin);
    const rawGithub = cleanText(contact.github);
    const showForm = contact.showForm !== false;

    if (!rawEmail && !rawLinkedin && !rawGithub && !showForm) {
      return false;
    }

    const infoCard = createEl("div", "card contact-info-card");
    const heading = cleanText(contact.heading);
    const intro = cleanText(contact.intro);

    if (heading) infoCard.appendChild(createEl("h3", "card-title", heading));
    if (intro) infoCard.appendChild(createEl("p", "card-text", intro));

    const linksWrap = createEl("div", "contact-links");

    function addContactItem(label, rawValue, iconKind, hrefBuilder) {
      if (!rawValue) return;

      const placeholder = isPlaceholder(rawValue);
      const validHref = placeholder ? null : hrefBuilder(rawValue);

      const row = validHref
        ? createEl("a", "contact-link-row")
        : createEl("div", "contact-link-row");

      if (validHref) {
        row.href = validHref;
        if (!validHref.startsWith("mailto:")) {
          row.target = "_blank";
          row.rel = "noopener noreferrer";
        }
      }

      const iconBox = createEl("span", "contact-icon-box");
      iconBox.appendChild(createSvgIcon(iconKind));
      row.appendChild(iconBox);

      const meta = createEl("div", "contact-meta");
      meta.appendChild(createEl("span", "contact-label", label));
      meta.appendChild(
        createEl(
          "span",
          placeholder ? "contact-value is-placeholder" : "contact-value",
          rawValue
        )
      );
      row.appendChild(meta);
      linksWrap.appendChild(row);
    }

    addContactItem("Email", rawEmail, "mail", function (val) {
      return sanitizeUrl("mailto:" + val, { allowMailto: true });
    });
    addContactItem("LinkedIn", rawLinkedin, "link-linkedin", function (val) {
      return sanitizeUrl(val);
    });
    addContactItem("GitHub", rawGithub, "link-github", function (val) {
      return sanitizeUrl(val);
    });

    if (linksWrap.childNodes.length > 0) {
      infoCard.appendChild(linksWrap);
    }

    container.appendChild(infoCard);

    if (showForm) {
      const formCard = createEl("div", "card");
      const form = createEl("form", "contact-form");
      form.noValidate = true;

      function createField(id, labelText, type, placeholderText, isTextarea) {
        const group = createEl("div", "form-group");
        const label = createEl("label", "", labelText);
        label.setAttribute("for", id);
        const input = document.createElement(isTextarea ? "textarea" : "input");
        input.id = id;
        input.name = id;
        if (!isTextarea) input.type = type;
        if (isTextarea) input.rows = 4;
        input.placeholder = placeholderText;
        input.required = true;
        group.appendChild(label);
        group.appendChild(input);
        return { group: group, input: input };
      }

      const nameField = createField("contact-name", "Your Name", "text", "Enter your name", false);
      const emailField = createField("contact-email", "Your Email", "email", "Enter your email", false);
      const msgField = createField("contact-message", "Message", "text", "Write your message...", true);

      const submitBtn = createEl("button", "btn btn-primary btn-full", "Send Message \u2192");
      submitBtn.type = "submit";

      const statusMsg = createEl("p", "form-status", "");
      statusMsg.setAttribute("role", "status");

      form.appendChild(nameField.group);
      form.appendChild(emailField.group);
      form.appendChild(msgField.group);
      form.appendChild(submitBtn);
      form.appendChild(statusMsg);

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const senderName = cleanText(nameField.input.value);
        const senderEmail = cleanText(emailField.input.value);
        const message = cleanText(msgField.input.value);

        if (!senderName || !senderEmail || !message) {
          statusMsg.textContent = "Please fill in your name, email, and message.";
          return;
        }

        if (!rawEmail || isPlaceholder(rawEmail)) {
          statusMsg.textContent =
            "Recipient email is not configured yet. Add your email address in content.js.";
          return;
        }

        const subject = encodeURIComponent("Portfolio Inquiry from " + senderName);
        const body = encodeURIComponent(
          "Name: " + senderName + "\nEmail: " + senderEmail + "\n\nMessage:\n" + message
        );
        const mailtoHref = sanitizeUrl(
          "mailto:" + rawEmail + "?subject=" + subject + "&body=" + body,
          { allowMailto: true }
        );

        if (mailtoHref) {
          window.location.href = mailtoHref;
          statusMsg.textContent = "Opening your email app to send the message...";
          form.reset();
        } else {
          statusMsg.textContent = "Please check the email format in content.js.";
        }
      });

      formCard.appendChild(form);
      container.appendChild(formCard);
    }

    return true;
  }

  function renderFooter(footer, contact) {
    const footerEl = document.getElementById("footer-text");
    if (footerEl) {
      const name = cleanText(footer.name) || "Iqra Ismail";
      const configuredYear = cleanText(footer.year);
      const year =
        !configuredYear || configuredYear.toLowerCase() === "auto"
          ? String(new Date().getFullYear())
          : configuredYear;

      footerEl.textContent = "\u00A9 " + year + " " + name + ". All rights reserved.";
    }

    const footerLinks = document.getElementById("footer-links");
    if (footerLinks) {
      footerLinks.textContent = "";
      footerLinks.hidden = true;
    }
  }

  /* ------------------------------------------------------------------------
     Initialize Portfolio
     ------------------------------------------------------------------------ */
  function init() {
    const content = window.PORTFOLIO_CONTENT || {};
    const contact = content.contact || {};

    const showAbout = renderAbout(content.about || {});
    const showEducation = renderEducation(content.education || []);
    const showSkills = renderSkills(content.skills || []);
    const showProjects = renderProjects(content.projects || []);
    const showCertificates = renderCertificates(content.certificates || []);
    const showContact = renderContact(contact);

    setSectionVisible("home", true);
    setSectionVisible("about", showAbout);
    setSectionVisible("education", showEducation);
    setSectionVisible("skills", showSkills);
    setSectionVisible("projects", showProjects);
    setSectionVisible("certificates", showCertificates);
    setSectionVisible("contact", showContact);

    renderHero(content.hero || {}, {
      projects: showProjects,
      contact: showContact
    });

    renderFooter(content.footer || {}, contact);
    updateSectionChrome();
    buildNavigation(contact);
    setupTabNavigation();
    setupHeaderScroll();
    setupMobileNav();
    setupCertModal();
    setupCvModal();
    setupAssistant(content);
  }

  /* ------------------------------------------------------------------------
     Floating Portfolio AI Assistant (API + Local Fallback)
     ------------------------------------------------------------------------ */
  function buildPortfolioContext(content) {
    const hero = content.hero || {};
    const about = content.about || {};
    const edList = Array.isArray(content.education) ? content.education : [];
    const skills = Array.isArray(content.skills) ? content.skills : [];
    const projects = Array.isArray(content.projects) ? content.projects : [];
    const certs = Array.isArray(content.certificates) ? content.certificates : [];
    const contact = content.contact || {};

    const lines = [
      "Name: " + (cleanText(hero.name) || "Iqra Ismail"),
      "Role: " + cleanText(hero.role),
      "Summary: " + cleanText(about.bio || hero.intro)
    ];

    if (edList.length > 0) {
      const ed = edList[0];
      const prog = ed.progress ? " (" + cleanText(ed.progress.statusLabel) + ")" : "";
      lines.push(
        "Education: " +
          cleanText(ed.degree) +
          " at " +
          cleanText(ed.institution) +
          " (" +
          cleanText(ed.department) +
          "), " +
          cleanText(ed.period) +
          ", CGPA " +
          cleanText(ed.cgpa) +
          prog
      );
    }

    if (skills.length > 0) {
      lines.push(
        "Skills: " +
          skills
            .map(function (g) {
              return cleanText(g.category) + ": " + (Array.isArray(g.items) ? g.items.join(", ") : "");
            })
            .join(" | ")
      );
    }

    if (projects.length > 0) {
      lines.push(
        "Projects: " +
          projects
            .map(function (p) {
              return cleanText(p.title) + " — " + cleanText(p.description);
            })
            .join(" | ")
      );
    }

    if (certs.length > 0) {
      lines.push(
        "Certificates: " +
          certs
            .map(function (c) {
              return cleanText(c.title) + " (" + cleanText(c.year) + ")";
            })
            .join(" | ")
      );
    }

    if (Array.isArray(about.leadership) && about.leadership.length > 0) {
      lines.push(
        "Leadership: " +
          about.leadership
            .map(function (l) {
              return cleanText(l.role) + " at " + cleanText(l.organization) + " (" + cleanText(l.period) + ")";
            })
            .join(" | ")
      );
    }

    lines.push(
      "Contact: Email " +
        cleanText(contact.email) +
        ", LinkedIn " +
        cleanText(contact.linkedin) +
        ", GitHub " +
        cleanText(contact.github)
    );

    return lines.join("\n").slice(0, 3800);
  }

  function answerFromPortfolio(question, content) {
    const q = cleanText(question).toLowerCase();
    const hero = content.hero || {};
    const about = content.about || {};
    const edList = Array.isArray(content.education) ? content.education : [];
    const skills = Array.isArray(content.skills) ? content.skills : [];
    const projects = Array.isArray(content.projects) ? content.projects : [];
    const certs = Array.isArray(content.certificates) ? content.certificates : [];
    const contact = content.contact || {};

    if (/^(hi|hello|hey|salam|assalam)/.test(q)) {
      return (
        "Hello! I'm Iqra Ismail's AI Assistant. You can ask me about her BS Mathematics degree (3.67 CGPA), Python & SQL skills, the School Management System (SMS-School), certificates, leadership roles, or how to view her CV and contact her."
      );
    }

    if (/(project|sms|school|flask|gemini|database|table|role)/.test(q) && projects.length > 0) {
      const p = projects[0];
      const tags = Array.isArray(p.tags) ? p.tags.join(", ") : "";
      return (
        cleanText(p.title) +
        ": " +
        cleanText(p.description) +
        (tags ? " Tech used: " + tags + "." : "") +
        " Open the Projects tab to see the dashboard screenshot."
      );
    }

    if (/(education|degree|university|bzu|caspam|cgpa|gpa|semester|course|subject|math)/.test(q) && edList.length > 0) {
      const ed = edList[0];
      const prog = ed.progress && ed.progress.statusLabel ? " (" + cleanText(ed.progress.statusLabel) + ")" : "";
      return (
        "Iqra is pursuing a " +
        cleanText(ed.degree) +
        " at " +
        cleanText(ed.institution) +
        " (" +
        cleanText(ed.period) +
        ") with a CGPA of " +
        cleanText(ed.cgpa) +
        prog +
        ". Her coursework spans Pure Mathematics, Applied Mathematics, and Computing (Python, DSA, SQL/PostgreSQL/SQLite, Discrete Math, MATLAB/LaTeX, and Machine Learning)."
      );
    }

    if (/(skill|python|sql|postgres|sqlite|web|html|css|js|javascript|tool|git|stack|tech)/.test(q) && skills.length > 0) {
      const summary = skills
        .map(function (g) {
          return cleanText(g.category) + " (" + (Array.isArray(g.items) ? g.items.join(", ") : "") + ")";
        })
        .join("; ");
      return "Iqra's core skills include: " + summary + ".";
    }

    if (/(cert|award|skillbridge|iqbal|speech|debat|achievement)/.test(q) && certs.length > 0) {
      const certSummary = certs
        .map(function (c) {
          return cleanText(c.title) + " (" + cleanText(c.year) + ")";
        })
        .join("; ");
      return "Her certificates include: " + certSummary + ". You can enlarge both certificates in the Certificates tab.";
    }

    if (/(lead|zcbs|finance|secretary|team|experience|involvement)/.test(q) && Array.isArray(about.leadership)) {
      const leadSummary = about.leadership
        .map(function (l) {
          return cleanText(l.role) + " at " + cleanText(l.organization) + " (" + cleanText(l.period) + ")";
        })
        .join("; ");
      return "Leadership & involvement: " + leadSummary + ".";
    }

    if (/(cv|resume|pdf|download)/.test(q)) {
      return "You can view or download Iqra's CV directly from the Home page using the 'View CV' and 'Download CV' buttons.";
    }

    if (/(contact|email|mail|linkedin|github|hire|reach|profile)/.test(q)) {
      return (
        "You can reach Iqra at " +
        cleanText(contact.email) +
        ", view her GitHub (" +
        cleanText(contact.github) +
        "), or connect on LinkedIn (" +
        cleanText(contact.linkedin) +
        ") via the top bar or Contact tab."
      );
    }

    if (/(about|who|iqra|bio|intro|summary)/.test(q)) {
      return cleanText(about.bio || hero.intro);
    }

    return (
      "Iqra Ismail is a BS Mathematics student at CASPAM, BZU Multan (3.67 CGPA, 5th semester) and an aspiring Python & Database Developer. Ask me specifically about her Education, Skills, SMS-School Project, Certificates, CV, or Contact links!"
    );
  }

  function setupAssistant(content) {
    const root = document.getElementById("ai-assistant");
    const fab = document.getElementById("ai-fab");
    const fabLabel = document.getElementById("ai-fab-label");
    const panel = document.getElementById("ai-panel");
    const titleEl = document.getElementById("ai-title");
    const subtitleEl = document.getElementById("ai-subtitle");
    const messagesEl = document.getElementById("ai-messages");
    const promptsEl = document.getElementById("ai-prompts");
    const form = document.getElementById("ai-form");
    const input = document.getElementById("ai-input");
    const sendBtn = document.getElementById("ai-send");
    const closeBtn = document.getElementById("ai-close");
    const clearBtn = document.getElementById("ai-clear");

    if (!root || !fab || !panel || !messagesEl || !form || !input) return;

    const cfg = content.assistant || {};
    if (cfg.enabled === false) {
      root.hidden = true;
      return;
    }

    root.hidden = false;
    const agentName = cleanText(cfg.name) || "Iqra AI Assistant";
    const subtitle = cleanText(cfg.subtitle) || "Portfolio Guide";
    const btnLabel = cleanText(cfg.buttonLabel) || "Ask Iqra AI";
    const greeting =
      cleanText(cfg.greeting) ||
      "Hi! Ask me anything about Iqra's skills, education, projects, certificates, or CV.";
    const quickPrompts = Array.isArray(cfg.quickPrompts)
      ? cfg.quickPrompts.map(cleanText).filter(Boolean)
      : [];

    if (titleEl) titleEl.textContent = agentName;
    if (subtitleEl) subtitleEl.textContent = subtitle;
    if (fabLabel) fabLabel.textContent = btnLabel;

    const history = [];
    const portfolioContext = buildPortfolioContext(content);
    let isBusy = false;

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function appendMessage(role, text) {
      const bubble = createEl(
        "div",
        role === "user" ? "ai-msg ai-msg-user" : "ai-msg ai-msg-bot",
        text
      );
      messagesEl.appendChild(bubble);
      scrollToBottom();
      return bubble;
    }

    function renderInitialState() {
      messagesEl.textContent = "";
      history.length = 0;
      appendMessage("bot", greeting);

      if (promptsEl) {
        promptsEl.textContent = "";
        if (quickPrompts.length > 0) {
          quickPrompts.forEach(function (promptText) {
            const chip = createEl("button", "ai-prompt-chip", promptText);
            chip.type = "button";
            chip.addEventListener("click", function () {
              handleSend(promptText);
            });
            promptsEl.appendChild(chip);
          });
          promptsEl.hidden = false;
        } else {
          promptsEl.hidden = true;
        }
      }
    }

    function setOpen(open) {
      panel.hidden = !open;
      fab.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        input.focus();
      }
    }

    async function fetchAssistantReply(question) {
      const isHttp =
        window.location.protocol === "http:" || window.location.protocol === "https:";
      if (isHttp) {
        try {
          const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: question,
              context: portfolioContext,
              history: history.slice(-6)
            })
          });
          if (response.ok) {
            const data = await response.json();
            if (data && cleanText(data.reply)) {
              return cleanText(data.reply);
            }
          }
        } catch (_) {
          // Fall back cleanly to built-in portfolio assistant
        }
      }
      return answerFromPortfolio(question, content);
    }

    async function handleSend(rawQuestion) {
      const question = cleanText(rawQuestion);
      if (!question || isBusy) return;

      isBusy = true;
      input.value = "";
      if (sendBtn) sendBtn.disabled = true;
      if (promptsEl) promptsEl.hidden = true;

      appendMessage("user", question);
      history.push({ role: "user", text: question });

      const typingEl = createEl("div", "ai-msg ai-msg-bot ai-typing", "Thinking...");
      messagesEl.appendChild(typingEl);
      scrollToBottom();

      const reply = await fetchAssistantReply(question);
      typingEl.remove();
      appendMessage("bot", reply);
      history.push({ role: "model", text: reply });

      isBusy = false;
      if (sendBtn) sendBtn.disabled = false;
      input.focus();
    }

    renderInitialState();

    fab.addEventListener("click", function () {
      setOpen(panel.hidden);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setOpen(false);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        renderInitialState();
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      handleSend(input.value);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden) {
        setOpen(false);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
