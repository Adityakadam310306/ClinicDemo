/* ==========================================================================
   Shared Site Script:
   - Language Switcher (English, Marathi, Hindi) with localStorage persistence
   - Left Sidebar Mobile Drawer (open/close, backdrop click, Escape key)
   - Dismissible Demo Notice Banner
   ========================================================================== */

(function () {
  const STORAGE_KEY = "clinic_demo_lang";
  const SUPPORTED_LANGS = ["en", "mr", "hi"];
  const DEFAULT_LANG = "en";

  function getSavedLanguage() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (e) {
      // Safe fallback when storage is unavailable
    }
    return DEFAULT_LANG;
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage errors safely
    }
  }

  function getDict(lang) {
    const all = window.CLINIC_TRANSLATIONS || {};
    return all[lang] || all[DEFAULT_LANG] || {};
  }

  function applyTranslations(lang) {
    const dict = getDict(lang);
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("title", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria-label");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    const pageTitleKey = document.body.getAttribute("data-title-key");
    if (pageTitleKey && Object.prototype.hasOwnProperty.call(dict, pageTitleKey)) {
      document.title = dict[pageTitleKey];
    }

    document.querySelectorAll("[data-lang-switch]").forEach(function (btn) {
      const btnLang = btn.getAttribute("data-lang-switch");
      btn.setAttribute("aria-pressed", btnLang === lang ? "true" : "false");
    });

    updateMenuButtonLabel(lang);

    window.dispatchEvent(
      new CustomEvent("clinic:languagechange", { detail: { lang: lang } })
    );
  }

  function updateMenuButtonLabel(lang) {
    const toggle = document.querySelector(".menu-toggle");
    if (!toggle) return;
    const dict = getDict(lang);
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    const labelSpan = toggle.querySelector("[data-menu-label]");
    if (labelSpan) {
      labelSpan.textContent = expanded
        ? dict.menu_close || "Close"
        : dict.menu_open || "Menu";
    }
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    saveLanguage(lang);
    window.CLINIC_CURRENT_LANG = lang;
    applyTranslations(lang);
  }

  function setupMobileDrawer() {
    const toggle = document.querySelector(".menu-toggle");
    const closeBtn = document.querySelector(".sidebar-close");
    const sidebar = document.getElementById("left-sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    if (!sidebar) return;

    function openDrawer() {
      sidebar.classList.add("is-open");
      if (backdrop) backdrop.classList.add("is-open");
      if (toggle) toggle.setAttribute("aria-expanded", "true");
      updateMenuButtonLabel(window.CLINIC_CURRENT_LANG || DEFAULT_LANG);
    }

    function closeDrawer() {
      sidebar.classList.remove("is-open");
      if (backdrop) backdrop.classList.remove("is-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
      updateMenuButtonLabel(window.CLINIC_CURRENT_LANG || DEFAULT_LANG);
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        if (sidebar.classList.contains("is-open")) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeDrawer);
    }

    if (backdrop) {
      backdrop.addEventListener("click", closeDrawer);
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sidebar.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    sidebar.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 1024) {
          closeDrawer();
        }
      });
    });
  }

  function setupDemoBanner() {
    document.querySelectorAll("[data-dismiss-banner]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const banner = btn.closest(".demo-banner");
        if (banner) banner.classList.add("is-hidden");
      });
    });
  }

  function setupLanguageSwitcher() {
    document.querySelectorAll("[data-lang-switch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const lang = btn.getAttribute("data-lang-switch");
        setLanguage(lang);
      });
    });
  }

  window.CLINIC_APP = {
    setLanguage: setLanguage,
    getLanguage: function () {
      return window.CLINIC_CURRENT_LANG || DEFAULT_LANG;
    },
    t: function (key) {
      const dict = getDict(window.CLINIC_CURRENT_LANG || DEFAULT_LANG);
      return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    const initialLang = getSavedLanguage();
    window.CLINIC_CURRENT_LANG = initialLang;
    setupMobileDrawer();
    setupDemoBanner();
    setupLanguageSwitcher();
    applyTranslations(initialLang);
  });
})();
