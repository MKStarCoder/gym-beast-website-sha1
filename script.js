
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

  console.log("Gym Beast website loaded successfully.");

});
