(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) Revela elementos quando entram na tela
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  // 2) Barra de progresso (trilha de patinhas) + parallax + trilho da galeria, tudo ligado ao scroll
  const bar = document.getElementById("progress-bar");
  const heroPhoto = document.querySelector("[data-parallax]");
  const gallery = document.getElementById("galeria");
  const track = document.getElementById("track");

  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

    if (!reduce && heroPhoto && y < window.innerHeight * 1.2) {
      const speed = parseFloat(heroPhoto.dataset.parallax || "0.1");
      heroPhoto.style.transform = `translate3d(0, ${y * speed * -1}px, 0) rotate(${Math.min(y / 900, 1) * -2}deg)`;
    }

    if (!reduce && gallery && track) {
      const rect = gallery.getBoundingClientRect();
      const total = gallery.offsetHeight - window.innerHeight;
      const p = Math.min(Math.max(-rect.top / total, 0), 1);
      const travel = track.scrollWidth - window.innerWidth + 80;
      track.style.transform = `translate3d(${-p * Math.max(travel, 0)}px, 0, 0)`;
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", onScroll);
  onScroll();
})();
