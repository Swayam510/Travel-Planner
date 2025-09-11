const scrollRevealOption = {
  origin: "bottom",
  distance: "50px",
  duration: 1000,
};

ScrollReveal().reveal(".header-image img", {
  ...scrollRevealOption,
  origin: "right",
});

ScrollReveal().reveal(".header-content h1", {
  ...scrollRevealOption,
  delay: 1000,
});

ScrollReveal().reveal(".destination-card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".about__content .about__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".about__content .about__description", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".tour__card", {
  ...scrollRevealOption,
  interval: 500,
});

const banner = document.querySelector(".banner__wrapper");
const bannerImages = Array.from(banner.children);

bannerImages.forEach((item) => {
  const duplicateNode = item.cloneNode(true);
  duplicateNode.setAttribute("aria-hidden", true);
  banner.appendChild(duplicateNode);
});

document.querySelectorAll('.destination-card').forEach(card => {
    card.addEventListener('click', () => {
        const destination = card.getAttribute('data-destination');
        const destinationPageUrl = `./trip-page/${destination}/travel-app-trippage${destination}.html`;
        window.location.href = destinationPageUrl;
    });
});


