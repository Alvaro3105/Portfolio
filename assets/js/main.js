// Ponto de entrada: cada módulo cuida de uma interação da página.
import { initHeader } from "./modules/header.js";
import { initReveal } from "./modules/reveal.js";
import { initTrace } from "./modules/trace.js";
import { initGallery } from "./modules/gallery.js";
import { initCopy } from "./modules/copy.js";
import { initSpotlight } from "./modules/spotlight.js";

const modules = [initHeader, initReveal, initTrace, initGallery, initCopy, initSpotlight];

for (const init of modules) {
  try {
    init();
  } catch (error) {
    // Um módulo com problema não derruba os outros.
    console.error(error);
  }
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());
