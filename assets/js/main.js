const WHATSAPP_URL = "https://wa.me/51915252449?text=Hola%20Curvatex%2C%20quiero%20informacion%20sobre%20sus%20fajas.";
const WHATSAPP_PHONE = "51915252449";

const whatsappLink = (message) => {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
};

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = WHATSAPP_URL;
});

document.querySelectorAll("[data-catalog-wa]").forEach((link) => {
  const product = link.dataset.product || "un producto Curvatex";
  const size = link.dataset.size;
  const message = size
    ? `Busco ${product} talla ${size}.`
    : `Me interesa ${product}, me falta consultar talla.`;

  link.href = whatsappLink(message);
});

const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-carousel-track]");
  const previous = document.querySelector("[data-carousel-prev]");
  const next = document.querySelector("[data-carousel-next]");

  if (!track || !previous || !next) return;

  const visibleCards = () => {
    if (window.innerWidth >= 1024) return 4;
    if (window.innerWidth >= 700) return 2;
    return 1;
  };

  const scrollStep = () => {
    const card = track.querySelector(".product-card");
    const gap = parseFloat(getComputedStyle(track).gap) || 16;
    return card ? (card.offsetWidth + gap) * visibleCards() : track.clientWidth;
  };

  const updateButtons = () => {
    previous.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };

  previous.addEventListener("click", () => {
    track.scrollBy({ left: -scrollStep(), behavior: "smooth" });
  });

  next.addEventListener("click", () => {
    track.scrollBy({ left: scrollStep(), behavior: "smooth" });
  });

  track.addEventListener("scroll", updateButtons);
  window.addEventListener("resize", updateButtons);
  updateButtons();
});
