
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
// INFINITE SERVICE MARQUEE
// ==========================================

const marquee = document.querySelector(".service-marquee");
const marqueeTrack = document.querySelector(".marquee-track");

function setupMarquee() {
  if (!marquee || !marqueeTrack) return;

  const seed = marqueeTrack.querySelector(".marquee-group");
  if (!seed) return;

  marqueeTrack.replaceChildren(seed);

  const minWidth = Math.max(marquee.offsetWidth, window.innerWidth) + 48;
  while (marqueeTrack.scrollWidth < minWidth) {
    const clone = seed.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    marqueeTrack.appendChild(clone);
  }

  const filledGroups = [...marqueeTrack.children];
  filledGroups.forEach(group => {
    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    marqueeTrack.appendChild(clone);
  });

  marqueeTrack.style.setProperty("--marquee-distance", `${marqueeTrack.scrollWidth / 2}px`);
}

setupMarquee();
window.addEventListener("resize", setupMarquee);
window.addEventListener("load", setupMarquee);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(setupMarquee);
}


// ==========================================
// STICKY HEADER STATE
// ==========================================

const siteTop = document.getElementById("site-top");

if (siteTop) {
  const toggleStickyHeader = () => {
    siteTop.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", toggleStickyHeader, { passive: true });
  toggleStickyHeader();
}


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const revealItems = document.querySelectorAll(
  ".reveal, .service-card, .about-copy, .about-visual, .contact-grid > div, .review-card, .reviews-summary, .footer-map-wrap, .footer-row, .hero-bottom"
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
// RESPONSIVE FOOTER MAP
// ==========================================

const footerMapCard = document.querySelector(".footer-map-card");
const footerMap = document.querySelector(".footer-map");
const footerMapSrc = footerMap ? footerMap.getAttribute("data-src") : "";
let footerMapSize = "";
let footerMapTimer = 0;

function fitFooterMap() {
  if (!footerMapCard || !footerMap || !footerMapSrc) return;

  const rect = footerMapCard.getBoundingClientRect();
  const width = Math.round(rect.width);
  const height = Math.round(rect.height);
  if (!width || !height) return;

  footerMap.style.width = `${width}px`;
  footerMap.style.height = `${height}px`;
  footerMap.setAttribute("width", String(width));
  footerMap.setAttribute("height", String(height));

  const nextSize = `${width}x${height}`;
  if (nextSize === footerMapSize && footerMap.getAttribute("src")) return;

  footerMapSize = nextSize;
  window.clearTimeout(footerMapTimer);
  footerMapTimer = window.setTimeout(() => {
    footerMap.src = footerMapSrc;
  }, 80);
}

fitFooterMap();
window.addEventListener("resize", fitFooterMap);
window.addEventListener("orientationchange", fitFooterMap);
window.addEventListener("load", fitFooterMap);

if ("ResizeObserver" in window && footerMapCard) {
  new ResizeObserver(fitFooterMap).observe(footerMapCard);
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
