document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const scrollBehavior = reduceMotion ? "auto" : "smooth";

  const navbar = document.getElementById("navbar");
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("mobile-overlay");
  const closeBtn = document.getElementById("mobile-menu-close");

  // Header shadow on scroll
  const handleScroll = () => {
    if (navbar) navbar.classList.toggle("shadow-sm", window.scrollY > 10);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  const scrollToTarget = (targetId) => {
    const target = document.querySelector(targetId);
    if (!target) return false;
    const headerOffset = 70;
    const top =
      target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top, behavior: scrollBehavior });
    return true;
  };

  // Mobile menu
  let isMenuOpen = false;

  const openMenu = () => {
    isMenuOpen = true;
    btn.setAttribute("aria-expanded", "true");
    menu.classList.remove("translate-x-full");
    menu.classList.add("translate-x-0");
    overlay.classList.remove("hidden");
    void overlay.offsetWidth;
    overlay.classList.remove("opacity-0");
    overlay.classList.add("opacity-100");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeMenu = ({ returnFocus = true } = {}) => {
    isMenuOpen = false;
    btn.setAttribute("aria-expanded", "false");
    menu.classList.add("translate-x-full");
    menu.classList.remove("translate-x-0");
    overlay.classList.add("opacity-0");
    overlay.classList.remove("opacity-100");
    setTimeout(() => overlay.classList.add("hidden"), 300);
    document.body.style.overflow = "";
    if (returnFocus) btn.focus();
  };

  if (btn && menu && overlay) {
    btn.addEventListener("click", () => {
      if (isMenuOpen) closeMenu();
      else openMenu();
    });
    closeBtn?.addEventListener("click", () => closeMenu());
    overlay.addEventListener("click", () => closeMenu());

    // One delegated listener for all mobile links, no node cloning.
    menu.addEventListener("click", (e) => {
      const link = e.target.closest(".mobile-link");
      if (!link) return;
      const targetId = link.getAttribute("href");
      e.preventDefault();
      closeMenu({ returnFocus: false });
      if (targetId && targetId !== "#") {
        setTimeout(() => scrollToTarget(targetId), 320);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!isMenuOpen) return;
      if (e.key === "Escape") {
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      // Keep focus inside the open menu.
      const focusables = menu.querySelectorAll("a[href], button");
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("popstate", () => {
      if (isMenuOpen) closeMenu({ returnFocus: false });
    });
  }

  // Smooth scroll for in-page anchors, logo included.
  document
    .querySelectorAll('a[href^="#"]:not(.mobile-link)')
    .forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;
        if (scrollToTarget(targetId)) e.preventDefault();
      });
    });

  // Reveal on scroll, skipped entirely for reduced motion.
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("opacity-0", "translate-y-12");
          entry.target.classList.add("opacity-100", "translate-y-0");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px", threshold: 0.12 },
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      el.classList.add(
        "transition-all",
        "duration-700",
        "ease-out",
        "opacity-0",
        "translate-y-12",
      );
      observer.observe(el);
    });
  }
});
