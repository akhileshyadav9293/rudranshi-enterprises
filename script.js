
// Update copyright year
document.getElementById("year").textContent = new Date().getFullYear();


// Mobile Navigation Menu
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});


// ==========================================
// WHATSAPP ENQUIRY CONFIGURATION
// ==========================================

const WHATSAPP_NUMBER = "919977036065";

const DEFAULT_ENQUIRY_MESSAGE = `Hello Rudranshi Enterprises,

I am interested in your services.
I would like to enquire about:
1. Laptop Repair
2. Desktop Repair
3. CCTV Camera Sales
4. CCTV Camera Installation

Please share your service details, pricing and availability.

Thank you.`;


// ==========================================
// CUSTOM WHATSAPP ENQUIRY FORM
// ==========================================

const enquiryButton = document.getElementById("send-enquiry");
const enquiryField = document.getElementById("enquiry-message");

if (enquiryButton && enquiryField) {

  enquiryButton.addEventListener("click", () => {

    // Get customer's custom message
    const customMessage = enquiryField.value.trim();

    // Use custom message or default full message
    const message = customMessage || DEFAULT_ENQUIRY_MESSAGE;

    // Encode message for WhatsApp URL
    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Clear the enquiry field after submit
    enquiryField.value = "";

  });

}


// ==========================================
// UPDATE ALL WHATSAPP LINKS
// ==========================================

// Header, floating button and other WhatsApp links
document.querySelectorAll(
  'a[href*="wa.me"], .floating-whatsapp, .whatsapp-link, .nav-cta'
).forEach(link => {

  link.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_ENQUIRY_MESSAGE)}`;

  link.target = "_blank";

  link.rel = "noopener noreferrer";

});


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const revealItems = document.querySelectorAll(
  ".service-card, .about-copy, .about-visual, .contact-grid > div, .review-card, .reviews-summary, .footer-map-wrap"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealItems.forEach(item => {
    revealObserver.observe(item);
  });

} else {

  // Fallback for browsers without IntersectionObserver
  revealItems.forEach(item => {
    item.classList.add("is-visible");
  });

}


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {
  const toggleBackToTop = () => {
    backToTopButton.classList.toggle("is-visible", window.scrollY > 420);
  };

  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (location.hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  });
}
