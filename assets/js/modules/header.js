// Cabeçalho: fundo ao rolar, seção atual no menu e menu do celular.

const MOBILE_BREAKPOINT = 920;

export function initHeader() {
  const header = document.querySelector("[data-header]");
  if (!header) return;

  const links = [...header.querySelectorAll("[data-nav] a")];
  const indicator = header.querySelector("[data-nav-indicator]");
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let current = null;

  function moveIndicator(link) {
    if (!indicator) return;
    if (!link) {
      indicator.style.opacity = "0";
      return;
    }
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.style.opacity = "1";
  }

  function update() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);

    // A seção atual é a última cujo topo já passou de 40% da tela.
    const line = window.innerHeight * 0.4;
    let active = null;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) active = section;
    }
    // No fim da página, o contato fica ativo mesmo que seja curto.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      active = sections[sections.length - 1] ?? active;
    }

    if (active === current) return;
    current = active;
    const activeLink = active ? links.find((l) => l.hash === `#${active.id}`) : null;
    for (const link of links) {
      if (link === activeLink) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    moveIndicator(activeLink);
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    const activeLink = links.find((l) => l.hasAttribute("aria-current"));
    moveIndicator(activeLink ?? null);
  });
  // As fontes mudam a largura dos links: reposiciona quando carregarem.
  document.fonts?.ready.then(() => moveIndicator(links.find((l) => l.hasAttribute("aria-current")) ?? null));
  update();

  initMobileMenu(header);
}

function initMobileMenu(header) {
  const toggle = header.querySelector("[data-menu-toggle]");
  const menu = header.querySelector("[data-menu]");
  const label = header.querySelector("[data-menu-label]");
  if (!toggle || !menu) return;

  function setOpen(open, { returnFocus = false } = {}) {
    toggle.setAttribute("aria-expanded", String(open));
    if (label) label.textContent = open ? "Fechar menu" : "Abrir menu";
    header.classList.toggle("is-open", open);
    menu.hidden = !open;
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) menu.querySelector("a")?.focus({ preventScroll: true });
    if (!open && returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false, { returnFocus: true });
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > MOBILE_BREAKPOINT && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
    }
  });
}
