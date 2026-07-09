/* Landora Properties - Core Interactive Logic */

document.addEventListener("DOMContentLoaded", () => {
  // App State
  let state = {
    wishlist: JSON.parse(localStorage.getItem("landora_wishlist")) || [],
    comparisonList: [],
    currentUser: JSON.parse(localStorage.getItem("landora_user")) || null,
    activeTestimonial: 0,
    filters: {
      location: "",
      type: "",
      priceRange: "",
      beds: "",
      landSize: ""
    }
  };

  // DOM Elements
  const header = document.querySelector("header");
  const mobileNavToggle = document.getElementById("mobileNavToggle");
  const navMenu = document.getElementById("navMenu");
  const propertyGrid = document.getElementById("featuredPropertyGrid");
  const latestPropertyGrid = document.getElementById("latestPropertyGrid");
  
  // Search & Filter inputs
  const filterLoc = document.getElementById("filterLocation");
  const filterType = document.getElementById("filterType");
  const filterPrice = document.getElementById("filterPrice");
  const filterBeds = document.getElementById("filterBeds");
  const filterLand = document.getElementById("filterLand");
  const advancedFiltersToggle = document.getElementById("advancedFiltersToggle");
  const advancedFiltersPanel = document.getElementById("advancedFiltersPanel");
  const searchBtn = document.getElementById("searchBtn");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  
  // Wishlist elements
  const wishlistToggle = document.getElementById("wishlistToggle");
  const wishlistDrawer = document.getElementById("wishlistDrawer");
  const wishlistOverlay = document.getElementById("wishlistOverlay");
  const wishlistClose = document.getElementById("wishlistClose");
  const wishlistContent = document.getElementById("wishlistContent");
  const wishlistBadge = document.getElementById("wishlistBadge");
  
  // Property Details Modal elements
  const detailsModal = document.getElementById("propertyDetailsModal");
  const detailsModalClose = document.getElementById("detailsModalClose");
  
  // Comparison elements
  const comparisonDrawer = document.getElementById("comparisonDrawer");
  const comparisonBubbles = document.getElementById("comparisonBubbles");
  const compareTriggerBtn = document.getElementById("compareTriggerBtn");
  const comparisonModal = document.getElementById("comparisonModal");
  const comparisonModalClose = document.getElementById("comparisonModalClose");
  const comparisonTableBody = document.getElementById("comparisonTableBody");
  
  // Auth elements
  const loginToggle = document.getElementById("loginToggle");
  const authModal = document.getElementById("authModal");
  const authModalClose = document.getElementById("authModalClose");
  const authTabs = document.querySelectorAll(".auth-tab");
  const authForms = document.querySelectorAll(".auth-form-panel");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  
  // WhatsApp Chat elements
  const whatsappToggle = document.getElementById("whatsappToggle");
  const whatsappChatBox = document.getElementById("whatsappChatBox");
  const whatsappSend = document.getElementById("whatsappSend");
  const whatsappInput = document.getElementById("whatsappInput");
  const whatsappChatBody = document.getElementById("whatsappChatBody");
  
  // Mortgage Calculator elements
  const calcPrice = document.getElementById("calcPrice");
  const calcPriceVal = document.getElementById("calcPriceVal");
  const calcDown = document.getElementById("calcDown");
  const calcDownVal = document.getElementById("calcDownVal");
  const calcDownPercent = document.getElementById("calcDownPercent");
  const calcRate = document.getElementById("calcRate");
  const calcRateVal = document.getElementById("calcRateVal");
  const calcTerm = document.getElementById("calcTerm");
  const calcTermVal = document.getElementById("calcTermVal");
  const monthlyPaymentText = document.getElementById("monthlyPaymentText");
  const calculatorPie = document.getElementById("calculatorPie");

  /* ==========================================================================
     1. INITIALIZATION & LAYOUT UTILITIES
     ========================================================================== */
  
  // Render main initial state
  updateAuthUI();
  updateWishlistUI();
  renderFeaturedProperties();
  renderLatestProperties();
  initTestimonials();
  initScrollAnimations();
  calculateMortgage();

  // Scroll Header Effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile Menu Toggle
  mobileNavToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    mobileNavToggle.classList.toggle("fa-bars");
    mobileNavToggle.classList.toggle("fa-xmark");
  });

  // Close menus on nav link click
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      mobileNavToggle.classList.add("fa-bars");
      mobileNavToggle.classList.remove("fa-xmark");
    });
  });

  // Advanced Filters Panel Toggle
  if (advancedFiltersToggle) {
    advancedFiltersToggle.addEventListener("click", (e) => {
      e.preventDefault();
      advancedFiltersPanel.classList.toggle("active");
      advancedFiltersToggle.querySelector("i").classList.toggle("fa-chevron-down");
      advancedFiltersToggle.querySelector("i").classList.toggle("fa-chevron-up");
    });
  }

  /* ==========================================================================
     2. PROPERTY RENDERING & FILTERING
     ========================================================================== */

  // Helper to construct property card HTML
  function createPropertyCard(property) {
    const isFavorited = state.wishlist.includes(property.id);
    const priceFormatted = property.type === "commercial" && property.status === "for-rent" 
      ? `Rs. ${property.price.toLocaleString()}/mo` 
      : `Rs. ${property.price.toLocaleString()}`;
    
    // Details display logic
    let detailsHtml = "";
    if (property.type === "land") {
      detailsHtml = `
        <div class="property-detail-item"><i class="fa-solid fa-maximize"></i> ${property.landSize}</div>
        <div class="property-detail-item"><i class="fa-solid fa-compass"></i> Zoned</div>
      `;
    } else if (property.type === "commercial") {
      detailsHtml = `
        <div class="property-detail-item"><i class="fa-solid fa-building"></i> Office</div>
        <div class="property-detail-item"><i class="fa-solid fa-maximize"></i> ${property.sqft.toLocaleString()} sqft</div>
      `;
    } else {
      detailsHtml = `
        <div class="property-detail-item"><i class="fa-solid fa-bed"></i> ${property.beds} Beds</div>
        <div class="property-detail-item"><i class="fa-solid fa-bath"></i> ${property.baths} Baths</div>
        <div class="property-detail-item"><i class="fa-solid fa-maximize"></i> ${property.sqft.toLocaleString()} sqft</div>
      `;
    }

    return `
      <div class="property-card reveal" data-id="${property.id}">
        <div class="property-img-wrapper">
          <img src="${property.image}" alt="${property.title}" class="property-img" loading="lazy">
          <span class="property-tag ${property.status === 'for-rent' ? 'tag-rent' : ''}">
            ${property.type.toUpperCase()} • ${property.status.replace("-", " ").toUpperCase()}
          </span>
          <button class="property-wishlist-btn ${isFavorited ? 'active' : ''}" data-id="${property.id}" aria-label="Add to favorites">
            <i class="${isFavorited ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
        <div class="property-info">
          <div class="property-price">${priceFormatted}</div>
          <h3 class="property-title">${property.title}</h3>
          <div class="property-location"><i class="fa-solid fa-location-dot"></i> ${property.location}</div>
          <div class="property-details">
            ${detailsHtml}
          </div>
          <div class="property-card-actions">
            <button class="btn btn-outline btn-sm view-details-btn" data-id="${property.id}">View Details</button>
            <button class="btn btn-primary btn-sm compare-toggle-btn" data-id="${property.id}">
              <i class="fa-solid fa-scale-balanced"></i> Compare
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Render featured grid
  function renderFeaturedProperties() {
    const featured = PROPERTIES.filter(p => p.isFeatured);
    propertyGrid.innerHTML = featured.map(p => createPropertyCard(p)).join("");
    setupCardEventListeners(propertyGrid);
  }

  // Render latest grid (can be filtered)
  function renderLatestProperties(filteredList = PROPERTIES) {
    if (filteredList.length === 0) {
      latestPropertyGrid.innerHTML = `
        <div style="grid-column: span 3; text-align: center; padding: 40px; color: var(--neutral-gray-dark);">
          <i class="fa-solid fa-house-chimney-crack" style="font-size: 3rem; color: var(--neutral-gray-medium); margin-bottom: 16px; display:block;"></i>
          <h3>No matching properties found</h3>
          <p>Try adjusting your search filters or price ranges.</p>
        </div>
      `;
      return;
    }
    latestPropertyGrid.innerHTML = filteredList.map(p => createPropertyCard(p)).join("");
    setupCardEventListeners(latestPropertyGrid);
  }

  // Card click handlers
  function setupCardEventListeners(container) {
    // Details Button click
    container.querySelectorAll(".view-details-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        openDetailsModal(id);
      });
    });

    // Wishlist Toggle click
    container.querySelectorAll(".property-wishlist-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.dataset.id);
        toggleWishlistItem(id);
      });
    });

    // Compare Toggle click
    container.querySelectorAll(".compare-toggle-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.dataset.id);
        toggleComparisonItem(id);
      });
    });
  }

  // Search Action
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      state.filters.location = filterLoc.value;
      state.filters.type = filterType.value;
      state.filters.priceRange = filterPrice.value;
      state.filters.beds = filterBeds.value;
      state.filters.landSize = filterLand.value;

      applyFilters();
      // Scroll to listings section
      document.getElementById("latest").scrollIntoView({ behavior: "smooth" });
    });
  }

  // Reset Action
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      filterLoc.value = "";
      filterType.value = "";
      filterPrice.value = "";
      filterBeds.value = "";
      filterLand.value = "";
      
      state.filters = { location: "", type: "", priceRange: "", beds: "", landSize: "" };
      renderLatestProperties();
      showToast("Search filters reset", "info");
    });
  }

  function applyFilters() {
    let results = PROPERTIES;

    // Filter location
    if (state.filters.location) {
      const locQuery = state.filters.location.toLowerCase();
      results = results.filter(p => p.location.toLowerCase().includes(locQuery));
    }

    // Filter type
    if (state.filters.type) {
      results = results.filter(p => p.type === state.filters.type);
    }

    // Filter beds
    if (state.filters.beds) {
      const minBeds = parseInt(state.filters.beds);
      results = results.filter(p => p.beds >= minBeds);
    }

    // Filter price
    if (state.filters.priceRange) {
      const [min, max] = state.filters.priceRange.split("-").map(Number);
      if (max) {
        results = results.filter(p => p.price >= min && p.price <= max);
      } else {
        results = results.filter(p => p.price >= min);
      }
    }

    // Filter land size
    if (state.filters.landSize) {
      if (state.filters.landSize === "1a") {
        results = results.filter(p => p.landSize !== "N/A" && p.landSize.includes("Acres") && parseFloat(p.landSize) >= 1);
      } else if (state.filters.landSize === "5a") {
        results = results.filter(p => p.landSize !== "N/A" && p.landSize.includes("Acres") && parseFloat(p.landSize) >= 5);
      } else if (state.filters.landSize === "under-1a") {
        results = results.filter(p => p.landSize !== "N/A" && (p.landSize.includes("sqft") || (p.landSize.includes("Acres") && parseFloat(p.landSize) < 1)));
      }
    }

    renderLatestProperties(results);
    showToast(`Found ${results.length} matching properties`, "info");
  }

  /* ==========================================================================
     3. WISHLIST / FAVORITES
     ========================================================================== */

  // Toggle wishlist
  wishlistToggle.addEventListener("click", (e) => {
    e.preventDefault();
    wishlistDrawer.parentElement.classList.add("active");
  });

  wishlistClose.addEventListener("click", () => {
    wishlistDrawer.parentElement.classList.remove("active");
  });

  wishlistOverlay.addEventListener("click", () => {
    wishlistDrawer.parentElement.classList.remove("active");
  });

  function toggleWishlistItem(id) {
    const index = state.wishlist.indexOf(id);
    if (index === -1) {
      state.wishlist.push(id);
      showToast("Added to favorites wishlist", "success");
    } else {
      state.wishlist.splice(index, 1);
      showToast("Removed from favorites", "info");
    }

    localStorage.setItem("landora_wishlist", JSON.stringify(state.wishlist));
    updateWishlistUI();
    
    // Rerender grids to update heart buttons
    renderFeaturedProperties();
    // Re-apply current search result to keep listings updated
    applyFilters();
  }

  function updateWishlistUI() {
    // Badge counter
    wishlistBadge.textContent = state.wishlist.length;
    wishlistBadge.style.display = state.wishlist.length > 0 ? "flex" : "none";

    // Drawer contents
    if (state.wishlist.length === 0) {
      wishlistContent.innerHTML = `
        <div class="wishlist-empty-state">
          <i class="fa-regular fa-heart"></i>
          <p>Your wishlist is empty.</p>
          <p style="font-size: 0.8rem; color: var(--neutral-gray-medium); margin-top: 8px;">Explore listings and click the heart icon to save them.</p>
        </div>
      `;
      return;
    }

    const wishItems = PROPERTIES.filter(p => state.wishlist.includes(p.id));
    wishlistContent.innerHTML = wishItems.map(p => `
      <div class="wishlist-item">
        <img src="${p.image}" alt="${p.title}" class="wishlist-item-img">
        <div class="wishlist-item-details">
          <h4 class="wishlist-item-title">${p.title}</h4>
          <div class="wishlist-item-price">Rs. ${p.price.toLocaleString()}</div>
          <button class="wishlist-item-remove" data-id="${p.id}">
            <i class="fa-solid fa-trash-can"></i> Remove
          </button>
        </div>
      </div>
    `).join("");

    // Remove buttons inside wishlist drawer
    wishlistContent.querySelectorAll(".wishlist-item-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        toggleWishlistItem(id);
      });
    });
  }

  /* ==========================================================================
     4. PROPERTY DETAILS MODAL
     ========================================================================== */

  function openDetailsModal(id) {
    const property = PROPERTIES.find(p => p.id === id);
    if (!property) return;

    const agent = AGENTS.find(a => a.id === property.agentId) || AGENTS[0];
    const priceFormatted = property.type === "commercial" && property.status === "for-rent" 
      ? `Rs. ${property.price.toLocaleString()}/mo` 
      : `Rs. ${property.price.toLocaleString()}`;

    // Specs
    let specsHtml = "";
    if (property.type === "land") {
      specsHtml = `
        <div class="modal-spec-item"><i class="fa-solid fa-maximize"></i> Size: ${property.landSize}</div>
        <div class="modal-spec-item"><i class="fa-solid fa-calendar-day"></i> Listed: ${property.yearBuilt}</div>
      `;
    } else {
      specsHtml = `
        ${property.beds ? `<div class="modal-spec-item"><i class="fa-solid fa-bed"></i> ${property.beds} Beds</div>` : ''}
        ${property.baths ? `<div class="modal-spec-item"><i class="fa-solid fa-bath"></i> ${property.baths} Baths</div>` : ''}
        ${property.sqft ? `<div class="modal-spec-item"><i class="fa-solid fa-maximize"></i> ${property.sqft.toLocaleString()} Sqft</div>` : ''}
        <div class="modal-spec-item"><i class="fa-solid fa-calendar-days"></i> Built: ${property.yearBuilt}</div>
      `;
    }

    const modalBody = detailsModal.querySelector(".modal-box");
    
    // Inject contents
    modalBody.innerHTML = `
      <button class="modal-close" id="detailsModalClose"><i class="fa-solid fa-xmark"></i></button>
      <div class="property-modal-grid">
        <div class="modal-body-content">
          <!-- Gallery -->
          <div class="modal-gallery">
            <img src="${property.gallery[0]}" id="modalActiveGalleryImg" alt="${property.title}">
            <div class="modal-gallery-nav">
              ${property.gallery.map((img, idx) => `
                <button class="btn-icon btn-sm gallery-dot-btn ${idx === 0 ? 'active' : ''}" data-src="${img}">
                  ${idx + 1}
                </button>
              `).join("")}
            </div>
          </div>
          
          <h2>${property.title}</h2>
          <div class="property-location"><i class="fa-solid fa-location-dot"></i> ${property.location}</div>
          <div class="modal-price">${priceFormatted}</div>
          
          <div class="modal-specs">
            ${specsHtml}
          </div>
          
          <div class="modal-description">
            <h3 style="margin-bottom: 12px; color: var(--primary-deep);">Overview</h3>
            <p>${property.description}</p>
          </div>
          
          <div class="modal-features">
            <h3 style="margin-bottom: 16px; color: var(--primary-deep);">Key Amenities</h3>
            <ul class="modal-features-list">
              ${property.features.map(f => `<li><i class="fa-solid fa-check"></i> ${f}</li>`).join("")}
            </ul>
          </div>

          <div class="modal-map-wrapper">
            <h3 style="margin-bottom: 16px; color: var(--primary-deep);">Property Map Location</h3>
            <div class="mock-map">
              <div class="mock-map-bg"></div>
              <div class="mock-map-marker"><i class="fa-solid fa-location-pin"></i></div>
              <div style="position: absolute; bottom: 10px; left: 10px; background-color: rgba(10,17,40,0.85); color: #fff; padding: 4px 8px; font-size: 0.75rem; border-radius: 4px;">
                Google Maps Mock - ${property.location}
              </div>
            </div>
          </div>
        </div>

        <div class="modal-sidebar">
          <!-- Agent details -->
          <div class="agent-card-mini">
            <img src="${agent.image}" alt="${agent.name}" class="agent-photo-mini">
            <h4 class="agent-name-mini">${agent.name}</h4>
            <div class="agent-role-mini">${agent.role}</div>
            <div style="color: var(--accent-gold-bright); margin-bottom: 12px;">
              ${Array(Math.floor(agent.rating)).fill('<i class="fa-solid fa-star"></i>').join("")}
              ${agent.rating % 1 !== 0 ? '<i class="fa-solid fa-star-half-stroke"></i>' : ''}
              <span style="color: var(--neutral-gray-dark); font-size: 0.85rem;">(${agent.rating})</span>
            </div>
            <div class="agent-contact-mini">
              <div><i class="fa-solid fa-phone"></i> ${agent.phone}</div>
              <div><i class="fa-solid fa-envelope"></i> ${agent.email}</div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="inquiry-form-wrapper">
            <h3>Inquire About Property</h3>
            <form class="inquiry-form" id="modalInquiryForm">
              <input type="text" placeholder="Your Name" required>
              <input type="email" placeholder="Email Address" required>
              <input type="tel" placeholder="Phone Number">
              <textarea rows="4" placeholder="I am interested in this property and would like more details..." required></textarea>
              <button type="submit" class="btn btn-primary" style="width: 100%;">Submit Inquiry</button>
            </form>
          </div>
        </div>
      </div>
    `;

    // Open Modal
    detailsModal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scroll

    // Modal Gallery handlers
    const activeImg = document.getElementById("modalActiveGalleryImg");
    modalBody.querySelectorAll(".gallery-dot-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        modalBody.querySelectorAll(".gallery-dot-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeImg.src = btn.dataset.src;
      });
    });

    // Modal Close handlers
    const closeBtn = document.getElementById("detailsModalClose");
    closeBtn.addEventListener("click", closeModal);
    detailsModal.addEventListener("click", (e) => {
      if (e.target === detailsModal) closeModal();
    });

    // Inquiry Form Submit handler
    const inquiryForm = document.getElementById("modalInquiryForm");
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
      showToast("Thank you! Your inquiry has been sent to the agent.", "success");
    });
  }

  function closeModal() {
    detailsModal.classList.remove("active");
    document.body.style.overflow = ""; // Re-enable scroll
  }

  /* ==========================================================================
     5. PROPERTY COMPARISON TOOL
     ========================================================================== */

  function toggleComparisonItem(id) {
    const property = PROPERTIES.find(p => p.id === id);
    if (!property) return;

    const listIdx = state.comparisonList.findIndex(p => p.id === id);
    
    if (listIdx > -1) {
      // Remove
      state.comparisonList.splice(listIdx, 1);
      showToast(`${property.title} removed from comparison`, "info");
    } else {
      // Add (limit to 3)
      if (state.comparisonList.length >= 3) {
        showToast("You can compare up to 3 properties at a time", "error");
        return;
      }
      state.comparisonList.push(property);
      showToast(`${property.title} added to comparison`, "success");
    }

    updateComparisonDrawerUI();
  }

  function updateComparisonDrawerUI() {
    if (state.comparisonList.length === 0) {
      comparisonDrawer.classList.remove("active");
      return;
    }

    comparisonDrawer.classList.add("active");

    // Render comparison bubbles
    comparisonBubbles.innerHTML = state.comparisonList.map(p => `
      <div class="comparison-item-bubble">
        <img src="${p.image}" alt="${p.title}">
        <span>${p.title.substring(0, 16)}...</span>
        <i class="fa-solid fa-circle-xmark comparison-item-bubble-remove" data-id="${p.id}"></i>
      </div>
    `).join("");

    // Setup bubble remove buttons
    comparisonBubbles.querySelectorAll(".comparison-item-bubble-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        toggleComparisonItem(id);
      });
    });

    // Enable compare trigger button only if 2 or more selected
    if (state.comparisonList.length >= 2) {
      compareTriggerBtn.removeAttribute("disabled");
      compareTriggerBtn.style.opacity = "1";
    } else {
      compareTriggerBtn.setAttribute("disabled", "true");
      compareTriggerBtn.style.opacity = "0.5";
    }
  }

  // Open comparison comparison side-by-side
  compareTriggerBtn.addEventListener("click", () => {
    if (state.comparisonList.length < 2) return;

    // Render table
    const columns = state.comparisonList;
    
    let tableHtml = `
      <tr>
        <th>Feature</th>
        ${columns.map(p => `
          <th>
            <img src="${p.image}" alt="${p.title}" class="comparison-table-image">
            <div>${p.title}</div>
          </th>
        `).join("")}
      </tr>
      <tr>
        <td><strong>Price</strong></td>
        ${columns.map(p => `<td style="color: var(--accent-gold-hover); font-weight:700;">Rs. ${p.price.toLocaleString()}</td>`).join("")}
      </tr>
      <tr>
        <td><strong>Type</strong></td>
        ${columns.map(p => `<td>${p.type.toUpperCase()}</td>`).join("")}
      </tr>
      <tr>
        <td><strong>Location</strong></td>
        ${columns.map(p => `<td>${p.location}</td>`).join("")}
      </tr>
      <tr>
        <td><strong>Bedrooms / Baths</strong></td>
        ${columns.map(p => `<td>${p.beds ? `${p.beds} Beds / ${p.baths} Baths` : 'N/A'}</td>`).join("")}
      </tr>
      <tr>
        <td><strong>Land Size / Build Area</strong></td>
        ${columns.map(p => `<td>${p.sqft ? `${p.sqft.toLocaleString()} sqft` : 'N/A'} (${p.landSize})</td>`).join("")}
      </tr>
      <tr>
        <td><strong>Year Built</strong></td>
        ${columns.map(p => `<td>${p.yearBuilt}</td>`).join("")}
      </tr>
      <tr>
        <td><strong>Action</strong></td>
        ${columns.map(p => `
          <td>
            <button class="btn btn-primary btn-sm comp-modal-view-details" data-id="${p.id}">View Details</button>
          </td>
        `).join("")}
      </tr>
    `;

    comparisonTableBody.innerHTML = tableHtml;
    
    // Add event listeners to table details buttons
    comparisonTableBody.querySelectorAll(".comp-modal-view-details").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        comparisonModal.classList.remove("active");
        openDetailsModal(id);
      });
    });

    comparisonModal.classList.add("active");
  });

  comparisonModalClose.addEventListener("click", () => {
    comparisonModal.classList.remove("active");
  });

  comparisonModal.addEventListener("click", (e) => {
    if (e.target === comparisonModal) comparisonModal.classList.remove("active");
  });

  /* ==========================================================================
     6. MORTGAGE CALCULATOR
     ========================================================================== */

  // Calculator Event Listeners
  if (calcPrice) {
    [calcPrice, calcDown, calcRate, calcTerm].forEach(input => {
      input.addEventListener("input", () => {
        syncCalculatorInputs();
        calculateMortgage();
      });
    });
  }

  function syncCalculatorInputs() {
    calcPriceVal.textContent = `Rs. ${parseInt(calcPrice.value).toLocaleString()}`;
    
    // Downpayment calculation (depends on home price value)
    const priceVal = parseInt(calcPrice.value);
    const downPercent = parseInt(calcDown.value);
    const downAmount = Math.round(priceVal * (downPercent / 100));
    
    calcDownVal.textContent = `Rs. ${downAmount.toLocaleString()}`;
    calcDownPercent.textContent = `(${downPercent}%)`;
    
    calcRateVal.textContent = `${calcRate.value}%`;
    calcTermVal.textContent = `${calcTerm.value} Years`;
  }

  function calculateMortgage() {
    if (!calcPrice) return;

    const price = parseInt(calcPrice.value);
    const downPercent = parseInt(calcDown.value);
    const downPayment = price * (downPercent / 100);
    const principal = price - downPayment;
    const annualRate = parseFloat(calcRate.value);
    const years = parseInt(calcTerm.value);

    // Monthly values
    const monthlyRate = (annualRate / 12) / 100;
    const months = years * 12;

    let monthlyPayment = 0;
    if (monthlyRate === 0) {
      monthlyPayment = principal / months;
    } else {
      monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    }

    monthlyPaymentText.textContent = `Rs. ${Math.round(monthlyPayment).toLocaleString()}`;

    // Update dynamic Pie chart using gradients
    // Calculate total interest vs principal
    const totalPayments = monthlyPayment * months;
    const totalInterest = totalPayments - principal;
    const interestPercent = (totalInterest / totalPayments) * 100;
    const principalPercent = 100 - interestPercent;

    calculatorPie.style.background = `conic-gradient(
      var(--accent-gold) 0% ${principalPercent}%,
      var(--primary-slate) ${principalPercent}% 100%
    )`;
  }

  /* ==========================================================================
     7. USER AUTHENTICATION
     ========================================================================== */

  loginToggle.addEventListener("click", (e) => {
    e.preventDefault();
    if (state.currentUser) {
      // Logout flow
      state.currentUser = null;
      localStorage.removeItem("landora_user");
      updateAuthUI();
      showToast("Logged out successfully", "info");
    } else {
      authModal.classList.add("active");
    }
  });

  authModalClose.addEventListener("click", () => {
    authModal.classList.remove("active");
  });

  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) authModal.classList.remove("active");
  });

  // Auth Tabs toggle
  authTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      authTabs.forEach(t => t.classList.remove("active"));
      authForms.forEach(f => f.classList.remove("active"));
      
      tab.classList.add("active");
      authForms[index].classList.add("active");
    });
  });

  // Login form submit
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value;
    const name = email.split("@")[0]; // Simple extraction
    
    state.currentUser = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
    localStorage.setItem("landora_user", JSON.stringify(state.currentUser));
    
    authModal.classList.remove("active");
    updateAuthUI();
    showToast(`Welcome back, ${state.currentUser.name}!`, "success");
    loginForm.reset();
  });

  // Register form submit
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = registerForm.querySelector('input[type="text"]').value;
    const email = registerForm.querySelector('input[type="email"]').value;
    
    state.currentUser = { name, email };
    localStorage.setItem("landora_user", JSON.stringify(state.currentUser));
    
    authModal.classList.remove("active");
    updateAuthUI();
    showToast(`Account created! Welcome, ${name}`, "success");
    registerForm.reset();
  });

  function updateAuthUI() {
    if (state.currentUser) {
      loginToggle.innerHTML = `<i class="fa-solid fa-user-check"></i> ${state.currentUser.name} (Logout)`;
      loginToggle.style.color = "var(--accent-gold-bright)";
    } else {
      loginToggle.innerHTML = `<i class="fa-solid fa-user"></i> Login / Register`;
      loginToggle.style.color = "";
    }
  }

  /* ==========================================================================
     8. WHATSAPP CHAT WIDGET
     ========================================================================== */

  whatsappToggle.addEventListener("click", () => {
    whatsappChatBox.classList.toggle("active");
  });

  // Close chat when clicking outside
  document.addEventListener("click", (e) => {
    if (!whatsappChatBox.contains(e.target) && !whatsappToggle.contains(e.target)) {
      whatsappChatBox.classList.remove("active");
    }
  });

  whatsappSend.addEventListener("click", handleWhatsappSend);
  whatsappInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleWhatsappSend();
  });

  function handleWhatsappSend() {
    const text = whatsappInput.value.trim();
    if (!text) return;

    // Append User message
    appendChatMessage(text, "user");
    whatsappInput.value = "";

    // Scroll to bottom
    whatsappChatBody.scrollTop = whatsappChatBody.scrollHeight;

    // Simulated reply after 1.5s
    setTimeout(() => {
      // Typing indicator placeholder
      const typingId = appendChatMessage("...", "agent typing");
      whatsappChatBody.scrollTop = whatsappChatBody.scrollHeight;

      setTimeout(() => {
        // Remove typing indicator and append actual message
        document.getElementById(typingId).remove();
        
        let responseText = "Hello! Thank you for reaching out to Landora Properties. An agent specializing in your requested location will contact you shortly via WhatsApp.";
        
        if (text.toLowerCase().includes("land") || text.toLowerCase().includes("plot")) {
          responseText = "Great! Ravindu Dineth, our Marketing Manager, has been notified. Would you like us to schedule a site tour of our latest land plots?";
        } else if (text.toLowerCase().includes("house") || text.toLowerCase().includes("apartment")) {
          responseText = "Splendid choice. Asith Karunarathne, our owner, can send you floor plans and virtual walkthroughs of our luxury properties. What is your preferred budget range?";
        }
        
        appendChatMessage(responseText, "agent");
        whatsappChatBody.scrollTop = whatsappChatBody.scrollHeight;
      }, 1200);
    }, 800);
  }

  function appendChatMessage(text, sender) {
    const bubble = document.createElement("div");
    const id = "msg_" + Math.random().toString(36).substr(2, 9);
    bubble.id = id;
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;
    whatsappChatBody.appendChild(bubble);
    return id;
  }

  /* ==========================================================================
     9. TESTIMONIALS SLIDER & SYSTEM TOASTS
     ========================================================================== */

  function initTestimonials() {
    const track = document.getElementById("testimonialTrack");
    const dotsContainer = document.getElementById("testimonialDots");
    
    // Inject slides
    track.innerHTML = TESTIMONIALS.map(t => `
      <div class="testimonial-slide">
        <div class="testimonial-stars">
          ${Array(t.rating).fill('<i class="fa-solid fa-star"></i>').join("")}
        </div>
        <p class="testimonial-quote">"${t.quote}"</p>
        <div class="testimonial-author">
          <img src="${t.image}" alt="${t.name}" class="testimonial-author-img">
          <div style="text-align: left;">
            <div class="testimonial-author-name">${t.name}</div>
            <div class="testimonial-author-role">${t.role}</div>
          </div>
        </div>
      </div>
    `).join("");

    // Inject dots
    dotsContainer.innerHTML = TESTIMONIALS.map((_, idx) => `
      <div class="slider-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></div>
    `).join("");

    const dots = dotsContainer.querySelectorAll(".slider-dot");
    dots.forEach(dot => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.dataset.index);
        state.activeTestimonial = idx;
        updateTestimonialsUI();
      });
    });

    // Auto rotate every 6 seconds
    setInterval(() => {
      state.activeTestimonial = (state.activeTestimonial + 1) % TESTIMONIALS.length;
      updateTestimonialsUI();
    }, 6000);
  }

  function updateTestimonialsUI() {
    const track = document.getElementById("testimonialTrack");
    const dots = document.querySelectorAll(".slider-dot");
    
    track.style.transform = `translateX(-${state.activeTestimonial * 100}%)`;
    
    dots.forEach((dot, idx) => {
      if (idx === state.activeTestimonial) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  // Toast notification manager
  function showToast(message, type = "info") {
    // Check if container exists, else create it
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
    
    let icon = "fa-info-circle";
    if (type === "success") icon = "fa-check-circle";
    if (type === "error") icon = "fa-exclamation-circle";
    
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    // Trigger transition
    setTimeout(() => {
      toast.classList.add("active");
    }, 50);

    // Auto remove after 3.5s
    setTimeout(() => {
      toast.classList.remove("active");
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 3500);
  }

  // Intersection Observer for scroll animations
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    
    // Watch for dynamic card changes
    const observerMutations = new MutationObserver(() => {
      document.querySelectorAll(".reveal:not(.active)").forEach(el => observer.observe(el));
    });
    
    observerMutations.observe(document.body, { childList: true, subtree: true });
  }

  // Global contact form submission
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.reset();
      showToast("Thank you for contacting us! Our team will reach out to you shortly.", "success");
    });
  }
});
