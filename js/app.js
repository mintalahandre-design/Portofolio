(function () {
  "use strict";

  var PAGE_SIZE = 6;

  var state = {
    activeCategory: "Semua",
    searchQuery: "",
    visibleCount: PAGE_SIZE,
    activeProjectId: null
  };

  var data = window.PORTFOLIO_DATA || {};
  var profile = data.profileData || {};
  var services = Array.isArray(data.servicesData) ? data.servicesData : [];
  var projects = Array.isArray(data.projectsData) ? data.projectsData : [];

  var elements = {
    navBrandName: document.getElementById("nav-brand-name"),
    menuToggle: document.getElementById("menu-toggle"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    availabilityText: document.getElementById("availability-text"),
    heroRole: document.getElementById("hero-role"),
    heroTagline: document.getElementById("hero-tagline"),
    heroBio: document.getElementById("hero-bio"),
    heroLocation: document.getElementById("hero-location"),
    statsGrid: document.getElementById("stats-grid"),
    categoryFilters: document.getElementById("category-filters"),
    projectSearch: document.getElementById("project-search"),
    projectsGrid: document.getElementById("projects-grid"),
    projectsEmpty: document.getElementById("projects-empty"),
    resetFilterBtn: document.getElementById("reset-filter-btn"),
    loadMoreWrap: document.getElementById("load-more-wrap"),
    loadMoreBtn: document.getElementById("load-more-btn"),
    servicesGrid: document.getElementById("services-grid"),
    directWaLink: document.getElementById("direct-wa-link"),
    directEmailText: document.getElementById("direct-email-text"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    consultationForm: document.getElementById("consultation-form"),
    clientNameInput: document.getElementById("client-name"),
    projectTypeSelect: document.getElementById("project-type"),
    clientMessageInput: document.getElementById("client-message"),
    submitWaBtn: document.getElementById("submit-wa-btn"),
    footerBrand: document.getElementById("footer-brand"),
    projectModal: document.getElementById("project-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalPreview: document.getElementById("modal-preview"),
    modalCategory: document.getElementById("modal-category"),
    modalId: document.getElementById("modal-id"),
    modalYear: document.getElementById("modal-year"),
    modalTitle: document.getElementById("modal-title"),
    modalClient: document.getElementById("modal-client"),
    modalProblem: document.getElementById("modal-problem"),
    modalSolution: document.getElementById("modal-solution"),
    modalTools: document.getElementById("modal-tools"),
    modalOrderBtn: document.getElementById("modal-order-btn"),
    modalDemoLink: document.getElementById("modal-demo-link"),
    toastContainer: document.getElementById("toast-container")
  };

  /* ========================================================================
     Utilitas Umum & Pembuat Ikon SVG
     ======================================================================== */

  function showToast(message, type) {
    if (!elements.toastContainer) return;
    var toast = document.createElement("div");
    toast.className = "toast" + (type ? " is-" + type : "");
    toast.textContent = message;
    elements.toastContainer.appendChild(toast);

    window.setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3500);
  }

  function sanitizePhoneNumber(rawPhone) {
    return String(rawPhone || "").replace(/[^0-9]/g, "");
  }

  function formatDisplayPhone(cleanPhone) {
    if (!cleanPhone) return "-";
    return "+" + cleanPhone;
  }

  function createSvgElement(tag, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    var keys = Object.keys(attrs || {});
    for (var i = 0; i < keys.length; i++) {
      el.setAttribute(keys[i], attrs[keys[i]]);
    }
    return el;
  }

  function createServiceIcon(iconKey) {
    var svg = createSvgElement("svg", {
      width: "22",
      height: "22",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });

    if (iconKey === "briefcase") {
      svg.appendChild(createSvgElement("rect", { x: "2", y: "7", width: "20", height: "14", rx: "2" }));
      svg.appendChild(createSvgElement("path", { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }));
    } else if (iconKey === "sparkles") {
      svg.appendChild(createSvgElement("path", { d: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z" }));
    } else {
      svg.appendChild(createSvgElement("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }));
      svg.appendChild(createSvgElement("path", { d: "M3 9h18" }));
      svg.appendChild(createSvgElement("path", { d: "M9 21V9" }));
    }

    return svg;
  }

  function createArrowIcon() {
    var svg = createSvgElement("svg", {
      width: "15",
      height: "15",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });
    svg.appendChild(createSvgElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" }));
    svg.appendChild(createSvgElement("polyline", { points: "12 5 19 12 12 19" }));
    return svg;
  }

  function createMockupPreview(project) {
    var accent = project.accentColor || "#1E293B";
    var svg = createSvgElement("svg", {
      viewBox: "0 0 640 400",
      width: "100%",
      height: "100%",
      preserveAspectRatio: "xMidYMid slice",
      role: "img",
      "aria-label": "Pratinjau mockup " + (project.title || "Proyek")
    });

    svg.appendChild(createSvgElement("rect", { width: "640", height: "400", fill: "#EEF2F6" }));
    svg.appendChild(createSvgElement("rect", { x: "44", y: "34", width: "552", height: "332", rx: "14", fill: "#FFFFFF", stroke: "#CBD5E1", "stroke-width": "2" }));
    svg.appendChild(createSvgElement("path", { d: "M44 48a14 14 0 0 1 14-14h524a14 14 0 0 1 14 14v24H44V48z", fill: "#F8FAFC" }));
    svg.appendChild(createSvgElement("line", { x1: "44", y1: "72", x2: "596", y2: "72", stroke: "#E2E8F0", "stroke-width": "1.5" }));
    svg.appendChild(createSvgElement("circle", { cx: "68", cy: "53", r: "5", fill: "#CBD5E1" }));
    svg.appendChild(createSvgElement("circle", { cx: "86", cy: "53", r: "5", fill: "#CBD5E1" }));
    svg.appendChild(createSvgElement("circle", { cx: "104", cy: "53", r: "5", fill: "#CBD5E1" }));

    svg.appendChild(createSvgElement("rect", { x: "72", y: "96", width: "250", height: "20", rx: "6", fill: accent }));
    svg.appendChild(createSvgElement("rect", { x: "72", y: "128", width: "190", height: "10", rx: "5", fill: "#94A3B8" }));
    svg.appendChild(createSvgElement("rect", { x: "72", y: "148", width: "150", height: "10", rx: "5", fill: "#CBD5E1" }));
    svg.appendChild(createSvgElement("rect", { x: "72", y: "174", width: "98", height: "28", rx: "7", fill: accent, opacity: "0.9" }));

    svg.appendChild(createSvgElement("rect", { x: "354", y: "94", width: "212", height: "120", rx: "10", fill: "#F1F5F9", stroke: "#E2E8F0", "stroke-width": "1.5" }));
    svg.appendChild(createSvgElement("rect", { x: "72", y: "238", width: "152", height: "96", rx: "10", fill: "#F8FAFC", stroke: "#E2E8F0", "stroke-width": "1.5" }));
    svg.appendChild(createSvgElement("rect", { x: "244", y: "238", width: "152", height: "96", rx: "10", fill: "#F8FAFC", stroke: "#E2E8F0", "stroke-width": "1.5" }));
    svg.appendChild(createSvgElement("rect", { x: "416", y: "238", width: "150", height: "96", rx: "10", fill: "#F8FAFC", stroke: "#E2E8F0", "stroke-width": "1.5" }));

    var label = createSvgElement("text", {
      x: "460",
      y: "160",
      "text-anchor": "middle",
      "font-family": "sans-serif",
      "font-size": "13",
      "font-weight": "700",
      fill: "#64748B"
    });
    label.textContent = project.category || "Web Design";
    svg.appendChild(label);

    return svg;
  }

  function mountProjectVisual(container, project) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    var cleanUrl = String(project.imageUrl || "").trim();
    if (cleanUrl) {
      var img = document.createElement("img");
      img.src = cleanUrl;
      img.alt = "Tampilan desain " + (project.title || "Proyek");
      img.loading = "lazy";
      img.addEventListener("error", function () {
        while (container.firstChild) {
          container.removeChild(container.firstChild);
        }
        container.appendChild(createMockupPreview(project));
      });
      container.appendChild(img);
    } else {
      container.appendChild(createMockupPreview(project));
    }
  }

  /* ========================================================================
     Render Profil, Statistik & Layanan
     ======================================================================== */

  function renderProfile() {
    var brandName = profile.brandName || "Portofolio Web Desain";
    document.title = brandName + " — Portofolio Web Desain";

    if (elements.navBrandName) elements.navBrandName.textContent = brandName;
    if (elements.availabilityText) elements.availabilityText.textContent = profile.availabilityText || "Siap Menerima Proyek";
    if (elements.heroRole) elements.heroRole.textContent = profile.roleLabel || "Web Designer";
    if (elements.heroTagline) elements.heroTagline.textContent = profile.tagline || "";
    if (elements.heroBio) elements.heroBio.textContent = profile.bio || "";
    if (elements.heroLocation) elements.heroLocation.textContent = profile.location || "";
    if (elements.footerBrand) {
      var currentYear = new Date().getFullYear();
      elements.footerBrand.textContent = "© " + currentYear + " " + brandName + ". Hak cipta dilindungi.";
    }

    if (elements.statsGrid) {
      while (elements.statsGrid.firstChild) {
        elements.statsGrid.removeChild(elements.statsGrid.firstChild);
      }
      var statsList = Array.isArray(profile.stats) ? profile.stats : [];
      for (var i = 0; i < statsList.length; i++) {
        var stat = statsList[i];
        var card = document.createElement("div");
        card.className = "stat-card";

        var valEl = document.createElement("span");
        valEl.className = "stat-value";
        valEl.textContent = stat.value || "-";

        var lblEl = document.createElement("span");
        lblEl.className = "stat-label";
        lblEl.textContent = stat.label || "";

        card.appendChild(valEl);
        card.appendChild(lblEl);
        elements.statsGrid.appendChild(card);
      }
    }

    var cleanPhone = sanitizePhoneNumber(profile.whatsappNumber);
    if (elements.directWaLink) {
      elements.directWaLink.textContent = formatDisplayPhone(cleanPhone);
      elements.directWaLink.href = cleanPhone ? "https://wa.me/" + cleanPhone : "#kontak";
    }

    if (elements.directEmailText) {
      elements.directEmailText.textContent = profile.emailAddress || "-";
    }
  }

  function renderServices() {
    if (!elements.servicesGrid) return;
    while (elements.servicesGrid.firstChild) {
      elements.servicesGrid.removeChild(elements.servicesGrid.firstChild);
    }

    for (var i = 0; i < services.length; i++) {
      var item = services[i];
      var card = document.createElement("article");
      card.className = "service-card";

      var iconBox = document.createElement("div");
      iconBox.className = "service-icon";
      iconBox.appendChild(createServiceIcon(item.iconKey));

      var title = document.createElement("h3");
      title.className = "service-title";
      title.textContent = item.title || "";

      var desc = document.createElement("p");
      desc.className = "service-desc";
      desc.textContent = item.description || "";

      card.appendChild(iconBox);
      card.appendChild(title);
      card.appendChild(desc);
      elements.servicesGrid.appendChild(card);
    }
  }

  /* ========================================================================
     Filter Kategori, Pencarian & Kartu Proyek
     ======================================================================== */

  function getUniqueCategories() {
    var categories = ["Semua"];
    for (var i = 0; i < projects.length; i++) {
      var cat = String(projects[i].category || "").trim();
      if (cat && categories.indexOf(cat) === -1) {
        categories.push(cat);
      }
    }
    return categories;
  }

  function renderCategoryFilters() {
    if (!elements.categoryFilters) return;
    while (elements.categoryFilters.firstChild) {
      elements.categoryFilters.removeChild(elements.categoryFilters.firstChild);
    }

    var categories = getUniqueCategories();
    for (var i = 0; i < categories.length; i++) {
      var category = categories[i];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (state.activeCategory === category ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", state.activeCategory === category ? "true" : "false");
      btn.setAttribute("data-category", category);
      btn.textContent = category;
      elements.categoryFilters.appendChild(btn);
    }
  }

  function getFilteredProjects() {
    var query = state.searchQuery.toLowerCase().trim();
    var result = [];

    for (var i = 0; i < projects.length; i++) {
      var p = projects[i];
      var matchesCategory = state.activeCategory === "Semua" || p.category === state.activeCategory;
      if (!matchesCategory) continue;

      if (!query) {
        result.push(p);
        continue;
      }

      var haystack = [
        p.title || "",
        p.category || "",
        p.summary || "",
        p.clientName || "",
        Array.isArray(p.tools) ? p.tools.join(" ") : ""
      ].join(" ").toLowerCase();

      if (haystack.indexOf(query) !== -1) {
        result.push(p);
      }
    }

    return result;
  }

  function renderProjects() {
    if (!elements.projectsGrid) return;
    while (elements.projectsGrid.firstChild) {
      elements.projectsGrid.removeChild(elements.projectsGrid.firstChild);
    }

    var filtered = getFilteredProjects();
    if (filtered.length === 0) {
      if (elements.projectsEmpty) elements.projectsEmpty.hidden = false;
      if (elements.loadMoreWrap) elements.loadMoreWrap.hidden = true;
      return;
    }

    if (elements.projectsEmpty) elements.projectsEmpty.hidden = true;

    var limit = Math.min(state.visibleCount, filtered.length);
    for (var i = 0; i < limit; i++) {
      var project = filtered[i];
      var card = document.createElement("article");
      card.className = "project-card";
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("data-project-id", project.id);
      card.setAttribute("aria-label", "Lihat detail proyek " + (project.title || ""));

      var thumb = document.createElement("div");
      thumb.className = "project-thumb";
      mountProjectVisual(thumb, project);

      var body = document.createElement("div");
      body.className = "project-card-body";

      var metaRow = document.createElement("div");
      metaRow.className = "project-meta-row";

      var catBadge = document.createElement("span");
      catBadge.className = "badge-category";
      catBadge.textContent = project.category || "Umum";

      var idBadge = document.createElement("span");
      idBadge.className = "badge-id";
      idBadge.textContent = project.id || "";

      metaRow.appendChild(catBadge);
      metaRow.appendChild(idBadge);

      var titleEl = document.createElement("h3");
      titleEl.className = "project-title";
      titleEl.textContent = project.title || "Proyek Tanpa Judul";

      var summaryEl = document.createElement("p");
      summaryEl.className = "project-summary";
      summaryEl.textContent = project.summary || "";

      var footer = document.createElement("div");
      footer.className = "project-card-footer";

      var toolsWrap = document.createElement("div");
      toolsWrap.className = "project-tools";
      var toolsList = Array.isArray(project.tools) ? project.tools : [];
      for (var t = 0; t < Math.min(toolsList.length, 3); t++) {
        var chip = document.createElement("span");
        chip.className = "tool-chip";
        chip.textContent = toolsList[t];
        toolsWrap.appendChild(chip);
      }

      var detailLabel = document.createElement("span");
      detailLabel.className = "detail-link-text";
      detailLabel.textContent = "Detail";
      detailLabel.appendChild(createArrowIcon());

      footer.appendChild(toolsWrap);
      footer.appendChild(detailLabel);

      body.appendChild(metaRow);
      body.appendChild(titleEl);
      body.appendChild(summaryEl);
      body.appendChild(footer);

      card.appendChild(thumb);
      card.appendChild(body);
      elements.projectsGrid.appendChild(card);
    }

    if (elements.loadMoreWrap) {
      elements.loadMoreWrap.hidden = filtered.length <= limit;
    }
  }

  /* ========================================================================
     Modal Detail Proyek
     ======================================================================== */

  function findProjectById(projectId) {
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].id === projectId) {
        return projects[i];
      }
    }
    return null;
  }

  function openProjectModal(projectId) {
    var project = findProjectById(projectId);
    if (!project || !elements.projectModal) return;

    state.activeProjectId = projectId;
    mountProjectVisual(elements.modalPreview, project);

    elements.modalCategory.textContent = project.category || "";
    elements.modalId.textContent = project.id || "";
    elements.modalYear.textContent = project.year ? "Tahun " + project.year : "";
    elements.modalTitle.textContent = project.title || "";
    elements.modalClient.textContent = project.clientName || "";
    elements.modalProblem.textContent = project.problem || "-";
    elements.modalSolution.textContent = project.solution || "-";

    while (elements.modalTools.firstChild) {
      elements.modalTools.removeChild(elements.modalTools.firstChild);
    }
    var tools = Array.isArray(project.tools) ? project.tools : [];
    for (var i = 0; i < tools.length; i++) {
      var chip = document.createElement("span");
      chip.className = "tool-chip";
      chip.textContent = tools[i];
      elements.modalTools.appendChild(chip);
    }

    var cleanDemoUrl = String(project.demoUrl || "").trim();
    if (cleanDemoUrl) {
      elements.modalDemoLink.href = cleanDemoUrl;
      elements.modalDemoLink.hidden = false;
    } else {
      elements.modalDemoLink.hidden = true;
    }

    elements.projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (elements.modalCloseBtn) elements.modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!elements.projectModal) return;
    elements.projectModal.hidden = true;
    document.body.style.overflow = "";
    state.activeProjectId = null;
  }

  function prefillFormFromModal() {
    var project = findProjectById(state.activeProjectId);
    closeProjectModal();

    if (project && elements.projectTypeSelect) {
      var options = elements.projectTypeSelect.options;
      for (var i = 0; i < options.length; i++) {
        if (options[i].value === project.category) {
          elements.projectTypeSelect.value = project.category;
          break;
        }
      }
    }

    if (project && elements.clientMessageInput) {
      elements.clientMessageInput.value =
        "Halo, saya tertarik membuat website dengan gaya seperti proyek \"" +
        project.title +
        "\" (" +
        project.category +
        "). Mohon info estimasi pengerjaan dan biayanya.";
    }

    var contactSection = document.getElementById("kontak");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
    if (elements.clientNameInput) {
      window.setTimeout(function () {
        elements.clientNameInput.focus();
      }, 400);
    }
  }

  /* ========================================================================
     Event Listeners & Inisialisasi
     ======================================================================== */

  function bindEvents() {
    if (elements.menuToggle && elements.mobileDrawer) {
      elements.menuToggle.addEventListener("click", function () {
        var isHidden = elements.mobileDrawer.hidden;
        elements.mobileDrawer.hidden = !isHidden;
        elements.menuToggle.setAttribute("aria-expanded", isHidden ? "true" : "false");
      });

      elements.mobileDrawer.addEventListener("click", function (event) {
        if (event.target && event.target.classList.contains("mobile-nav-link")) {
          elements.mobileDrawer.hidden = true;
          elements.menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    if (elements.categoryFilters) {
      elements.categoryFilters.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-category]");
        if (!btn) return;
        state.activeCategory = btn.getAttribute("data-category") || "Semua";
        state.visibleCount = PAGE_SIZE;
        renderCategoryFilters();
        renderProjects();
      });
    }

    if (elements.projectSearch) {
      elements.projectSearch.addEventListener("input", function (event) {
        state.searchQuery = event.target.value || "";
        state.visibleCount = PAGE_SIZE;
        renderProjects();
      });
    }

    if (elements.resetFilterBtn) {
      elements.resetFilterBtn.addEventListener("click", function () {
        state.activeCategory = "Semua";
        state.searchQuery = "";
        state.visibleCount = PAGE_SIZE;
        if (elements.projectSearch) elements.projectSearch.value = "";
        renderCategoryFilters();
        renderProjects();
      });
    }

    if (elements.loadMoreBtn) {
      elements.loadMoreBtn.addEventListener("click", function () {
        state.visibleCount += PAGE_SIZE;
        renderProjects();
      });
    }

    if (elements.projectsGrid) {
      elements.projectsGrid.addEventListener("click", function (event) {
        var card = event.target.closest("[data-project-id]");
        if (!card) return;
        openProjectModal(card.getAttribute("data-project-id"));
      });

      elements.projectsGrid.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        var card = event.target.closest("[data-project-id]");
        if (!card) return;
        event.preventDefault();
        openProjectModal(card.getAttribute("data-project-id"));
      });
    }

    if (elements.modalCloseBtn) {
      elements.modalCloseBtn.addEventListener("click", closeProjectModal);
    }

    if (elements.projectModal) {
      elements.projectModal.addEventListener("click", function (event) {
        if (event.target === elements.projectModal) {
          closeProjectModal();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && elements.projectModal && !elements.projectModal.hidden) {
        closeProjectModal();
      }
    });

    if (elements.modalOrderBtn) {
      elements.modalOrderBtn.addEventListener("click", prefillFormFromModal);
    }

    if (elements.copyEmailBtn) {
      elements.copyEmailBtn.addEventListener("click", function () {
        var email = String(profile.emailAddress || "").trim();
        if (!email) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(
            function () {
              showToast("Alamat email berhasil disalin.", "success");
            },
            function () {
              showToast("Gagal menyalin email. Silakan salin manual.", "error");
            }
          );
        } else {
          var tempInput = document.createElement("input");
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            document.execCommand("copy");
            showToast("Alamat email berhasil disalin.", "success");
          } catch (err) {
            showToast("Gagal menyalin email.", "error");
          }
          document.body.removeChild(tempInput);
        }
      });
    }

    if (elements.consultationForm) {
      elements.consultationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var btn = elements.submitWaBtn;
        if (btn) btn.disabled = true;

        try {
          var nameVal = String(elements.clientNameInput ? elements.clientNameInput.value : "").trim();
          var typeVal = String(elements.projectTypeSelect ? elements.projectTypeSelect.value : "").trim();
          var msgVal = String(elements.clientMessageInput ? elements.clientMessageInput.value : "").trim();
          var waNumber = sanitizePhoneNumber(profile.whatsappNumber);

          if (nameVal.length < 2) {
            showToast("Mohon isi nama Anda minimal 2 karakter.", "error");
            if (elements.clientNameInput) elements.clientNameInput.focus();
            return;
          }

          if (msgVal.length < 10) {
            showToast("Ceritakan kebutuhan website Anda minimal 10 karakter.", "error");
            if (elements.clientMessageInput) elements.clientMessageInput.focus();
            return;
          }

          if (!waNumber) {
            showToast("Nomor WhatsApp pemilik belum diatur di data/portfolio.js.", "error");
            return;
          }

          var composedText =
            "Halo " +
            (profile.brandName || "Admin") +
            ",\n" +
            "Saya *" +
            nameVal +
            "* ingin konsultasi pembuatan website.\n\n" +
            "• Jenis Website: " +
            typeVal +
            "\n" +
            "• Kebutuhan: " +
            msgVal;

          var waUrl = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(composedText);
          window.open(waUrl, "_blank", "noopener,noreferrer");
          showToast("Mengarahkan ke WhatsApp...", "success");
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    }
  }

  function init() {
    renderProfile();
    renderServices();
    renderCategoryFilters();
    renderProjects();
    bindEvents();
  }

  init();
})();
