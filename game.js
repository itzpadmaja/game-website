const storeSections = document.querySelectorAll(".store-section");

storeSections.forEach(section => {
  const carouselWrapper = section.querySelector(".game-carousel-wrapper");
  const carousel = section.querySelector(".game-carousel");
  const leftBtn = section.querySelector(".scroll-btn.left");
  const rightBtn = section.querySelector(".scroll-btn.right");

  const card = section.querySelector(".game-card");
  const gap = 20; // Gap must match CSS
  const cardWidth = card.offsetWidth;
  const cardScrollAmount = cardWidth + gap;

  rightBtn.addEventListener("click", () => {
    const maxScroll = carousel.scrollWidth - carouselWrapper.clientWidth;
    const remainingScroll = maxScroll - carouselWrapper.scrollLeft;

    if (remainingScroll <= 5) {
      // Already at or near end, loop to start
      carouselWrapper.scrollTo({ left: 0, behavior: "smooth" });
    } else if (remainingScroll < cardScrollAmount) {
      // Only scroll remaining visible space
      carouselWrapper.scrollBy({ left: remainingScroll, behavior: "smooth" });
    } else {
      carouselWrapper.scrollBy({ left: cardScrollAmount, behavior: "smooth" });
    }
  });

  leftBtn.addEventListener("click", () => {
    if (carouselWrapper.scrollLeft <= 5) {
      const maxScroll = carousel.scrollWidth - carouselWrapper.clientWidth;
      carouselWrapper.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else if (carouselWrapper.scrollLeft < cardScrollAmount) {
      // Scroll only back to start
      carouselWrapper.scrollBy({ left: -carouselWrapper.scrollLeft, behavior: "smooth" });
    } else {
      carouselWrapper.scrollBy({ left: -cardScrollAmount, behavior: "smooth" });
    }
  });
});
