// Galeria do ExplAIner: abas que trocam a captura de tela mostrada.

const BASE = "assets/images/projetos/explainer-";

export function initGallery() {
  const root = document.querySelector("[data-gallery]");
  if (!root) return;

  const img = root.querySelector("[data-gallery-img]");
  const url = root.querySelector("[data-gallery-url]");
  const tabs = [...root.querySelectorAll("[role='tab']")];
  const tablist = root.querySelector("[data-gallery-tabs]");

  // Pré-carrega as outras telas quando a galeria se aproxima da tela.
  let preloaded = false;
  function preload() {
    if (preloaded) return;
    preloaded = true;
    for (const tab of tabs) {
      const pre = new Image();
      pre.src = `${BASE}${tab.dataset.shot}-sm.webp`;
    }
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        preload();
        io.disconnect();
      }
    }, { rootMargin: "400px" });
    io.observe(root);
  }

  function select(tab, { focus = false } = {}) {
    if (tab.getAttribute("aria-selected") === "true") return;
    for (const t of tabs) {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
    }
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });

    const shot = tab.dataset.shot;
    const next = new Image();
    next.srcset = `${BASE}${shot}-sm.webp 720w, ${BASE}${shot}-lg.webp ${tab.dataset.w}w`;
    next.sizes = img.sizes;
    next.src = `${BASE}${shot}-lg.webp`;

    img.classList.add("is-loading");
    const swap = () => {
      img.srcset = next.srcset;
      img.src = next.src;
      img.width = Number(tab.dataset.w);
      img.height = Number(tab.dataset.h);
      img.alt = tab.dataset.alt;
      if (url) url.textContent = tab.dataset.url;
      requestAnimationFrame(() => img.classList.remove("is-loading"));
    };
    next.decode ? next.decode().then(swap, swap) : (next.onload = swap);
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => select(tab)));

  tablist.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(document.activeElement);
    if (index < 0) return;
    const keys = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(tabs[keys[event.key]], { focus: true });
  });
}
