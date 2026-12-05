(() => {
  const TARGET_DATE = new Date("2026-12-15T09:00:00");

  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  const statusEl = document.getElementById("cd-status");

  const pad = (value) => String(value).padStart(2, "0");

  function updateCountdown() {
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const now = new Date();
    const diff = TARGET_DATE.getTime() - now.getTime();

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (statusEl) {
        statusEl.textContent = "Tadbir boshlandi!";
      }
      return false;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);

    return true;
  }

  if (updateCountdown()) {
    const timerId = setInterval(() => {
      if (!updateCountdown()) {
        clearInterval(timerId);
      }
    }, 1000);
  }

  // Hero background: 20 small white semi-transparent floating dots
  const particlesContainer = document.getElementById("hero-particles");
  if (particlesContainer) {
    const PARTICLE_COUNT = 20;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const dot = document.createElement("span");
      dot.className = "hero__particle";

      const size = (4 + Math.random() * 6).toFixed(1);
      const left = (4 + Math.random() * 92).toFixed(2);
      const top = (6 + Math.random() * 88).toFixed(2);
      const opacity = (0.35 + Math.random() * 0.45).toFixed(2);
      const dx = `${((Math.random() - 0.5) * 44).toFixed(1)}px`;
      const dy = `${((Math.random() - 0.5) * 44).toFixed(1)}px`;
      const duration = `${(11 + Math.random() * 11).toFixed(1)}s`;
      const delay = `${(-Math.random() * 18).toFixed(1)}s`;

      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${left}%`;
      dot.style.top = `${top}%`;
      dot.style.opacity = opacity;
      dot.style.setProperty("--dx", dx);
      dot.style.setProperty("--dy", dy);
      dot.style.setProperty("--duration", duration);
      dot.style.setProperty("--delay", delay);

      fragment.appendChild(dot);
    }

    particlesContainer.appendChild(fragment);
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Confetti burst after registration form submission
  const CONFETTI_COLORS = [
    "#2563eb",
    "#1d4ed8",
    "#3b82f6",
    "#60a5fa",
    "#0ea5e9",
    "#dbeafe",
    "#0f2557",
  ];

  function launchConfetti(originX, originY) {
    if (prefersReducedMotion) return;

    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");

    const count = 60;
    const fragment = document.createDocumentFragment();
    const startX = typeof originX === "number" ? originX : window.innerWidth / 2;
    const startY = typeof originY === "number" ? originY : window.innerHeight * 0.55;

    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";

      const width = (7 + Math.random() * 6).toFixed(1);
      const height = (10 + Math.random() * 8).toFixed(1);
      const spreadX = (Math.random() - 0.5) * window.innerWidth * 0.85;
      const peakX = startX + spreadX * 0.55;
      const peakY = Math.max(24, startY - (180 + Math.random() * 260));
      const endX = startX + spreadX;
      const endY = Math.min(window.innerHeight + 30, peakY + 260 + Math.random() * 340);
      const rotation = `${((Math.random() - 0.5) * 960).toFixed(0)}deg`;
      const duration = `${(1.35 + Math.random() * 0.6).toFixed(2)}s`;

      piece.style.width = `${width}px`;
      piece.style.height = `${height}px`;
      piece.style.backgroundColor =
        CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.setProperty("--start-x", `${startX.toFixed(1)}px`);
      piece.style.setProperty("--start-y", `${startY.toFixed(1)}px`);
      piece.style.setProperty("--peak-x", `${peakX.toFixed(1)}px`);
      piece.style.setProperty("--peak-y", `${peakY.toFixed(1)}px`);
      piece.style.setProperty("--end-x", `${endX.toFixed(1)}px`);
      piece.style.setProperty("--end-y", `${endY.toFixed(1)}px`);
      piece.style.setProperty("--rot", rotation);
      piece.style.setProperty("--confetti-duration", duration);

      fragment.appendChild(piece);
    }

    layer.appendChild(fragment);
    document.body.appendChild(layer);

    setTimeout(() => {
      layer.remove();
    }, 2000);
  }

  const registerForm = document.querySelector(".register__form");
  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const submitBtn = registerForm.querySelector('button[type="submit"]');
      const rect = submitBtn ? submitBtn.getBoundingClientRect() : null;
      const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const originY = rect ? rect.top + rect.height / 2 : window.innerHeight * 0.6;

      window.location.hash = "royxat-yuborildi";
      registerForm.reset();
      launchConfetti(originX, originY);
    });
  }

  // Scroll-reveal effect for sections and cards
  const revealTargets = document.querySelectorAll(
    ".card, .rules__item, .register__box"
  );

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealTargets.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(index % 3) * 80}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.addEventListener(
            "transitionend",
            () => {
              entry.target.style.transitionDelay = "";
            },
            { once: true }
          );
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealTargets.forEach((el) => observer.observe(el));
})();
