
/* =========================================
   GYM BEAST FITNESS STUDIO
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-navigation");

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

      const isOpen = navigation.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });

    // Close menu after clicking a navigation link
    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

      link.addEventListener("click", function () {

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

      });

    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

      const clickedInsideMenu = navigation.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

      }

    });

  }

  // AUTOMATIC COPYRIGHT YEAR
  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
  // ENQUIRY FORM -> WHATSAPP
  const enquiryForm = document.getElementById("enquiry-form");
  const enquiryStatus = document.getElementById("enquiry-status");

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("enquiry-name").value.trim();
      const phone = document.getElementById("enquiry-phone").value.trim();
      const interest = document.getElementById("enquiry-interest").value;
      const message = document.getElementById("enquiry-message").value.trim();

      if (!name || !phone) {
        if (enquiryStatus) {
          enquiryStatus.textContent = "Please enter your name and phone number.";
        }
        return;
      }

      let whatsappText =
        "Hi Gym Beast, I would like to make an enquiry:\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Interested in: " + interest;

      if (message) {
        whatsappText += "\nMessage: " + message;
      }

      const whatsappUrl =
        "https://wa.me/919993100682?text=" + encodeURIComponent(whatsappText);

      if (enquiryStatus) {
        enquiryStatus.textContent = "Opening WhatsApp with your enquiry details...";
      }

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      enquiryForm.reset();
    });
  }
  // POP-UP ENQUIRY MODAL (7 seconds + scroll, 1 reminder if closed)
  const enquiryModal = document.getElementById("enquiry-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const popupForm = document.getElementById("popup-enquiry-form");
  const popupStatus = document.getElementById("popup-status");

  if (enquiryModal) {
    const INITIAL_DELAY_MS = 7000;   // 7 seconds before first popup
    const REOPEN_DELAY_MS = 45000;   // 45 seconds before reminder if closed
    const MAX_SHOWS = 2;             // Max popups per session (1st + 1 reminder)

    let timePassed = false;
    let hasScrolled = false;
    let showCount = 0;
    let popupSubmitted = false;
    let reopenTimer = null;

    try {
      showCount = parseInt(sessionStorage.getItem("gymBeastPopupCount") || "0", 10);
      popupSubmitted = sessionStorage.getItem("gymBeastPopupSubmitted") === "true";
    } catch (e) {}

    function openEnquiryModal() {
      if (popupSubmitted || showCount >= MAX_SHOWS || enquiryModal.classList.contains("open")) {
        return;
      }

      // If visitor is typing in a form field, wait 15 seconds and check again
      const activeTag = document.activeElement
        ? document.activeElement.tagName
        : "";
      if (
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        activeTag === "SELECT"
      ) {
        clearTimeout(reopenTimer);
        reopenTimer = setTimeout(openEnquiryModal, 15000);
        return;
      }

      showCount += 1;
      try {
        sessionStorage.setItem("gymBeastPopupCount", String(showCount));
      } catch (e) {}

      enquiryModal.classList.add("open");
      enquiryModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    function closeEnquiryModal() {
      enquiryModal.classList.remove("open");
      enquiryModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");

      clearTimeout(reopenTimer);

      // Schedule one reminder if closed without submitting
      if (!popupSubmitted && showCount < MAX_SHOWS) {
        reopenTimer = setTimeout(openEnquiryModal, REOPEN_DELAY_MS);
      }
    }

    function checkModalTrigger() {
      if (timePassed && hasScrolled && showCount === 0 && !popupSubmitted) {
        openEnquiryModal();
      }
    }

    if (!popupSubmitted && showCount < MAX_SHOWS) {
      // Condition 1: 7 seconds on the site
      setTimeout(function () {
        timePassed = true;
        checkModalTrigger();
      }, INITIAL_DELAY_MS);

      // Condition 2: Visitor scrolls down at least 150px
      window.addEventListener(
        "scroll",
        function onFirstScroll() {
          if (window.scrollY > 150) {
            hasScrolled = true;
            window.removeEventListener("scroll", onFirstScroll);
            checkModalTrigger();
          }
        },
        { passive: true }
      );
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeEnquiryModal);
    }

    enquiryModal.addEventListener("click", function (event) {
      if (event.target === enquiryModal) {
        closeEnquiryModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && enquiryModal.classList.contains("open")) {
        closeEnquiryModal();
      }
    });

    if (popupForm) {
      popupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("popup-name").value.trim();
        const phone = document.getElementById("popup-phone").value.trim();
        const interest = document.getElementById("popup-interest").value;

        if (!name || !phone) {
          if (popupStatus) {
            popupStatus.textContent = "Please enter your name and phone number.";
          }
          return;
        }

        popupSubmitted = true;
        clearTimeout(reopenTimer);
        try {
          sessionStorage.setItem("gymBeastPopupSubmitted", "true");
        } catch (e) {}

        const whatsappText =
          "Hi Gym Beast, I'd like to enquire:\n" +
          "Name: " + name + "\n" +
          "Phone: " + phone + "\n" +
          "Interested in: " + interest;

        const whatsappUrl =
          "https://wa.me/919993100682?text=" + encodeURIComponent(whatsappText);

        if (popupStatus) {
          popupStatus.textContent = "Opening WhatsApp...";
        }

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        popupForm.reset();

        setTimeout(closeEnquiryModal, 800);
      });
    }
  }

  // TESTIMONIALS CAROUSEL
  const testimonialsTrack = document.getElementById("testimonials-track");
  const prevReviewBtn = document.getElementById("testimonials-prev");
  const nextReviewBtn = document.getElementById("testimonials-next");

  if (testimonialsTrack && prevReviewBtn && nextReviewBtn) {
    function getScrollStep() {
      const firstCard = testimonialsTrack.querySelector(".testimonial-card");
      return firstCard ? firstCard.offsetWidth + 20 : 320;
    }

    nextReviewBtn.addEventListener("click", function () {
      const maxScroll =
        testimonialsTrack.scrollWidth - testimonialsTrack.clientWidth;

      if (testimonialsTrack.scrollLeft >= maxScroll - 10) {
        testimonialsTrack.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        testimonialsTrack.scrollBy({
          left: getScrollStep(),
          behavior: "smooth",
        });
      }
    });

    prevReviewBtn.addEventListener("click", function () {
      if (testimonialsTrack.scrollLeft <= 10) {
        testimonialsTrack.scrollTo({
          left: testimonialsTrack.scrollWidth,
          behavior: "smooth",
        });
      } else {
        testimonialsTrack.scrollBy({
          left: -getScrollStep(),
          behavior: "smooth",
        });
      }
    });
  }

  console.log("Gym Beast website loaded successfully.");

});
