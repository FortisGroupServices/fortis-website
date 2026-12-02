lucide.createIcons();

gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {

  const fadeUpElements = document.querySelectorAll(".gsap-fade-up");
  fadeUpElements.forEach((el) => {
    gsap.fromTo(el,
      { y: 40, opacity: 0, autoAlpha: 0 },
      {
        y: 0,
        opacity: 1,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  const fadeLeftElements = document.querySelectorAll(".gsap-fade-left");
  fadeLeftElements.forEach((el) => {
    gsap.fromTo(el,
      { x: 40, opacity: 0, autoAlpha: 0 },
      {
        x: 0,
        opacity: 1,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  const fadeRightElements = document.querySelectorAll(".gsap-fade-right");
  fadeRightElements.forEach((el) => {
    gsap.fromTo(el,
      { x: -40, opacity: 0, autoAlpha: 0 },
      {
        x: 0,
        opacity: 1,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  const counters = document.querySelectorAll(".counter");
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute("data-target"), 10);

    ScrollTrigger.create({
      trigger: counter,
      start: "top 90%",
      once: true,
      onEnter: () => {
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.innerText = Math.ceil(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.innerText = target;
          }
        };
        updateCounter();
      }
    });
  });

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const nav = document.getElementById("navbar");

  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      nav.classList.add("shadow-sm");
    } else {
      nav.classList.remove("shadow-sm");
    }
  });
});
