/* Álvaro Pires — Portfólio
   JavaScript sem dependências. Cada bloco é independente: se um elemento
   não existir na página, o bloco correspondente simplesmente não roda. */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canObserve = "IntersectionObserver" in window;

  /* ---------- Cabeçalho: fundo ao rolar ---------- */
  const header = $(".site-header");
  const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Menu mobile ---------- */
  const toggle = $("#menuToggle");
  const menu = $("#menu");

  const setMenu = (open) => {
    if (!toggle || !header) return;
    toggle.setAttribute("aria-expanded", String(open));
    header.classList.toggle("is-open", open);
  };

  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));

  menu?.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header?.classList.contains("is-open")) {
      setMenu(false);
      toggle?.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (header?.classList.contains("is-open") && !header.contains(event.target)) setMenu(false);
  });

  window.matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });

  /* ---------- Link ativo conforme a seção visível ---------- */
  const navLinks = $$(".menu-links a");
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (canObserve && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach((section) => sectionObserver.observe(section));

    // No topo da página nenhum link fica ativo.
    const hero = $("#inicio");
    if (hero) {
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) navLinks.forEach((link) => link.removeAttribute("aria-current"));
      }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
    }
  }

  /* ---------- Revelação discreta ao rolar ---------- */
  const revealTargets = $$("[data-reveal], .chart");
  if (canObserve && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Terminal do hero: linhas entram em sequência ---------- */
  const terminal = $(".terminal");
  if (terminal) {
    $$(".t-line", terminal).forEach((line, index) => {
      line.style.transitionDelay = `${120 + index * 90}ms`;
    });
    requestAnimationFrame(() => requestAnimationFrame(() => terminal.classList.add("is-ready")));
  }

  /* ---------- Galeria do ExplAIner ---------- */
  const gallery = $("[data-gallery]");
  if (gallery) {
    const image = $("#galleryImage", gallery);
    const caption = $("#galleryCaption", gallery);
    const thumbs = $$(".thumb", gallery);

    const show = (thumb) => {
      if (thumb.classList.contains("is-active")) return;
      thumbs.forEach((t) => {
        const active = t === thumb;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });

      const apply = () => {
        image.src = thumb.dataset.src;
        image.width = Number(thumb.dataset.w);
        image.height = Number(thumb.dataset.h);
        image.alt = thumb.dataset.alt;
        caption.textContent = thumb.dataset.caption;
        image.classList.remove("is-swapping");
      };

      if (reducedMotion) return apply();
      image.classList.add("is-swapping");
      window.setTimeout(apply, 180);
    };

    thumbs.forEach((thumb) => thumb.addEventListener("click", () => show(thumb)));
  }

  /* ---------- Copiar e-mail ---------- */
  const copyButton = $("#copyEmail");
  const copyStatus = $("#copyStatus");
  if (copyButton) {
    const label = $(".copy-label", copyButton);
    let resetTimer;

    const fallbackCopy = (text) => {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      return ok;
    };

    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email;
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        } else {
          copied = fallbackCopy(email);
        }
      } catch {
        copied = fallbackCopy(email);
      }

      if (!copied) return;
      copyButton.classList.add("is-copied");
      if (label) label.textContent = "Copiado";
      if (copyStatus) copyStatus.textContent = "E-mail copiado para a área de transferência.";
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyButton.classList.remove("is-copied");
        if (label) label.textContent = "Copiar";
        if (copyStatus) copyStatus.textContent = "";
      }, 2200);
    });
  }

  /* ---------- Ano no rodapé ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
