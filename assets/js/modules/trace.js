// Diagrama do hero: troca o exemplo entre os dois projetos
// e pausa a animação quando o diagrama sai da tela.

const EXAMPLES = {
  explainer: {
    method: "POST",
    path: "/api/learning/challenges",
    controller: "controllers/aprendizado_controller.py",
    controllerNote: "Recebe o pedido e confere o login do aluno",
    service: "services/aprendizado/desafio_service.py",
    serviceNote: "Aplica as regras e pede as questões à IA",
    repository: "repositories/desafio_repository.py",
    repositoryNote: "Grava o desafio e as questões",
    database: "SQLite · MySQL · PostgreSQL",
    response: "Created · desafio em JSON",
  },
  helpdesk: {
    method: "POST",
    path: "/chamados",
    controller: "controllers/chamado_controller.py",
    controllerNote: "Lê o JSON e devolve a resposta HTTP",
    service: "services/chamado_service.py",
    serviceNote: "Valida os dados e as regras do chamado",
    repository: "repositories/chamado_repository.py",
    repositoryNote: "Salva o chamado no banco",
    database: "SQLite",
    response: "Created · chamado em JSON",
  },
};

export function initTrace() {
  const root = document.querySelector("[data-trace]");
  if (!root) return;

  const tabsWrap = root.querySelector("[data-trace-tabs]");
  const tabs = [...root.querySelectorAll("[data-trace-key]")];
  const panel = root.querySelector("[data-trace-panel]");
  const fields = [...root.querySelectorAll("[data-trace-field]")];

  tabsWrap.hidden = false;

  function select(tab, { focus = false } = {}) {
    const data = EXAMPLES[tab.dataset.traceKey];
    if (!data || tab.getAttribute("aria-selected") === "true") return;

    for (const t of tabs) {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
    }
    panel.setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();

    // Some, troca o texto e volta: a animação recomeça do início.
    panel.classList.add("is-switching");
    window.setTimeout(() => {
      for (const field of fields) field.textContent = data[field.dataset.traceField] ?? "";
      restartAnimation(root);
      panel.classList.remove("is-switching");
    }, 220);
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => select(tab)));

  // Setas do teclado entre as abas, como recomenda o padrão ARIA de abas.
  tabsWrap.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(document.activeElement);
    if (index < 0) return;
    let next = null;
    if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
    if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
    if (event.key === "Home") next = tabs[0];
    if (event.key === "End") next = tabs[tabs.length - 1];
    if (!next) return;
    event.preventDefault();
    select(next, { focus: true });
  });

  // Só anima enquanto está visível (economiza bateria e processamento).
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      root.style.setProperty("--trace-play", entry.isIntersecting ? "running" : "paused");
    }).observe(root);
  }
}

function restartAnimation(root) {
  root.classList.add("trace-reset");
  void root.offsetWidth; // força o navegador a recalcular antes de reativar
  root.classList.remove("trace-reset");
}
