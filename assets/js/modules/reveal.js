// Revela os blocos marcados com data-reveal quando entram na tela
// e desenha o gráfico do Censo na primeira vez que ele aparece.

export function initReveal() {
  const items = [...document.querySelectorAll("[data-reveal]")];
  const charts = [...document.querySelectorAll(".chart")];

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    charts.forEach((el) => el.classList.add("is-drawn"));
    return;
  }

  // Itens vizinhos entram em sequência, com um pequeno atraso entre eles.
  const groups = new Map();
  for (const el of items) {
    const parent = el.parentElement;
    const index = groups.get(parent) ?? 0;
    groups.set(parent, index + 1);
    el.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 0.08}s`);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(entry.target.classList.contains("chart") ? "is-drawn" : "is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
  charts.forEach((el) => observer.observe(el));
}
