/**
 * Experiment 3: Plain JavaScript DOM manipulation lab.
 * Selects elements strictly via data-* attributes and cleans up every listener,
 * interval, animation frame, and observer on unmount.
 */
export function mountDomLab(root: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];

  const listen = (
    target: EventTarget | null,
    event: string,
    handler: EventListenerOrEventListenerObject
  ) => {
    if (!target) return;
    target.addEventListener(event, handler);
    cleanups.push(() => target.removeEventListener(event, handler));
  };

  /* 1. Live clock + time-based greeting (DOM APIs: setInterval, textContent) */
  const clockEl = root.querySelector<HTMLElement>("[data-clock]");
  const greetingEl = root.querySelector<HTMLElement>("[data-greeting]");
  const updateClock = () => {
    const now = new Date();
    const hour = now.getHours();
    const greeting =
      hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    if (greetingEl) greetingEl.textContent = greeting;
    if (clockEl) clockEl.textContent = now.toLocaleTimeString();
  };
  updateClock();
  const clockTimer = window.setInterval(updateClock, 1000);
  cleanups.push(() => window.clearInterval(clockTimer));

  /* 2. Light/dark theme toggle (DOM APIs: setAttribute, getAttribute, CSS custom properties) */
  const themeBtn = root.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  listen(themeBtn, "click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    if (themeBtn) {
      themeBtn.textContent = next === "dark" ? "Switch to light" : "Switch to dark";
    }
  });

  /* 3 & 4. Project filter (event delegation) + Live search (DOM APIs: closest, dataset, classList) */
  const filterGroup = root.querySelector<HTMLElement>("[data-filter-group]");
  const searchInput = root.querySelector<HTMLInputElement>("[data-search-input]");
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-project-card]"));
  const emptyNotice = root.querySelector<HTMLElement>("[data-empty-projects]");
  let activeCategory = "all";

  const applyProjectFilters = () => {
    const query = (searchInput?.value ?? "").trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const cat = card.dataset.category ?? "";
      const text = (card.dataset.title ?? "").toLowerCase();
      const matchesCat = activeCategory === "all" || cat === activeCategory;
      const matchesQuery = !query || text.includes(query);
      const show = matchesCat && matchesQuery;
      card.classList.toggle("is-hidden", !show);
      if (show) visibleCount += 1;
    });

    if (emptyNotice) emptyNotice.hidden = visibleCount > 0;
  };

  listen(filterGroup, "click", (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-filter-btn]");
    if (!btn) return;
    activeCategory = btn.dataset.filterBtn ?? "all";
    filterGroup?.querySelectorAll<HTMLButtonElement>("[data-filter-btn]").forEach((el) => {
      el.classList.toggle("is-active", el === btn);
    });
    applyProjectFilters();
  });

  listen(searchInput, "input", applyProjectFilters);

  /* 5. Click counter (DOM APIs: addEventListener, textContent) */
  let clicks = 0;
  const counterValue = root.querySelector<HTMLElement>("[data-counter-value]");
  const counterInc = root.querySelector<HTMLButtonElement>("[data-counter-inc]");
  const counterReset = root.querySelector<HTMLButtonElement>("[data-counter-reset]");

  listen(counterInc, "click", () => {
    clicks += 1;
    if (counterValue) counterValue.textContent = String(clicks);
  });
  listen(counterReset, "click", () => {
    clicks = 0;
    if (counterValue) counterValue.textContent = "0";
  });

  /* 6. Progress bar animated with requestAnimationFrame (DOM APIs: requestAnimationFrame, style.width) */
  const progressBar = root.querySelector<HTMLElement>("[data-progress-bar]");
  const progressLabel = root.querySelector<HTMLElement>("[data-progress-label]");
  const progressStart = root.querySelector<HTMLButtonElement>("[data-progress-start]");
  let rafId: number | null = null;

  listen(progressStart, "click", () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    const startTime = performance.now();
    const duration = 1200;

    const step = (now: number) => {
      const pct = Math.min(100, Math.round(((now - startTime) / duration) * 100));
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (progressLabel) progressLabel.textContent = `${pct}%`;
      if (pct < 100) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    };
    rafId = window.requestAnimationFrame(step);
  });
  cleanups.push(() => {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
  });

  /* 7. Accessible modal (DOM APIs: hidden, focus(), keydown Escape, focus return) */
  const modalBackdrop = root.querySelector<HTMLElement>("[data-modal]");
  const modalTitle = root.querySelector<HTMLElement>("[data-modal-title]");
  const modalBody = root.querySelector<HTMLElement>("[data-modal-body]");
  const modalCloseBtn = root.querySelector<HTMLButtonElement>("[data-modal-close]");
  const modalTriggers = root.querySelector<HTMLElement>("[data-modal-triggers]");
  let lastTrigger: HTMLElement | null = null;

  const closeModal = () => {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    lastTrigger?.focus();
    lastTrigger = null;
  };

  listen(modalTriggers, "click", (ev) => {
    const trigger = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-open-modal]");
    if (!trigger || !modalBackdrop) return;
    lastTrigger = trigger;
    if (modalTitle) modalTitle.textContent = trigger.dataset.openModal ?? "Details";
    if (modalBody) {
      modalBody.textContent = trigger.dataset.modalDesc ?? "Opened via plain DOM event delegation.";
    }
    modalBackdrop.hidden = false;
    modalCloseBtn?.focus();
  });

  listen(modalCloseBtn, "click", closeModal);
  listen(modalBackdrop, "click", (ev) => {
    if (ev.target === modalBackdrop) closeModal();
  });
  listen(document, "keydown", (ev) => {
    if ((ev as KeyboardEvent).key === "Escape") closeModal();
  });

  /* 8. Accordion with aria-expanded (DOM APIs: event delegation, getAttribute, setAttribute) */
  const accordion = root.querySelector<HTMLElement>("[data-accordion]");
  listen(accordion, "click", (ev) => {
    const trigger = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-acc-trigger]");
    if (!trigger) return;
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const panel = trigger.parentElement?.querySelector<HTMLElement>("[data-acc-panel]");
    trigger.setAttribute("aria-expanded", String(!expanded));
    if (panel) panel.hidden = expanded;
  });

  /* 9. Newsletter form with inline validation (DOM APIs: submit event, preventDefault, textContent) */
  const newsForm = root.querySelector<HTMLFormElement>("[data-newsletter-form]");
  const newsInput = root.querySelector<HTMLInputElement>("[data-newsletter-input]");
  const newsMsg = root.querySelector<HTMLElement>("[data-newsletter-msg]");

  listen(newsForm, "submit", (ev) => {
    ev.preventDefault();
    const val = (newsInput?.value ?? "").trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    if (!newsMsg) return;
    if (!valid) {
      newsMsg.textContent = "Please enter a valid email address (e.g. name@domain.com).";
      newsMsg.style.color = "var(--accent)";
      newsInput?.focus();
    } else {
      newsMsg.textContent = `Subscribed ${val} using vanilla DOM validation.`;
      newsMsg.style.color = "var(--sage)";
      if (newsInput) newsInput.value = "";
    }
  });

  /* 10. Scroll-reveal using IntersectionObserver (DOM API: IntersectionObserver) */
  const revealNodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealNodes.forEach((el) => observer.observe(el));
    cleanups.push(() => observer.disconnect());
  } else {
    revealNodes.forEach((el) => el.classList.add("is-visible"));
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
