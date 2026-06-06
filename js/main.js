document.addEventListener('DOMContentLoaded', () => {
  // Initialize loader (waits for window.load internally)
  const loaderTimeline = initLoader();

  // Initialize navigation
  initNav();

  // Initialize GSAP animations
  initAnimations();
});
