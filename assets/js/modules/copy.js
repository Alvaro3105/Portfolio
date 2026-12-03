// Botão de copiar o e-mail, com aviso para leitores de tela.

export function initCopy() {
  const button = document.querySelector("[data-copy]");
  if (!button) return;

  const label = button.querySelector("[data-copy-label]");
  const status = document.querySelector("[data-copy-status]");
  let timer;

  button.addEventListener("click", async () => {
    const text = button.dataset.copy;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = legacyCopy(text);
    }

    button.classList.toggle("is-copied", ok);
    if (label) label.textContent = ok ? "Copiado" : "Não foi possível copiar";
    if (status) status.textContent = ok ? "E-mail copiado." : "Não foi possível copiar o e-mail.";

    clearTimeout(timer);
    timer = setTimeout(() => {
      button.classList.remove("is-copied");
      if (label) label.textContent = "Copiar";
      if (status) status.textContent = "";
    }, 2400);
  });
}

// Alternativa para navegadores sem a API de área de transferência.
function legacyCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}
