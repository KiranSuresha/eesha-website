/**
 * EESHA — Slow Handlooms & Modern Silhouettes
 * Interactive Web Experience Controller
 */

// Data Structure: Collection Pieces mapped to asset images
const COLLECTION_PRODUCTS = {
  "heritage-01": {
    id: "heritage-01",
    title: "Terracotta Handloom Chanderi Saree",
    chapter: "Chapter I: Sarees",
    category: "Saree",
    tag: "Sarees Showcase",
    code: "ESH-HL-01",
    image: "assets/saree-chanderi.png",
    colors: ["sienna", "peach"],
    specifications: {
      fabric: "Pure Handloom Chanderi Silk-Cotton",
      craft: "Traditional Ek-Naliya Weave",
      dye: "Natural Sienna Clay & Madder Root Dyes",
      origin: "Chanderi, Madhya Pradesh",
    },
    description:
      "An exquisite expression of daily luxury. Woven with organic gold threads and hand-spun organic cotton, this terracotta piece captures the warm tones of earth. Its lightweight translucent feel is perfect for contemporary grace.",
  },
  "heritage-02": {
    id: "heritage-02",
    title: "Earthy Ochre Mulberry Silk Saree",
    chapter: "Chapter I: Sarees",
    category: "Saree",
    tag: "Sarees Showcase",
    code: "ESH-HL-02",
    image: "assets/saree-ajrakh.png",
    colors: ["ochre", "charcoal"],
    specifications: {
      fabric: "Pure Mulberry Tussar Silk",
      craft: "Hand-Block Ajrakh Print",
      dye: "Natural Pomegranate Ochre & Indigo Dyes",
      origin: "Bhuj, Gujarat",
    },
    description:
      "This heritage draped masterpiece showcases rich mustard sienna tones with charcoal patterns. Block-printed by eighth-generation artisans using organic indigo and natural turmeric dyes, it defines regal yet functional comfort.",
  },
  "heritage-03": {
    id: "heritage-03",
    title: "Sienna Gold Heritage Dress Material",
    chapter: "Chapter III: Dress Materials",
    category: "Dress Material",
    tag: "Dress Materials Showcase",
    code: "ESH-HL-03",
    image: "assets/dress-maheshwari.png",
    colors: ["ochre", "peach"],
    specifications: {
      fabric: "Organic Giza Cotton & Linen",
      craft: "Sujaani Needlework & Zari Borders",
      dye: "Earthy Turmeric Gold & Organic Soft Clay Dyes",
      origin: "Maheshwar, Madhya Pradesh",
    },
    description:
      "Capturing the serene warmth of a summer sunrise, this Maheshwari dress material set glows with micro sienna gold highlights. Embellished with delicate hand-stitched needlework along clean, timeless edges.",
  },
  "festive-01": {
    id: "festive-01",
    title: "Sienna Silk Embroidered Salwar Set",
    chapter: "Chapter II: Salwars & Kurthis",
    category: "Salwar",
    tag: "Salwars Showcase",
    code: "ESH-FS-01",
    image: "assets/salwar-silk.jpeg",
    colors: ["sienna", "maroon"],
    specifications: {
      fabric: "Hand-spun Raw Katia Silk",
      craft: "Zardozi & Delicate Kantha Embroidery",
      dye: "Madder Clay & Wild Bark Dark Gold Dyes",
      origin: "Varanasi, Uttar Pradesh",
    },
    description:
      "A breathtaking classic silhouette designed with hand-spun raw silk. Adorned with delicate embroidery on the neckline, cuffs, and hem, this warm terracotta piece represents understated festive celebration.",
  },
  "festive-02": {
    id: "festive-02",
    title: "Royal Crimson Banarasi Saree",
    chapter: "Chapter I: Sarees",
    category: "Saree",
    tag: "Sarees Showcase",
    code: "ESH-FS-02",
    image: "assets/saree-banarasi.jpg",
    colors: ["maroon", "ochre"],
    specifications: {
      fabric: "Pure Katan Silk with Fine Gold Zari",
      craft: "Kadwa Hand-weaving Technique",
      dye: "Alkanet Root Crimson & Marigold Dyes",
      origin: "Varanasi, Uttar Pradesh",
    },
    description:
      "Crafted in heavy hand-woven crimson silk, this iconic drape shimmers with golden heritage motifs. Designed for legacy occasions, yet engineered with a featherlight drape that floats with you.",
  },
  "everyday-01": {
    id: "everyday-01",
    title: "Heritage Charcoal Linen Kurthi",
    chapter: "Chapter II: Salwars & Kurthis",
    category: "Kurthi",
    tag: "Salwars Showcase",
    code: "ESH-EG-01",
    image: "assets/kurthi-linen.jpeg",
    colors: ["charcoal", "peach"],
    specifications: {
      fabric: "100% Belgian Flax-Linen",
      craft: "Hand-Loomed Linen Weave with Inset Panels",
      dye: "Natural Harda Charcoal & Iron Rust Dyes",
      origin: "Bhagalpur, Bihar",
    },
    description:
      "Our signature everyday staple. Crafted in lightweight linen, dyed naturally using organic charcoal and iron-rust solutions. Features a relaxed asymmetric fit that stays airy in hot summers.",
  },
  "everyday-02": {
    id: "everyday-02",
    title: "Pastel Sienna Linen Dress Material",
    chapter: "Chapter III: Dress Materials",
    category: "Dress Material",
    tag: "Dress Materials Showcase",
    code: "ESH-EG-02",
    image: "assets/dress-khadi.jpeg",
    colors: ["peach", "sienna"],
    specifications: {
      fabric: "Organic Khadi-Linen Blend",
      craft: "Hand-Block Pastel Print & Jamdani Accents",
      dye: "Natural Beetroot Peach & Catechu Brown Dyes",
      origin: "Phulia, West Bengal",
    },
    description:
      "An elegant short-tunic dress material set in soft clay pink and pastel sienna tones. Crafted from skin-breathing organic Khadi, finished with signature delicate thread work for absolute comfort and poise.",
  },
};

// State Variables
let currentTheme = localStorage.getItem("eesha-theme") || "light";

// DOM Elements
document.addEventListener("DOMContentLoaded", () => {
  setupPreloader();
  setupThemeToggle();
  setupNavigation();
  setupHeroSlideshow();
  setupProductCards();
  setupDetailModal();
  setupContactForm();
  setupScrollAnimations();
});

/**
 * Hero Gallery Portrait Slideshow (Cross-Fade Transition)
 */
function setupHeroSlideshow() {
  const slides = document.querySelectorAll(".hero-fullscreen-bg .slide");
  if (slides.length <= 1) return;

  let currentSlide = 0;
  setInterval(() => {
    try {
      slides[currentSlide].classList.remove("active");
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add("active");
    } catch (error) {
      console.error("Error in hero slideshow transition:", error);
    }
  }, 4000); // Cross-fade every 4 seconds
}

/**
 * 1. Elegant Preloader Screen
 */
function setupPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  // Hide preloader after assets load
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("loaded");
      // Trigger animations for hero section
      document.querySelectorAll(".hero-content > *").forEach((el) => {
        el.style.animationPlayState = "running";
      });
    }, 1200); // Elegant delay for branding appreciation
  });

  // Fallback in case loading takes too long
  setTimeout(() => {
    preloader.classList.add("loaded");
  }, 3500);
}

/**
 * 2. Premium Theme Swapper (Light Ivory <-> Dark Gold)
 */
function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  // Apply initial theme
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  toggleBtn.addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";

    // Smooth transition trigger
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("eesha-theme", currentTheme);

    updateThemeIcon(currentTheme);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector("#theme-toggle i");
  if (!icon) return;
  if (theme === "dark") {
    icon.className = "fas fa-sun"; // Show sun icon to switch to light
    icon.style.color = "#d3ae6d";
  } else {
    icon.className = "fas fa-moon"; // Show moon icon to switch to dark
    icon.style.color = "#1C1A17";
  }
}

/**
 * 3. Mobile Header Navigation
 */
function setupNavigation() {
  const burger = document.getElementById("mobile-menu-burger");
  const closeBtn = document.getElementById("mobile-menu-close");
  const overlay = document.getElementById("mobile-menu");
  const links = document.querySelectorAll(".mobile-menu-link");

  if (!burger || !overlay) return;

  burger.addEventListener("click", () => {
    overlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent scrolling behind
  });

  const closeMenu = () => {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeMenu);

  links.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Header scroll class toggle
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

/**
 * 5. Editorial Gallery Product Cards (Click-to-Reveal Details)
 */
function setupProductCards() {
  const cards = document.querySelectorAll(".collection-card");

  cards.forEach((card) => {
    card.addEventListener("click", (e) => {
      try {
        // Avoid opening modal if we click direct cart button on card (if any)
        if (e.target.closest(".card-btn-direct")) return;

        const productId = card.getAttribute("data-product-id");
        if (!productId) {
          console.warn("Missing data-product-id on collection card:", card);
          return;
        }
        openProductDetails(productId);
      } catch (error) {
        console.error("Error in collection card click handler:", error);
      }
    });
  });
}

/**
 * 6. Product Detail Modal Drawer
 */
function setupDetailModal() {
  const modal = document.getElementById("detail-modal");
  const closeBtn = document.getElementById("modal-close");
  const backdrop = document.getElementById("modal-backdrop");

  if (!modal) {
    console.warn("Element '#detail-modal' not found in DOM");
    return;
  }

  const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  // Modal Action: Custom Private Inquiry Form Fill
  const inquireBtn = document.getElementById("modal-inquire-direct");
  if (inquireBtn) {
    inquireBtn.addEventListener("click", () => {
      try {
        const productId = inquireBtn.getAttribute("data-product-id");
        if (!productId) {
          console.warn("No data-product-id set on inquire button");
          closeModal();
          return;
        }
        const product = COLLECTION_PRODUCTS[productId];
        closeModal();

        // Auto-focus and prefill appointment form
        const formSection = document.getElementById("atelier-booking");
        const notesField = document.getElementById("notes");
        const selectField = document.getElementById("desired-collection");

        if (selectField && product) {
          if (product.category === "Saree") {
            selectField.value = "Sarees Collection";
          } else if (product.category === "Salwar" || product.category === "Kurthi") {
            selectField.value = "Salwars Collection";
          } else if (product.category === "Dress Material") {
            selectField.value = "Dress Materials Collection";
          } else {
            selectField.value = "General Inquiry";
          }
        }
        if (notesField && product) {
          notesField.value = `I am interested in inquiring about the "${product.title}" (Code: ${product.code}). Please share details about availability and custom ordering.`;
        }

        if (formSection) {
          formSection.scrollIntoView({ behavior: "smooth" });
        }
      } catch (error) {
        console.error("Error in modal inquire button handler:", error);
      }
    });
  }
}

function openProductDetails(productId) {
  try {
    const product = COLLECTION_PRODUCTS[productId];
    if (!product) {
      console.warn("Product data not found for ID:", productId);
      return;
    }

    const modal = document.getElementById("detail-modal");
    if (!modal) {
      console.error("detail-modal element not found");
      return;
    }

    const img = document.getElementById("modal-img");
    const tag = document.getElementById("modal-tag");
    const title = document.getElementById("modal-title");
    const price = document.getElementById("modal-price");
    const desc = document.getElementById("modal-desc");
    const fabricCell = document.getElementById("spec-fabric");
    const craftCell = document.getElementById("spec-craft");
    const dyeCell = document.getElementById("spec-dye");
    const originCell = document.getElementById("spec-origin");
    const inquireBtn = document.getElementById("modal-inquire-direct");

    // Populate Modal Fields safely
    if (img) {
      img.src = product.image;
      img.alt = product.title;
    }
    if (tag) tag.textContent = product.chapter;
    if (title) title.textContent = product.title;
    if (price) price.textContent = product.category; // Show Category instead of Price
    if (desc) desc.textContent = product.description;

    if (fabricCell) fabricCell.textContent = product.specifications.fabric;
    if (craftCell) craftCell.textContent = product.specifications.craft;
    if (dyeCell) dyeCell.textContent = product.specifications.dye;
    if (originCell) originCell.textContent = product.specifications.origin;

    // Set ID for inquire button
    if (inquireBtn) {
      inquireBtn.setAttribute("data-product-id", productId);
    }

    // Show Modal
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scroll
  } catch (error) {
    console.error("Error in openProductDetails:", error);
  }
}

/**
 * 8. Minimalist Success Toast Notifications
 */
function showToast(message) {
  let toast = document.getElementById("success-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "success-toast";
    toast.className = "toast-success";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/**
 * 9. Private Atelier Booking Form
 */
function setupContactForm() {
  const form = document.getElementById("atelier-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    try {
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const phone = document.getElementById("phone").value;
      const collection = document.getElementById("desired-collection").value;
      const date = document.getElementById("preferred-date").value;
      const notes = document.getElementById("notes").value;

      const submitBtn = form.querySelector(".form-submit-btn");
      const originalText = submitBtn ? submitBtn.textContent : "Send Inquiry";

      if (submitBtn) {
        // Luxury transition states
        submitBtn.textContent = "Drafting Email...";
        submitBtn.disabled = true;
        submitBtn.style.opacity = "0.7";
      }

      // Format mail parameters
      const recipient = "contact.eeshaonline@gmail.com";
      const subject = `Inquiry: Eesha Store - ${collection}`;
      const body = `Hello Eesha Team,\n\nI would like to inquire about a product/collection.\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nPreferred Viewing Date: ${date}\nInterest / Collection: ${collection}\n\nMessage / Inquiry Details:\n${notes}\n\nRegards,\n${name}`;

      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setTimeout(() => {
        // Trigger mail client
        window.location.href = mailtoUrl;

        showToast(`Inquiry draft ready! Opening email client...`);
        if (submitBtn) {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.opacity = "";
        }
        form.reset();
      }, 800);
    } catch (error) {
      console.error("Error in contact form submission handler:", error);
    }
  });
}

/**
 * 10. Subtle & Elegant Parallax + Scroll Reveal Animations
 */
function setupScrollAnimations() {
  // A. Parallax Hero Scrolling
  const heroImage = document.querySelector(".hero-bg-image");
  if (heroImage) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      // Soft parallax transform speed
      heroImage.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
    });
  }

  // B. Intersection Observer for elements reveal
  const revealElements = document.querySelectorAll(
    ".reveal-fade-up, .reveal-fade-in",
  );

  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target); // Trigger once
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null, // Viewport
    threshold: 0.1, // Trigger when 10% visible
    rootMargin: "0px 0px -50px 0px", // Slight offset for natural loading
  });

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });

  // C. Parallax overlap story frames
  const frameSmall = document.querySelector(".frame-small");
  if (frameSmall) {
    window.addEventListener("scroll", () => {
      const parent = frameSmall.closest(".story-visuals");
      const parentRect = parent.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Check if story section is in viewport
      if (parentRect.top < windowHeight && parentRect.bottom > 0) {
        const offset = (parentRect.top - windowHeight) * 0.08;
        frameSmall.style.transform = `translateY(${offset}px)`;
      }
    });
  }
}
