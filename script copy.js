document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Send the visitor's own enquiry text to the shop's WhatsApp number.
const enquiryButton = document.getElementById("send-enquiry");
const enquiryField = document.getElementById("enquiry-message");
if (enquiryButton && enquiryField) {
  enquiryButton.addEventListener("click", () => {
    const customMessage = enquiryField.value.trim();
    const message = customMessage ||
      "Hello Rudranshi Enterprises, I would like to enquire about laptop/desktop repair or CCTV camera sales and installation. Please share the details.";
    const whatsappUrl = "https://wa.me/919977036065?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

// Reveal service and content blocks as they enter the viewport.
const revealItems = document.querySelectorAll(
  ".service-card, .about-copy, .about-visual, .contact-grid > div"
);
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}
