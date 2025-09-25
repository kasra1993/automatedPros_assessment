
gsap.registerPlugin(ScrollTrigger);


/* Reveal animations */
document.querySelectorAll('[data-animate]').forEach((el, i) => {
  const y = el.dataset.y || 24;
  const d = parseFloat(el.dataset.delay || (i * 0.06));
  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    opacity: 1,
    y: 0,
    duration: 0.7,
    delay: d,
    ease: 'power2.out'
  });
});

/* Stagger in each section */
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".section-metrics");
  if (!section) return;

  section.querySelectorAll(".fw-bold").forEach(el => {
    el.innerHTML = el.innerHTML
      .replace(/\+/g, '<span class="metric-symbol">+</span>')
      .replace(/%/g, '<span class="metric-symbol">%</span>');
  });

  const items = section.querySelectorAll("[data-stagger]");
  let revealed = false;
  let ticking = false;

  const checkReveal = () => {
    if (revealed) return;

    const rect = section.getBoundingClientRect();
    const viewportMiddle = window.innerHeight / 2;
    const shouldReveal = viewportMiddle >= (rect.top + 70) && rect.bottom > 0;

    if (shouldReveal) {
      revealed = true;
      items.forEach((el, i) => {
        setTimeout(() => el.classList.add("visible"), i * 100); 
      });
      window.removeEventListener("scroll", onScroll, { passive: true });
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        checkReveal();
        ticking = false;
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
});

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        checkReveal();
        ticking = false;
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });

window.addEventListener('load', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const nav = document.getElementById('siteNav');
  if (!nav) return;

  const inner = [
    nav.querySelector('.logo-wrap'),
    ...nav.querySelectorAll('.nav-link'),
    ...nav.querySelectorAll('.btn')
  ].filter(Boolean);

const navIntroTL = gsap.timeline({ defaults: { ease: 'power2.out' } });
window.navIntroTL = navIntroTL; 
  navIntroTL.to(nav, {
    y: 0,
    duration: 0.6,
   
    onComplete: () => gsap.set(nav, { clearProps: 'transform' })
  });

  if (inner.length) {
    navIntroTL.from(inner, {
      y: -50,
      opacity: 0,
      duration: 0.6,
      stagger: 0 
    }, '-=0.25');
    navIntroTL.add(() => startHero(opacity=0), "+=0.5");
  }
});

//navbar
(() => {
            const nav = document.getElementById('siteNav') || document.querySelector('.navbar-custom');
            if (!nav) return;
            
            
            const TOP_SHOW_THRESHOLD = 12;       
            const SCROLL_DELTA = 8;               
            const HIDE_DELAY_MS = 120;           
            const SHOW_DELAY_MS = 160;            
            const RESISTANCE_PX = Math.max(60, nav.offsetHeight * 2.5); 
            
            let lastY = window.pageYOffset || document.documentElement.scrollTop;
            let lastDir = 0;                      
            let downAccum = 0;                    
            let hideTimer = null, showTimer = null, isHidden = false, ticking = false;
            
            const setHidden = (hidden) => {
                if (hidden === isHidden) return;
                isHidden = hidden;
                nav.classList.toggle('nav--hidden', hidden);
            };
            
            const clearTimers = () => {
                if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
                if (showTimer) { clearTimeout(showTimer); showTimer = null; }
            };
            
            const onScroll = () => {
                if (ticking) return;
                ticking = true;
                
                requestAnimationFrame(() => {
                    const y = window.pageYOffset || document.documentElement.scrollTop;
                    const dy = y - lastY;
                    
                    if (y <= TOP_SHOW_THRESHOLD) {
                        clearTimers();
                        setHidden(false);
                        downAccum = 0;
                        lastY = y;
                        lastDir = 0;
                        ticking = false;
                        return;
                    }
                    
                    const dir = dy > SCROLL_DELTA ? 1 : (dy < -SCROLL_DELTA ? -1 : 0);
                    
                    if (dir !== 0 && dir !== lastDir) {
                        downAccum = 0;
                        lastDir = dir;
                    }
                    
                    if (dir === 1) {
                        downAccum += dy;
                        if (downAccum >= RESISTANCE_PX && !isHidden && !hideTimer) {
                            clearTimers();
                            hideTimer = setTimeout(() => setHidden(true), HIDE_DELAY_MS);
                        }
                    } else if (dir === -1) {
                        downAccum = 0;
                        if (isHidden && !showTimer) {
                            clearTimers();
                            showTimer = setTimeout(() => setHidden(false), SHOW_DELAY_MS);
                        }
                    }
                    
                    lastY = y;
                    ticking = false;
                });
            };
            
            window.addEventListener('scroll', onScroll, { passive: true });
        })();


//for hero images
function buildViscousSteppedParallax(img, opts) {
  const { distance, steps, end, direction } = opts; 
  const targetY = direction * distance;

  return gsap.to(img, {
    y: targetY,
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: `+=${end}`,   
      scrub: 6,        
      invalidateOnRefresh: true
    },
    modifiers: {
      y: (val) => {
        const v = parseFloat(val);
        const step = distance / steps;
        const snapped = Math.round((direction * v) / step) * step * direction;
        return snapped + "px";
      }
    }
  });
}

function startHero() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const hero  = document.querySelector('.hero');
  if (!hero) return;

  const eyebrow = hero.querySelector('.hero-eyebrow');
  const title   = hero.querySelector('.hero-title');
  const lead    = hero.querySelector('.hero-lead');
  const heroBg  = hero.querySelector('.hero-bg');

  const wrapL   = hero.querySelector('.hero-img-wrap-left');
  const wrapR   = hero.querySelector('.hero-img-wrap-right');

  const imgL    = hero.querySelector('.hero-img-left');
  const imgR    = hero.querySelector('.hero-img-right');

  const distance = 80;  
  const steps    = 94;  
  const endRange = 1200;

  buildViscousSteppedParallax(imgL, { distance, steps, end: endRange, direction: +1 }); // down on scroll
  buildViscousSteppedParallax(imgR, { distance, steps, end: endRange, direction: -1 }); // up on scroll

  ScrollTrigger.refresh();


  gsap.set([eyebrow, title, lead], { y: 24, opacity: 0 });
  gsap.set(heroBg, { opacity: 0, scale: 0.9, transformOrigin: "50% 50%" });
  gsap.set(imgL, { opacity: 0, scale: 0.9, transformOrigin: "50% 50%", scrub: 8, y: -6 });
  gsap.set(imgR, { opacity: 0, scale: 0.9, transformOrigin: "50% 50%", scrub: 8, y:  6 });


  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });


  tl.to(eyebrow, { y: 0, opacity: 1, duration: 0.2 })
    .to(title,   { y: 0, opacity: 1, duration: 0.2 }, "-=0.01")
    .to(lead,    { y: 0, opacity: 1, duration: 0.2 }, "-=0.01");

 
  tl.to(heroBg, { opacity: 1, scale: 1, duration: 0.2 }, "-=0.05");


  tl.to([imgL, imgR], { opacity: 1, scale: 1, duration: 0.2 }, "-=0.05")

    .fromTo(wrapL, { y: -6 }, { y: 0, duration: 4, delay: .3, scrub: 4.5 ,ease: "steps(8)" }, "<")

    .fromTo(wrapR, { y: 6 }, { y: 0, duration: 4, delay: .3, scrub: 4.5 , ease: "steps(8)" }, "<");
}

//story
function revealImageText(sectionSelector) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const section = document.querySelector(sectionSelector);
  if (!section) return;

  const img = section.querySelector('.story-image-container img');
  const textBits = section.querySelectorAll('.story-text-container > *');

  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
    scrollTrigger: {
      trigger: section,
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  });

  tl.to(img, { scale: 1, opacity: 1, duration: 0.9 })
    .from(textBits, { y: 24, opacity: 0, duration: 0.5, stagger: 0.06 }, '-=0.2');
}


revealImageText('.story-image-text-section'); 
revealImageText('.story-image-text-section--image-right');  


(() => {
  const section = document.querySelector('.journey-box-text-section');
  if (!section) return;


  gsap.to(section.querySelectorAll('.journey-box'), {
    scale: 1,
    opacity: 1,
    duration: 0.7,
    ease: 'power2.out',
    stagger: 0.08,
    scrollTrigger: {
      trigger: section,
      start: 'top 75%',
      once: true
    }
  });

 
  const textCol  = section.querySelector('.journey-text-container');
  const boxesCol = section.querySelector('.journey-boxes');
  if (!textCol) return;

  
  const getTopOffset = () => {
    if (boxesCol) {
      const cs = getComputedStyle(boxesCol);
      const v = parseFloat(cs.top); 
      if (Number.isFinite(v)) return v;
    }
    return 96;
  };


  const remPx = () =>
    parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

  const computePinDistance = () => {
    const cs = getComputedStyle(section);
    const pt = parseFloat(cs.paddingTop)    || 0;
    const pb = parseFloat(cs.paddingBottom) || 0;

    const contentHeight = section.scrollHeight - pt - pb;   
    const textTop  = textCol.offsetTop - pt;
    const textH    = textCol.offsetHeight;

    const stopPadding = 12 * remPx();  
    const distance = contentHeight - (textTop + textH) - stopPadding;

    return Math.max(1, distance); 
  };


  ScrollTrigger.getAll().forEach(st => {
    if (st.pin === textCol) st.kill();
  });

  ScrollTrigger.create({
    trigger: section,
    start: () => `top+=${getTopOffset()} top`,     
    end: ()   => `+=${computePinDistance()}`,      
    pin: textCol,
    pinSpacing: true,                            
    anticipatePin: 1,
    invalidateOnRefresh: true,
  
  });


  window.addEventListener('load', () => ScrollTrigger.refresh());
})();


// Footer intro 
document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const footer = document.querySelector('.site-footer') || document.querySelector('.footer-custom');
  if (!footer) return;

  
  const inner = [
    
    footer.querySelector('.footer-logo'),           
    footer.querySelector('.footer-brand .footer-logo'),
    
    ...footer.querySelectorAll('.footer-text'),
    ...footer.querySelectorAll('.footer-right .btn, .footer-right .btn-footer')
  ].filter(Boolean);

  if (!inner.length) return;

  gsap.from(inner, {
    y: -50,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0, 
    scrollTrigger: {
      trigger: footer,
      start: 'top 85%',
      toggleActions: 'play none none reverse', 
      once: false
    }
  });
});

//for partner images
document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  gsap.registerPlugin(ScrollTrigger);

  const images = gsap.utils.toArray('.partner-image');
  if (!images.length) return;

  gsap.from(images, {
    x: -60,              
    opacity: 0,          
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.3,       
    scrollTrigger: {
      trigger: '.partner-column',   
      start: 'top 80%',
      toggleActions: 'play none none reverse', 
      once: true             
    }
  });
});
