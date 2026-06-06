function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  gsap.registerPlugin(ScrollTrigger);

  // ========================
  // HERO PARALLAX
  // ========================
  const heroBg = document.getElementById('hero-bg');
  const heroGrain = document.getElementById('hero-grain');

  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  if (heroGrain) {
    gsap.to(heroGrain, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // ========================
  // HERO CONTENT ENTRANCE
  // ========================
  function animateHeroContent() {
    const tl = gsap.timeline({ delay: 1.6 });

    tl.from('#hero-tagline', {
      y: -30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    })
    .from('#hero-line1', {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.4')
    .from('#hero-line2', {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.7')
    .from('#hero-subtitle', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.5')
    .from('#hero-cta', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)'
    }, '-=0.3')
    .from('.hero__scroll', {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.2');
  }

  animateHeroContent();

  // ========================
  // SECTION HEADERS
  // ========================
  document.querySelectorAll('.section__header').forEach(header => {
    const number = header.querySelector('.gsap-reveal-left');
    const title = header.querySelector('.section__title');
    const desc = header.querySelector('.section__description');
    const divider = header.querySelector('.gsap-scale');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: header,
        start: 'top 80%',
        once: true
      }
    });

    if (number) {
      tl.fromTo(number,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
    }

    if (title) {
      tl.fromTo(title,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.3'
      );
    }

    if (desc) {
      tl.fromTo(desc,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      );
    }

    if (divider) {
      tl.fromTo(divider,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.3'
      );
    }
  });

  // ========================
  // MENU CARDS — BATCH REVEAL
  // ========================
  ScrollTrigger.batch('.menu-card.gsap-reveal', {
    onEnter: (batch) => {
      gsap.fromTo(batch,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out'
        }
      );
    },
    start: 'top 85%',
    once: true
  });

  // ========================
  // LIST ITEMS & CONTACT BLOCKS
  // ========================
  ScrollTrigger.batch('.list-grid .gsap-reveal, .contact-block.gsap-reveal', {
    onEnter: (batch) => {
      gsap.fromTo(batch,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out'
        }
      );
    },
    start: 'top 85%',
    once: true
  });

  // ========================
  // FOOTER FADE IN
  // ========================
  gsap.from('.site-footer', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.site-footer',
      start: 'top 90%',
      once: true
    }
  });
}
