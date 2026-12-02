// Álvaro Pires · portfólio
// Só o necessário: copiar o e-mail e atualizar o ano do rodapé.

(() => {
  const button = document.getElementById("copyEmail");
  const status = document.getElementById("copyStatus");

  const copyWithFallback = (text) => {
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

  if (button) {
    let timer;
    button.addEventListener("click", async () => {
      const email = button.dataset.email;
      let copied = false;
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = copyWithFallback(email);
      }
      if (!copied) return;

      button.textContent = "Copiado";
      if (status) status.textContent = "E-mail copiado.";
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = "Copiar";
        if (status) status.textContent = "";
      }, 2000);
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
