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



  const copyEmail = document.getElementById("copy-email");
  copyEmail?.addEventListener("click", () => {
    navigator.clipboard?.writeText("zidanesolahudin123@gmail.com");
  });

  // Network cards, rendered from data so adding a service is one entry.
  const services = [
    {
      badge: "Japanese SRS",
      host: "nihon.iamdane.me",
      url: "https://nihon.iamdane.me",
      desc: "my own app for learning Japanese. vocab, kanji, grammar and spaced repetition, built for the JLPT grind",
      cta: "Open Nihongo Note",
      img: "./public/nihon.webp",
      alt: "Nihongo Note Dashboard Preview",
      imgHeight: 400,
    },
    {
      badge: "Finance AI",
      host: "rupiahku.iamdane.me",
      url: "https://rupiahku.iamdane.me",
      desc: "AI-powered personal finance for Indonesian students. track the money before it tracks you",
      cta: "Open RupiahKu",
      img: "./public/rupiahku.webp",
      alt: "RupiahKu Dashboard Preview",
      imgHeight: 400,
    },
    {
      badge: "Jellyfin",
      host: "nonton.iamdane.me",
      url: "https://nonton.iamdane.me",
      desc: "self-hosting my own cinematic universe. no subscriptions, just vibes",
      cta: "Launch Stream",
      img: "./public/jellyfin.webp",
      alt: "Jellyfin Preview",
    },
    {
      badge: "AniList",
      host: "anime.iamdane.me",
      url: "https://anime.iamdane.me",
      desc: "just a clean way to check what i'm watching. cleaner than MAL and zero bloat",
      cta: "Browse Anime",
      img: "./public/anime.webp",
      alt: "Anime Preview",
    },
    {
      badge: "Uptime",
      host: "status.iamdane.me",
      url: "https://status.iamdane.me",
      desc: "checking the pulse of the servers. if it's green, we're eating good twin",
      cta: "Check Status",
      img: "./public/status.webp",
      alt: "Status Preview",
    },
    {
      badge: "Dashboard",
      host: "productivity.iamdane.me",
      url: "https://productivity.iamdane.me",
      desc: "touch grass \u2014 personal dashboard for focus and productivity tools.",
      cta: "Go Productive",
      img: "./public/productivity.webp",
      alt: "Productivity Preview",
      imgHeight: 365,
    },
    {
      badge: "Music",
      host: "music.iamdane.me",
      url: "https://music.iamdane.me",
      desc: "feeling sad? or happy? just listen to the music lol \u2014 personal audio stream.",
      cta: "Listen Now",
      img: "./public/music.webp",
      alt: "Music Preview",
    },
  ];

  const grid = document.getElementById("network-grid");
  if (grid) {
    grid.innerHTML = services
      .map((service) => {
        const preview = service.img
          ? `<img src="${service.img}" width="800" height="${service.imgHeight || 450}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="${service.alt}" />`
          : `<div class="w-full h-full bg-[#0a0a0a] p-4 font-mono text-sm text-emerald-400 flex flex-col justify-center space-y-2">${service.panel
              .map((line) => `<p>&gt; ${line}</p>`)
              .join("")}</div>`;
        return `
            <a data-reveal href="${service.url}" target="_blank" rel="noopener noreferrer" class="group bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-gray-300 flex flex-col h-full">
              <div class="p-5 pb-2">
                <div class="flex items-center justify-between mb-3">
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">${service.badge}</span>
                </div>
                <h3 class="text-lg font-semibold mb-1 group-hover:text-emerald-700 transition-colors">${service.host}</h3>
                <p class="text-gray-500 text-sm leading-relaxed">${service.desc}</p>
              </div>
              <div class="px-5 pb-4 mt-auto">
                <div class="h-36 w-full rounded-lg overflow-hidden bg-gray-100 border border-gray-200">${preview}</div>
              </div>
              <div class="px-5 py-3 border-t border-gray-100 bg-gray-50/40">
                <span class="inline-flex items-center text-sm font-medium text-gray-700 group-hover:text-black transition-colors">
                  ${service.cta}
                  <svg class="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </a>`;
      })
      .join("");
  }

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
