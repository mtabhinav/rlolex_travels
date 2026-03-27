const STORAGE_KEY = "rolex_travels_packages";
const WHATSAPP_NUMBER = "918137032183";
const PACKAGE_IMAGE_OVERRIDES = {
  "pkg-dubai-delight": "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=80",
  "pkg-kashmir-escape": "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1600&q=80",
  "pkg-premium-umrah": "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1600&q=80"
};

const defaultPackages = [
  {
    id: "pkg-dubai-delight",
    title: "Dubai Delight",
    destination: "Dubai",
    category: "International",
    duration: "5 Nights / 6 Days",
    price: "From INR 48,000",
    image: PACKAGE_IMAGE_OVERRIDES["pkg-dubai-delight"],
    summary: "City landmarks, desert safari, shopping, and optional visa assistance for a popular family-friendly getaway.",
    highlights: ["Burj Khalifa", "Desert Safari", "Marina Cruise", "Visa Support"],
    itinerary: [
      "Day 1: Arrival in Dubai and hotel check-in.",
      "Day 2: Dubai city tour with major attractions.",
      "Day 3: Desert safari with evening entertainment.",
      "Day 4: Marina cruise and leisure shopping time.",
      "Day 5: Optional Abu Dhabi excursion or free day.",
      "Day 6: Check-out and departure."
    ]
  },
  {
    id: "pkg-kashmir-escape",
    title: "Kashmir Escape",
    destination: "Kashmir",
    category: "Domestic",
    duration: "6 Nights / 7 Days",
    price: "From INR 32,500",
    image: PACKAGE_IMAGE_OVERRIDES["pkg-kashmir-escape"],
    summary: "Scenic valleys, houseboat stay, local sightseeing, and a calm mountain holiday suitable for couples and families.",
    highlights: ["Srinagar", "Gulmarg", "Pahalgam", "Houseboat"],
    itinerary: [
      "Day 1: Arrival in Srinagar and shikara ride.",
      "Day 2: Srinagar local sightseeing.",
      "Day 3: Excursion to Gulmarg.",
      "Day 4: Transfer to Pahalgam.",
      "Day 5: Valley exploration and leisure time.",
      "Day 6: Return to Srinagar.",
      "Day 7: Departure."
    ]
  },
  {
    id: "pkg-premium-umrah",
    title: "Premium Umrah Retreat",
    destination: "Makkah & Madinah",
    category: "Umrah",
    duration: "10 Nights",
    price: "From INR 1,18,000",
    image: PACKAGE_IMAGE_OVERRIDES["pkg-premium-umrah"],
    summary: "Premium Umrah package with close-to-Haram hotels, guided support, and smooth group coordination.",
    highlights: ["Near Haram Hotel", "Visa Included", "Guided Ziyarah", "Group Departure"],
    itinerary: [
      "Day 1: Departure and arrival in Madinah.",
      "Day 2: Rest and local orientation.",
      "Day 3: Ziyarah in Madinah.",
      "Day 4: Transfer to Makkah and Umrah rituals.",
      "Day 5: Free ibadah time.",
      "Day 6: Guided support and optional local visit.",
      "Day 7: Continued stay in Makkah.",
      "Day 8: Leisure and worship time.",
      "Day 9: Final preparations and departure briefing.",
      "Day 10: Return journey."
    ]
  }
];

function loadPackages() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPackages));
    return defaultPackages;
  }

  try {
    const parsedPackages = JSON.parse(stored);
    return parsedPackages.map((pkg) => ({
      ...pkg,
      image: PACKAGE_IMAGE_OVERRIDES[pkg.id] || pkg.image
    }));
  } catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPackages));
    return defaultPackages;
  }
}

function savePackages(packages) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(packages));
}

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderPackageCards(packages) {
  const container = document.querySelector("#packageResults");
  if (!container) return;

  if (!packages.length) {
    container.innerHTML = `<div class="empty-state">No packages match your filters. Try another destination or category.</div>`;
    return;
  }

  container.innerHTML = packages.map((pkg) => `
    <article class="package-card">
      <div class="package-media">
        <img src="${escapeHtml(pkg.image || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80")}" alt="${escapeHtml(pkg.title)} travel package image">
      </div>
      <div class="package-head">
        <span class="badge">${escapeHtml(pkg.category)}</span>
        <strong class="package-price">${escapeHtml(pkg.price)}</strong>
      </div>
      <h3>${escapeHtml(pkg.title)}</h3>
      <div class="package-meta">
        <span class="meta-pill">${escapeHtml(pkg.destination)}</span>
        <span class="meta-pill">${escapeHtml(pkg.duration)}</span>
      </div>
      <p>${escapeHtml(pkg.summary)}</p>
      <ul class="highlights">
        ${pkg.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
      <details>
        <summary>View day-wise itinerary</summary>
        <ul class="itinerary-list">
          ${pkg.itinerary.map((day) => `<li>${escapeHtml(day)}</li>`).join("")}
        </ul>
      </details>
      <div class="admin-list-actions">
        <a class="btn btn-primary" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Rolex Travels, I want to book the package: ${pkg.title}`)}" target="_blank" rel="noreferrer">Book on WhatsApp</a>
        <a class="btn btn-soft" href="tel:+918137032183">Call</a>
      </div>
    </article>
  `).join("");
}

function populateFilters(packages) {
  const destinationFilter = document.querySelector("#destinationFilter");
  const categoryFilter = document.querySelector("#categoryFilter");
  if (!destinationFilter || !categoryFilter) return;

  const destinations = [...new Set(packages.map((pkg) => pkg.destination))].sort();
  const categories = [...new Set(packages.map((pkg) => pkg.category))].sort();

  destinationFilter.innerHTML = `<option value="all">All destinations</option>${destinations.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("")}`;
  categoryFilter.innerHTML = `<option value="all">All categories</option>${categories.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("")}`;
}

function setupPackageFilters() {
  const packages = loadPackages();
  const searchInput = document.querySelector("#searchInput");
  const destinationFilter = document.querySelector("#destinationFilter");
  const categoryFilter = document.querySelector("#categoryFilter");
  if (!searchInput || !destinationFilter || !categoryFilter) return;

  populateFilters(packages);

  const applyFilters = () => {
    const searchValue = normalizeText(searchInput.value);
    const destinationValue = normalizeText(destinationFilter.value);
    const categoryValue = normalizeText(categoryFilter.value);

    const filtered = packages.filter((pkg) => {
      const searchable = [
        pkg.title,
        pkg.destination,
        pkg.category,
        pkg.summary,
        ...(pkg.highlights || []),
        ...(pkg.itinerary || [])
      ].join(" ").toLowerCase();

      const matchesSearch = !searchValue || searchable.includes(searchValue);
      const matchesDestination = destinationValue === "all" || normalizeText(pkg.destination) === destinationValue;
      const matchesCategory = categoryValue === "all" || normalizeText(pkg.category) === categoryValue;
      return matchesSearch && matchesDestination && matchesCategory;
    });

    renderPackageCards(filtered);
  };

  searchInput.addEventListener("input", applyFilters);
  destinationFilter.addEventListener("change", applyFilters);
  categoryFilter.addEventListener("change", applyFilters);
  renderPackageCards(packages);
}

function serializePackageForm(form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  return {
    id: data.id || `pkg-${Date.now()}`,
    title: data.title.trim(),
    destination: data.destination.trim(),
    category: data.category.trim(),
    duration: data.duration.trim(),
    price: data.price.trim(),
    image: data.image.trim(),
    summary: data.summary.trim(),
    highlights: data.highlights.split(",").map((item) => item.trim()).filter(Boolean),
    itinerary: data.itinerary.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
  };
}

function renderAdminPackages() {
  const list = document.querySelector("#adminPackageList");
  if (!list) return;
  const packages = loadPackages();

  list.innerHTML = packages.map((pkg) => `
    <article class="admin-list-card" data-package-id="${escapeHtml(pkg.id)}">
      <div class="card-inline">
        <span class="badge">${escapeHtml(pkg.category)}</span>
        <strong>${escapeHtml(pkg.price)}</strong>
      </div>
      <div class="package-media">
        <img src="${escapeHtml(pkg.image || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80")}" alt="${escapeHtml(pkg.title)} package preview">
      </div>
      <h3>${escapeHtml(pkg.title)}</h3>
      <p><strong>Destination:</strong> ${escapeHtml(pkg.destination)}</p>
      <p><strong>Duration:</strong> ${escapeHtml(pkg.duration)}</p>
      <p>${escapeHtml(pkg.summary)}</p>
      <div class="admin-list-actions">
        <button class="small-btn edit" type="button" data-action="edit" data-id="${escapeHtml(pkg.id)}">Edit</button>
        <button class="small-btn delete" type="button" data-action="delete" data-id="${escapeHtml(pkg.id)}">Delete</button>
      </div>
    </article>
  `).join("");
}

function fillPackageForm(pkg) {
  const form = document.querySelector("#packageForm");
  if (!form || !pkg) return;

  form.elements.id.value = pkg.id;
  form.elements.title.value = pkg.title;
  form.elements.destination.value = pkg.destination;
  form.elements.category.value = pkg.category;
  form.elements.duration.value = pkg.duration;
  form.elements.price.value = pkg.price;
  form.elements.image.value = pkg.image || "";
  form.elements.summary.value = pkg.summary;
  form.elements.highlights.value = (pkg.highlights || []).join(", ");
  form.elements.itinerary.value = (pkg.itinerary || []).join("\n");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupAdminCms() {
  const form = document.querySelector("#packageForm");
  const resetButton = document.querySelector("#resetFormBtn");
  const list = document.querySelector("#adminPackageList");
  if (!form || !resetButton || !list) return;

  renderAdminPackages();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const packageData = serializePackageForm(form);
    const packages = loadPackages();
    const existingIndex = packages.findIndex((pkg) => pkg.id === packageData.id);

    if (existingIndex >= 0) {
      packages[existingIndex] = packageData;
    } else {
      packages.unshift(packageData);
    }

    savePackages(packages);
    form.reset();
    form.elements.id.value = "";
    renderAdminPackages();
    alert("Package saved successfully.");
  });

  resetButton.addEventListener("click", () => {
    form.reset();
    form.elements.id.value = "";
  });

  list.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const action = target.dataset.action;
    const id = target.dataset.id;
    if (!action || !id) return;

    const packages = loadPackages();
    const selectedPackage = packages.find((pkg) => pkg.id === id);

    if (action === "edit" && selectedPackage) {
      fillPackageForm(selectedPackage);
    }

    if (action === "delete") {
      const updatedPackages = packages.filter((pkg) => pkg.id !== id);
      savePackages(updatedPackages);
      renderAdminPackages();
    }
  });
}

function handleWhatsAppForm(formId, introText, fieldMap) {
  const form = document.querySelector(formId);
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const lines = Object.entries(fieldMap).map(([key, label]) => `${label}: ${formData.get(key) || ""}`);
    const message = `${introText}\n${lines.join("\n")}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    form.reset();
  });
}

function setupScrollCues() {
  const cues = document.querySelectorAll(".scroll-cue");
  cues.forEach((cue) => {
    cue.addEventListener("click", (event) => {
      const href = cue.getAttribute("href");
      if (!href || !href.startsWith("#") && !href.startsWith(".")) return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function setupRevealOnScroll() {
  const elements = document.querySelectorAll(".reveal-on-scroll");
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.16,
    rootMargin: "0px 0px -40px 0px"
  });

  elements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;
    observer.observe(element);
  });
}

function setupActiveNavigation() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".top-nav a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;

    const normalizedHref = href.split("/").pop();
    const isActive =
      normalizedHref === currentPath ||
      (currentPath === "" && normalizedHref === "index.html");

    if (isActive) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

function setupMobileMenu() {
  const headers = document.querySelectorAll(".site-header");
  if (!headers.length) return;

  headers.forEach((header) => {
    const toggle = header.querySelector(".mobile-menu-toggle");
    const navLinks = header.querySelectorAll(".top-nav a");
    if (!toggle) return;

    const closeMenu = () => {
      header.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 1024) {
          closeMenu();
        }
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024) {
        closeMenu();
      }
    });
  });
}

function setupHeroSlider() {
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".hero-slide")];
  const dots = [...slider.querySelectorAll(".hero-dot")];
  if (slides.length < 2) return;

  let activeIndex = 0;

  const renderSlide = (nextIndex) => {
    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === nextIndex);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === nextIndex);
    });
  };

  window.setInterval(() => {
    activeIndex = (activeIndex + 1) % slides.length;
    renderSlide(activeIndex);
  }, 4200);
}

function setupHomeDashboardSync() {
  const title = document.querySelector("#dashboardTitle");
  const subtitle = document.querySelector("#dashboardSubtitle");
  const item1Title = document.querySelector("#dashboardItem1Title");
  const item1Text = document.querySelector("#dashboardItem1Text");
  const item2Title = document.querySelector("#dashboardItem2Title");
  const item2Text = document.querySelector("#dashboardItem2Text");
  const item3Title = document.querySelector("#dashboardItem3Title");
  const item3Text = document.querySelector("#dashboardItem3Text");
  const items = [...document.querySelectorAll(".dashboard-item")];
  const sections = [...document.querySelectorAll("[data-dashboard-key]")];

  if (!title || !subtitle || !item1Title || !item1Text || !item2Title || !item2Text || !item3Title || !item3Text || !sections.length) {
    return;
  }

  const dashboardContent = {
    trust: {
      title: "Why Choose Rolex Travels",
      subtitle: "Carefully arranged travel support",
      items: [
        ["Trusted Guidance", "Clear support before booking, during planning, and after inquiry."],
        ["Transparent Service", "Travel details, package inclusions, and direct communication made simple."],
        ["Responsive Team", "Fast assistance for holidays, visas, and pilgrimage travel."]
      ]
    },
    packages: {
      title: "Packages Dashboard",
      subtitle: "Trips organized by destination and style",
      items: [
        ["Domestic Tours", "Shortlisted options for families, couples, and group departures."],
        ["International Travel", "Popular destinations with itinerary highlights and pricing."],
        ["Smart Filters", "Search by title, destination, category, and trip highlights."]
      ]
    },
    pages: {
      title: "Service Pages",
      subtitle: "Each service has its own landing page",
      items: [
        ["Packages Portal", "Dedicated package browsing with card-based travel discovery."],
        ["Visa Desk", "Country-wise visa guidance and inquiry forms in one place."],
        ["Booking Support", "Direct contact and request forms for quick traveler follow-up."]
      ]
    },
    visa: {
      title: "Visa Assistance",
      subtitle: "Documentation and destination support",
      items: [
        ["Tourist Visas", "Support for leisure travel paperwork and preparation."],
        ["Business & Visit", "Invitation, sponsor, and appointment readiness guidance."],
        ["Document Checks", "Passport, photos, travel proof, and financial records reviewed clearly."]
      ]
    },
    pilgrimage: {
      title: "Hajj & Umrah Planning",
      subtitle: "Pilgrimage options with practical details",
      items: [
        ["Economy Umrah", "Comfort-focused group support with clear hotel distance details."],
        ["Premium Umrah", "Shorter walking distance and executive-level comfort planning."],
        ["Hajj Support", "Structured orientation, movement coordination, and traveler guidance."]
      ]
    },
    booking: {
      title: "Booking Requests",
      subtitle: "Direct help from inquiry to confirmation",
      items: [
        ["Quick Contact", "WhatsApp and phone support for urgent traveler requests."],
        ["Booking Form", "Collect dates, destination, traveler count, and special requests."],
        ["Follow-up Ready", "Messages open directly with the details already prepared."]
      ]
    },
    testimonials: {
      title: "Trust & Feedback",
      subtitle: "Confidence built through real support",
      items: [
        ["Traveler Reviews", "Holiday and pilgrimage experiences that build credibility."],
        ["Secure Workflow", "Clear channels and verified support touchpoints."],
        ["Reliable Team", "Fast responses and practical help when travelers need it most."]
      ]
    }
  };

  let activeKey = "";

  const renderDashboard = (key) => {
    const content = dashboardContent[key];
    if (!content || activeKey === key) return;

    activeKey = key;

    title.textContent = content.title;
    subtitle.textContent = content.subtitle;
    item1Title.textContent = content.items[0][0];
    item1Text.textContent = content.items[0][1];
    item2Title.textContent = content.items[1][0];
    item2Text.textContent = content.items[1][1];
    item3Title.textContent = content.items[2][0];
    item3Text.textContent = content.items[2][1];

    items.forEach((item, index) => {
      item.classList.toggle("is-active", index === 0);
    });
  };

  const updateDashboardByScroll = () => {
    const viewportCenter = window.innerHeight * 0.45;
    let closestSection = null;
    let closestDistance = Number.POSITIVE_INFINITY;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const distance = Math.abs(sectionCenter - viewportCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestSection = section;
      }
    });

    if (!closestSection) return;

    const nextKey = closestSection.getAttribute("data-dashboard-key");
    renderDashboard(nextKey);
  };

  let ticking = false;
  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateDashboardByScroll();
      ticking = false;
    });
  };

  renderDashboard("trust");
  updateDashboardByScroll();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

document.addEventListener("DOMContentLoaded", () => {
  setupPackageFilters();
  setupAdminCms();
  setupActiveNavigation();
  setupMobileMenu();
  setupHeroSlider();
  setupHomeDashboardSync();
  setupScrollCues();
  setupRevealOnScroll();
  handleWhatsAppForm("#visaInquiryForm", "Visa inquiry from Rolex Travels website", {
    name: "Name",
    country: "Country",
    purpose: "Purpose",
    phone: "Phone",
    message: "Message"
  });
  handleWhatsAppForm("#bookingForm", "Booking request from Rolex Travels website", {
    name: "Name",
    package: "Package / Destination",
    date: "Travel date",
    travelers: "Travelers",
    phone: "Phone",
    message: "Special request"
  });
});
