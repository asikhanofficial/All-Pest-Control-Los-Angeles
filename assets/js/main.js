/**
 * All Pest Control Los Angeles — Main Interactive Script
 * Pure Vanilla JavaScript (ES5/ES6 compatible, works via file:// and HTTPS)
 */
(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileDrawer = document.querySelector("[data-nav-drawer]");

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // 2. Accessible FAQ Accordions
  var faqTriggers = document.querySelectorAll("[data-faq-trigger]");
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var isExpanded = trigger.getAttribute("aria-expanded") === "true";
      var targetId = trigger.getAttribute("aria-controls");
      var panel = targetId ? document.getElementById(targetId) : null;

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });

  // 3. Local Image Fallback Handler (Zero Broken Images)
  var images = document.querySelectorAll("img[data-fallback]");
  images.forEach(function (img) {
    img.addEventListener("error", function () {
      if (img.dataset.fallbackApplied === "true") {
        return;
      }
      img.dataset.fallbackApplied = "true";
      img.src = img.getAttribute("data-fallback");
    });
  });

  // 4. Service Category Filter (Services Page)
  var filterButtons = document.querySelectorAll("[data-filter-btn]");
  var serviceItems = document.querySelectorAll("[data-service-item]");
  var filterStatus = document.querySelector("[data-filter-status]");

  if (filterButtons.length && serviceItems.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var category = btn.getAttribute("data-filter-btn");
        var visibleCount = 0;

        filterButtons.forEach(function (other) {
          other.classList.remove("is-active");
          other.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        serviceItems.forEach(function (item) {
          var itemCat = item.getAttribute("data-category") || "";
          var match = category === "all" || itemCat.indexOf(category) !== -1;
          item.hidden = !match;
          if (match) {
            visibleCount += 1;
          }
        });

        if (filterStatus) {
          filterStatus.textContent = "Showing " + visibleCount + " of " + serviceItems.length + " pest control services.";
        }
      });
    });
  }

  // 5. Service Areas Live Search Filter (Service Areas Page)
  var areaSearchInput = document.querySelector("[data-area-search]");
  var regionCards = document.querySelectorAll("[data-area-group]");
  var areaSearchStatus = document.querySelector("[data-area-search-status]");

  if (areaSearchInput && regionCards.length) {
    areaSearchInput.addEventListener("input", function () {
      var query = areaSearchInput.value.trim().toLowerCase();
      var matchedRegions = 0;

      regionCards.forEach(function (card) {
        var text = card.textContent.toLowerCase();
        var match = query === "" || text.indexOf(query) !== -1;
        card.hidden = !match;
        if (match) {
          matchedRegions += 1;
        }
      });

      if (areaSearchStatus) {
        if (query === "") {
          areaSearchStatus.textContent = "Showing all 7 Los Angeles County coverage regions.";
        } else if (matchedRegions === 0) {
          areaSearchStatus.textContent = "No listed neighborhood matched \"" + areaSearchInput.value.trim() + "\". Call (888) 822-5135 to confirm local availability.";
        } else {
          areaSearchStatus.textContent = "Showing " + matchedRegions + " matching Los Angeles coverage region(s).";
        }
      }
    });
  }

  // 6. Contact Form Validation & Transparent Static-Site Feedback (About & Contact Page)
  var contactForm = document.getElementById("estimate-contact-form");
  if (contactForm) {
    var noticeBox = document.getElementById("form-status-notice");

    var setError = function (fieldId, message) {
      var input = document.getElementById(fieldId);
      var errorEl = document.getElementById(fieldId + "-error");
      if (input) {
        input.setAttribute("aria-invalid", message ? "true" : "false");
      }
      if (errorEl) {
        errorEl.textContent = message || "";
      }
    };

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameVal = (document.getElementById("contact-name").value || "").trim();
      var phoneVal = (document.getElementById("contact-phone").value || "").trim();
      var emailVal = (document.getElementById("contact-email").value || "").trim();
      var propertyVal = (document.getElementById("contact-property").value || "").trim();
      var messageVal = (document.getElementById("contact-message").value || "").trim();

      var hasError = false;

      if (nameVal.length < 2) {
        setError("contact-name", "Please enter your full name.");
        hasError = true;
      } else {
        setError("contact-name", "");
      }

      var digits = phoneVal.replace(/\D/g, "");
      if (digits.length < 10) {
        setError("contact-phone", "Please enter a valid 10-digit phone number.");
        hasError = true;
      } else {
        setError("contact-phone", "");
      }

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        setError("contact-email", "Please enter a valid email address.");
        hasError = true;
      } else {
        setError("contact-email", "");
      }

      if (!propertyVal) {
        setError("contact-property", "Please select a residential or commercial property type.");
        hasError = true;
      } else {
        setError("contact-property", "");
      }

      if (messageVal.length < 10) {
        setError("contact-message", "Please briefly describe the pest concern and your Los Angeles neighborhood.");
        hasError = true;
      } else {
        setError("contact-message", "");
      }

      if (hasError) {
        if (noticeBox) {
          noticeBox.className = "form-notice form-notice--error";
          noticeBox.innerHTML = "<strong>Please review the highlighted fields above</strong> before submitting your request.";
          noticeBox.hidden = false;
        }
        return;
      }

      if (noticeBox) {
        noticeBox.className = "form-notice form-notice--info";
        noticeBox.innerHTML =
          "<strong>Form validation passed — connected form service required:</strong> " +
          "This static website does not run an active backend mail server, so your message was not transmitted online. " +
          "To speak with a representative immediately about your " + propertyVal.toLowerCase() + " property, please call " +
          "<a href=\"tel:+18888225135\"><strong>(888) 822-5135</strong></a>.";
        noticeBox.hidden = false;
      }
    });
  }
})();
