function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    loader.style.display = 'none';
    document.body.style.overflow = '';
    return;
  }

  // Prevent scroll while loading
  document.body.style.overflow = 'hidden';

  const tl = gsap.timeline({
    onComplete: () => {
      loader.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  tl.to('.loader__text', {
    opacity: 0,
    y: -20,
    duration: 0.4,
    delay: 0.8,
    ease: 'power2.in'
  })
  .to('.loader__half--top', {
    yPercent: -100,
    duration: 0.8,
    ease: 'power3.inOut'
  }, '-=0.1')
  .to('.loader__half--bottom', {
    yPercent: 100,
    duration: 0.8,
    ease: 'power3.inOut'
  }, '<');

  return tl;
}
