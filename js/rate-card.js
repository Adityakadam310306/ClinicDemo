/* ==========================================================================
   Rate Card Renderer & Search
   Reads exclusively from window.CLINIC_RATES (data/rates.js) so English,
   Marathi, and Hindi always share one single price per service.
   ========================================================================== */

(function () {
  const CATEGORY_ICONS = {
    consultation:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
    procedures:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>',
    investigations:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    facilities:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01"/></svg>'
  };

  const DEFAULT_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>';

  const ITEM_ICONS = {
    consultation:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    procedures:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    investigations:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    facilities:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
  };

  function formatPrice(price) {
    if (typeof price === "number" && Number.isFinite(price)) {
      return "₹" + price.toLocaleString("en-IN");
    }
    return String(price || "[₹ —]");
  }

  function formatDate(isoDate, lang) {
    if (!isoDate) return "[DD/MM/YYYY]";
    const parsed = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return isoDate;

    const localeMap = { en: "en-IN", mr: "mr-IN", hi: "hi-IN" };
    try {
      return parsed.toLocaleDateString(localeMap[lang] || "en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (e) {
      return isoDate;
    }
  }

  function getText(obj, lang) {
    if (!obj) return "";
    return obj[lang] || obj.en || "";
  }

  function getCategoryHeading(category, lang) {
    const base = getText(category.title, lang);
    if (category.id === "consultation" && lang === "en" && base === "Consultation") {
      return "Consultation Charges";
    }
    return base;
  }

  function itemMatchesQuery(item, query) {
    if (!query) return true;
    const q = query.toLowerCase();
    const haystack = [
      item.name && item.name.en,
      item.name && item.name.mr,
      item.name && item.name.hi,
      item.notes && item.notes.en,
      item.notes && item.notes.mr,
      item.notes && item.notes.hi,
      formatPrice(item.price)
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function renderRateCard() {
    const container = document.getElementById("rate-card-container");
    if (!container || !window.CLINIC_RATES) return;

    const lang = (window.CLINIC_APP && window.CLINIC_APP.getLanguage()) || "en";
    const t = (window.CLINIC_APP && window.CLINIC_APP.t) || function (k) { return k; };
    const searchInput = document.getElementById("rate-search");
    const query = searchInput ? searchInput.value.trim() : "";

    const formattedDate = formatDate(window.CLINIC_RATES.lastUpdated, lang);
    document.querySelectorAll("[data-rate-last-updated]").forEach(function (el) {
      el.textContent = formattedDate;
    });

    container.innerHTML = "";
    let totalMatches = 0;

    window.CLINIC_RATES.categories.forEach(function (category) {
      const matchedItems = category.items.filter(function (item) {
        return itemMatchesQuery(item, query);
      });
      if (matchedItems.length === 0) return;
      totalMatches += matchedItems.length;

      const section = document.createElement("section");
      section.className = "rate-category";
      section.setAttribute("aria-labelledby", "cat-" + category.id);

      const heading = document.createElement("h2");
      heading.className = "rate-category-title";
      heading.id = "cat-" + category.id;

      const headingLeft = document.createElement("span");
      headingLeft.className = "rc-cat-heading-left";

      const catIcon = document.createElement("span");
      catIcon.className = "rc-cat-icon";
      catIcon.innerHTML = CATEGORY_ICONS[category.id] || DEFAULT_ICON;

      const catLabel = document.createElement("span");
      catLabel.textContent = getCategoryHeading(category, lang);

      headingLeft.appendChild(catIcon);
      headingLeft.appendChild(catLabel);

      const countPill = document.createElement("span");
      countPill.className = "rc-count-pill";
      countPill.textContent = matchedItems.length + " " + (lang === "mr" ? "सेवा" : lang === "hi" ? "सेवाएँ" : matchedItems.length === 1 ? "item" : "items");

      heading.appendChild(headingLeft);
      heading.appendChild(countPill);
      section.appendChild(heading);

      const tableWrap = document.createElement("div");
      tableWrap.className = "table-wrap";

      const table = document.createElement("table");
      table.className = "rate-table";

      const thead = document.createElement("thead");
      const headRow = document.createElement("tr");

      [
        { cls: "col-service", text: t("rc_col_service") },
        { cls: "col-price", text: t("rc_col_charge") },
        { cls: "col-notes", text: t("rc_col_notes") }
      ].forEach(function (col) {
        const th = document.createElement("th");
        th.scope = "col";
        th.className = col.cls;
        th.textContent = col.text;
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);
      table.appendChild(thead);

      const tbody = document.createElement("tbody");

      matchedItems.forEach(function (item) {
        const tr = document.createElement("tr");

        const tdService = document.createElement("td");
        tdService.className = "col-service";
        tdService.setAttribute("data-label", t("rc_col_service"));

        const serviceWrap = document.createElement("div");
        serviceWrap.className = "rc-service-cell";

        const iconSpan = document.createElement("span");
        iconSpan.className = "rc-item-icon";
        iconSpan.innerHTML = ITEM_ICONS[category.id] || DEFAULT_ICON;

        const nameSpan = document.createElement("span");
        nameSpan.textContent = getText(item.name, lang);

        serviceWrap.appendChild(iconSpan);
        serviceWrap.appendChild(nameSpan);
        tdService.appendChild(serviceWrap);

        const tdPrice = document.createElement("td");
        tdPrice.className = "col-price";
        tdPrice.setAttribute("data-label", t("rc_col_charge"));

        const priceBadge = document.createElement("span");
        priceBadge.className = "price-badge";
        priceBadge.textContent = formatPrice(item.price);
        tdPrice.appendChild(priceBadge);

        const tdNotes = document.createElement("td");
        tdNotes.className = "col-notes";
        tdNotes.setAttribute("data-label", t("rc_col_notes"));
        tdNotes.textContent = getText(item.notes, lang);

        tr.appendChild(tdService);
        tr.appendChild(tdPrice);
        tr.appendChild(tdNotes);
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      tableWrap.appendChild(table);
      section.appendChild(tableWrap);
      container.appendChild(section);
    });

    if (totalMatches === 0) {
      const empty = document.createElement("p");
      empty.className = "no-results";
      empty.textContent = t("rc_no_results");
      container.appendChild(empty);
    }
  }

  function initRateCard() {
    const searchInput = document.getElementById("rate-search");
    const clearBtn = document.getElementById("rate-clear");
    const printBtn = document.getElementById("rate-print");

    if (searchInput) {
      searchInput.addEventListener("input", renderRateCard);
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        searchInput.focus();
        renderRateCard();
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    window.addEventListener("clinic:languagechange", renderRateCard);
    renderRateCard();
  }

  document.addEventListener("DOMContentLoaded", initRateCard);
})();
