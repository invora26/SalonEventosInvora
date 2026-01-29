/* main.js (OPTIMIZADO) */

(() => {
  "use strict";

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  /* --- DATA FEATURES (Contenido dinámico) --- */
  const featuresData = {
    capacidad: {
      title: "Gran Capacidad y Flexibilidad",
      desc: "Desde recepciones íntimas de 50 personas hasta galas magníficas de 500 invitados. Arquitectura modular y techos de doble altura.",
      img: "assets/img/Capacidad.webp",
    },
    banquete: {
      title: "Alta Cocina de Autor",
      desc: "Menús de 3 a 5 tiempos diseñados por chefs ejecutivos. Opciones veganas, maridaje de vinos y pruebas de menú incluidas.",
      img: "assets/img/Banquete.webp",
    },
    valet: {
      title: "Valet Parking Ejecutivo",
      desc: "Recepción de vehículos con personal uniformado y seguro de responsabilidad civil. Estacionamiento privado y vigilado.",
      img: "assets/img/ValetParking.webp",
    },
    planner: {
      title: "Wedding Planner In-House",
      desc: "Tu renta incluye servicio de coordinación profesional. Gestión de proveedores, logística y cronograma minuto a minuto.",
      img: "assets/img/WeddingPlanner.webp",
    },
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function preloadImages(urls = []) {
    urls.forEach((url) => {
      if (!url) return;
      const img = new Image();
      img.decoding = "async";
      img.src = url;
    });
  }

  function idle(fn) {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(fn, { timeout: 1200 });
    } else {
      setTimeout(fn, 350);
    }
  }

  /* =========================================
     SELECT FEATURE (Global para onclick del HTML)
     ========================================= */
  window.selectFeature = function selectFeature(featureKey, element, forceLoad = false) {
    
    if (!forceLoad && element && element.classList.contains("active")) return;

    const cards = $$(".nav-card");
    for (const card of cards) card.classList.remove("active");
    if (element) element.classList.add("active");

    const data = featuresData[featureKey];
    if (!data) return;

    preloadImages([data.img]);

    const displayArea = $("#displayArea");
    if (displayArea) {
      const img = $("#featureImg");
      const title = $("#featureTitle");
      const desc = $("#featureDesc");

      displayArea.classList.remove("fade-in");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (img) {
            img.fetchPriority = "high";
            img.decoding = "async";
            img.src = data.img;
          }
          if (title) title.textContent = data.title;
          if (desc) desc.textContent = data.desc;

          displayArea.classList.add("fade-in");
        });
      });
    }

    const mobileContainer = element ? $(".mobile-feature-content", element) : null;
    if (mobileContainer) {
      mobileContainer.innerHTML = `
        <img src="${data.img}" alt="${data.title}" loading="eager" decoding="async" fetchpriority="high">
        <h4>${data.title}</h4>
        <p>${data.desc}</p>
        <a href="#contacto" class="btn-link" style="font-size:1.2rem; color:#333; border-bottom:1px solid #ccc;">
          Cotizar <i class="fa-solid fa-arrow-right"></i>
        </a>
      `;
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    
    window.scrollTo(0, 0);
    if (window.location.hash) { history.replaceState(null, null, window.location.pathname); }

    /* =========================================
       1. MODAL DEMO
       ========================================= */
    const modal = $("#demo-modal");
    const closeModalBtn = $("#close-modal-btn");

    const showDemoModal = (e) => {
      if (e) e.preventDefault();
      if (modal) modal.classList.add("is-open");
    };

    const closeDemoModal = () => {
      if (modal) modal.classList.remove("is-open");
    };

    if (closeModalBtn) closeModalBtn.addEventListener("click", closeDemoModal);

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeDemoModal();
      });
    }

    const whatsappButtons = $$(".btn-whatsapp-float, a[href*='wa.me']");
    whatsappButtons.forEach((btn) => btn.addEventListener("click", showDemoModal));

    /* =========================================
       2. SCROLL REVEAL
       ========================================= */
    const revealElements = $$(".reveal-section");

    const vh = window.innerHeight || 800;
    revealElements.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.95) el.classList.add("is-visible");
    });

    const revealObserver = new IntersectionObserver((entries) => {
      requestAnimationFrame(() => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -20px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* =========================================
       3. MENÚ MÓVIL
       ========================================= */
    const navToggle = $("#nav-toggle");
    const navMenu = $("#nav-menu");
    const header = $(".site-header");
    let lastScrollTop = 0;
    const scrollThreshold = 100;

    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("show-menu");
        document.body.classList.toggle("menu-is-open");

        const icon = $("i", navToggle);
        if (icon) {
          if (navMenu.classList.contains("show-menu")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
          } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
          }
        }
      });
    }

    const navLinks = $$(".nav-link, .nav-cta");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navMenu) navMenu.classList.remove("show-menu");
        document.body.classList.remove("menu-is-open");

        const icon = navToggle ? $("i", navToggle) : null;
        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      });
    });

    window.addEventListener("scroll", () => {
      if (!header) return;
      const isMobileMenuOpen = document.body.classList.contains("menu-is-open");
      const scrollTop = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);

      if (isMobileMenuOpen) {
        header.classList.remove("header--hidden");
        lastScrollTop = scrollTop;
        return;
      }

      if (scrollTop > lastScrollTop && scrollTop > scrollThreshold) {
        header.classList.add("header--hidden");
      } else {
        header.classList.remove("header--hidden");
      }
      lastScrollTop = scrollTop;
    }, { passive: true });

    /* =========================================
       4. FEATURES INIT + PRECARGA
       ========================================= */
    const firstCard = $(".nav-card.active");
    if (firstCard) window.selectFeature("capacidad", firstCard, true);

    const displayArea = $("#displayArea");
    if (displayArea) setTimeout(() => displayArea.classList.add("fade-in"), 200);

    idle(() => {
      preloadImages([
        featuresData.banquete.img,
        featuresData.valet.img,
        featuresData.planner.img,
        "assets/img/Galeria1.webp",
        "assets/img/Galeria2.webp",
      ]);
    });

    /* =========================================
       5. LIGHTBOX
       ========================================= */
    const galleryItems = $$(".gallery-item");
    const lightboxModal = $("#lightboxModal");
    const lightboxImage = $("#lightboxImage");
    const closeBtn = $(".close-lightbox");

    if (lightboxModal && lightboxModal.parentElement !== document.body) {
      document.body.appendChild(lightboxModal);
    }

    function openLightbox(src) {
      if (!lightboxModal || !lightboxImage) return;
      lightboxImage.decoding = "async";
      lightboxImage.loading = "eager";
      lightboxImage.src = src;
      lightboxModal.classList.add("active");
    }

    function closeLightbox() {
      if (!lightboxModal) return;
      lightboxModal.classList.remove("active");
    }

    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const img = $("img", item);
        if (!img) return;
        openLightbox(img.currentSrc || img.src);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (lightboxModal) {
      lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    /* =========================================
       6. CALENDARIO
       ========================================= */
    const dateTrigger = $("#dateTrigger");
    const calendarPopup = $("#calendarPopup");
    const dateText = $("#dateText");
    const fechaRealInput = $("#fechaReal");
    const calendarGrid = $("#calendarGrid");
    const monthYearDisplay = $("#monthYearDisplay");
    const yearSelect = $("#yearSelect");
    const prevMonthBtn = $("#prevMonth");
    const nextMonthBtn = $("#nextMonth");

    const monthNames = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const minYear = today.getFullYear();
    const maxYear = minYear + 10;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    function clampToMinMonthYear(dateObj) {
      const y = dateObj.getFullYear();
      const m = dateObj.getMonth();
      if (y < minYear) {
        dateObj.setFullYear(minYear);
        dateObj.setMonth(today.getMonth());
        return;
      }
      if (y === minYear && m < today.getMonth()) {
        dateObj.setMonth(today.getMonth());
      }
    }

    function populateYearSelect() {
      if (!yearSelect) return;
      yearSelect.innerHTML = "";
      for (let y = minYear; y <= maxYear; y++) {
        const opt = document.createElement("option");
        opt.value = String(y);
        opt.textContent = String(y);
        yearSelect.appendChild(opt);
      }
    }

    function updateNavButtonsState(dateObj) {
      if (!prevMonthBtn || !nextMonthBtn) return;
      const y = dateObj.getFullYear();
      const m = dateObj.getMonth();
      const atMinMonth = y === minYear && m === today.getMonth();
      const atMaxMonth = y === maxYear && m === 11;

      prevMonthBtn.disabled = atMinMonth;
      nextMonthBtn.disabled = atMaxMonth;
      prevMonthBtn.style.opacity = atMinMonth ? "0.35" : "1";
      nextMonthBtn.style.opacity = atMaxMonth ? "0.35" : "1";
      prevMonthBtn.style.cursor = atMinMonth ? "not-allowed" : "pointer";
      nextMonthBtn.style.cursor = atMaxMonth ? "not-allowed" : "pointer";
    }

    function renderCalendar(dateObj) {
      if (!calendarGrid || !monthYearDisplay) return;
      clampToMinMonthYear(dateObj);
      const year = dateObj.getFullYear();
      const month = dateObj.getMonth();
      if (yearSelect) yearSelect.value = String(year);
      monthYearDisplay.textContent = `${monthNames[month]} ${year}`;
      updateNavButtonsState(dateObj);

      calendarGrid.innerHTML = "";
      const firstDayIndex = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      for (let x = 0; x < firstDayIndex; x++) {
        const emptyDiv = document.createElement("div");
        emptyDiv.classList.add("calendar-day", "empty");
        calendarGrid.appendChild(emptyDiv);
      }
      for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement("div");
        dayDiv.classList.add("calendar-day");
        dayDiv.textContent = i;
        const candidate = new Date(year, month, i);
        candidate.setHours(0, 0, 0, 0);

        if (candidate <= today) {
          dayDiv.classList.add("disabled");
        } else {
          dayDiv.addEventListener("click", () => {
            const formatStr = candidate.toISOString().split("T")[0];
            if (fechaRealInput) fechaRealInput.value = formatStr;
            if (dateText) {
              dateText.textContent = `${i} de ${monthNames[month]} ${year}`;
              dateText.style.color = "#fff";
            }
            calendarPopup.classList.remove("active");
          });
        }
        calendarGrid.appendChild(dayDiv);
      }
    }

    if (dateTrigger && calendarPopup) {
      populateYearSelect();
      clampToMinMonthYear(currentDate);

      dateTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        dateTrigger.classList.remove("input-error");
        const parent = dateTrigger.parentElement;
        const msg = parent ? parent.querySelector(".form-error-msg") : null;
        if (msg) msg.remove();

        calendarPopup.classList.toggle("active");
        renderCalendar(currentDate);
      });

      document.addEventListener("click", (e) => {
        if (!dateTrigger.contains(e.target) && !calendarPopup.contains(e.target)) {
          calendarPopup.classList.remove("active");
        }
      });

      if (yearSelect) {
        yearSelect.addEventListener("change", (e) => {
          e.stopPropagation();
          const selectedYear = parseInt(yearSelect.value, 10);
          currentDate.setFullYear(selectedYear);
          clampToMinMonthYear(currentDate);
          renderCalendar(currentDate);
        });
      }
      if (prevMonthBtn) {
        prevMonthBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const y = currentDate.getFullYear();
          const m = currentDate.getMonth();
          if (y === minYear && m === today.getMonth()) return;
          currentDate.setMonth(m - 1);
          clampToMinMonthYear(currentDate);
          renderCalendar(currentDate);
        });
      }
      if (nextMonthBtn) {
        nextMonthBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const y = currentDate.getFullYear();
          const m = currentDate.getMonth();
          if (y === maxYear && m === 11) return;
          currentDate.setMonth(m + 1);
          renderCalendar(currentDate);
        });
      }
    }

    /* =========================================
       7. VALIDACIÓN Y FORMULARIO (MODO DEMO)
       ========================================= */
    const phoneInput = $("#telefono");
    if (phoneInput) {
      phoneInput.addEventListener("input", (e) => {
        const x = e.target.value.replace(/\D/g, "").match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
        if (x) {
          e.target.value = !x[2] ? x[1] : `${x[1]} ${x[2]}${x[3] ? ` ${x[3]}` : ""}`;
        }
        clearError(phoneInput);
      });
    }

    const nameInput = $("#nombre");
    if (nameInput) {
      nameInput.addEventListener("input", () => clearError(nameInput));
    }

    const form = $("#leadForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValid = true;
        const nombre = $("#nombre");
        if (nombre && nombre.value.trim() === "") {
          showError(nombre, "Por favor, escribe tu nombre completo.");
          isValid = false;
        } else if (nombre) {
          clearError(nombre);
        }

        const telefono = $("#telefono");
        const cleanPhone = telefono ? telefono.value.replace(/\D/g, "") : "";
        if (telefono && cleanPhone.length < 10) {
          showError(telefono, "Ingresa un número válido de 10 dígitos.");
          isValid = false;
        } else if (telefono) {
          clearError(telefono);
        }

        const fecha = $("#fechaReal");
        const dateTriggerEl = $("#dateTrigger");
        if (fecha && fecha.value === "") {
          showError(dateTriggerEl, "Selecciona una fecha tentativa.");
          isValid = false;
        } else if (dateTriggerEl) {
          clearError(dateTriggerEl);
        }

        if (isValid) showDemoModal(e);
      });
    }

    function showError(element, message) {
      if (!element) return;
      element.classList.add("input-error");
      const parent = element.parentElement;
      if (!parent || parent.querySelector(".form-error-msg")) return;

      const msg = document.createElement("span");
      msg.className = "form-error-msg";
      msg.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${message}`;
      parent.appendChild(msg);
    }

    function clearError(element) {
      if (!element) return;
      element.classList.remove("input-error");
      const parent = element.parentElement;
      if (!parent) return;
      const msg = parent.querySelector(".form-error-msg");
      if (msg) msg.remove();
    }
  });
})();