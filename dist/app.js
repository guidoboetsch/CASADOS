"use strict";
(() => {
  const get = id => document.getElementById(id);
  const form = get("quote"), result = get("quote-result"), draft = get("draft"), direct = get("contact-email");
  const mail = direct.getAttribute("href"), plan = form.elements.paquete, names = form.elements.nombres;
  const reasons = {
    basico: "Quisiera consultar el precio del paquete Básico.",
    personalizado: "Quisiera un presupuesto para el paquete Personalizado."
  };
  const fragments = new Map([["#contacto-basico","basico"],["#contacto-personalizado","personalizado"],["#contacto",""],["#consulta",""]]);

  function refresh() {
    const data = new FormData(form), name = names.value.trim(), date = data.get("fecha");
    const extras = data.getAll("funcion"), design = data.get("estilo"), message = data.get("mensaje").trim();
    const lines = ["Hola, María y Guido.", reasons[plan.value] || "Quisiera consultar por una web de casamiento."];
    if (design) lines.push("Diseño elegido: " + design + ".");
    if (date) lines.push("Fecha estimada: " + date.split("-").reverse().join("/") + ".");
    if (extras.length) lines.push("Me interesa: " + extras.join(", ") + ".");
    if (message) lines.push("", message);
    if (name) lines.push("", name);
    const text = lines.join("\n");
    direct.href = get("email-draft").href = mail + "&body=" + encodeURIComponent(text);
    if (!name) result.hidden = true;
    draft.value = result.hidden ? "" : text;
    get("copy-status").textContent = "";
  }
  function follow(fragment) {
    if (!fragments.has(fragment)) return;
    plan.value = fragments.get(fragment);
    refresh();
  }
  // With no JavaScript each pricing link still opens an addressed, package-specific email draft.
  for (const link of document.querySelectorAll("[data-paquete]")) {
    link.href = "#contacto-" + link.dataset.paquete;
    link.addEventListener("click", event => {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) follow(link.hash);
    });
  }
  window.addEventListener("hashchange", () => follow(location.hash));
  plan.addEventListener("change", () => {
    if (fragments.has(location.hash)) history.replaceState(history.state,"",plan.value ? "#contacto-" + plan.value : "#contacto");
  });
  form.addEventListener("input", () => { names.setCustomValidity(""); refresh(); });
  form.addEventListener("change", refresh);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!names.value.trim()) { names.setCustomValidity("Completá tu nombre."); names.reportValidity(); return; }
    result.hidden = false; refresh(); draft.focus();
  });
  get("copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(draft.value); get("copy-status").textContent = "Consulta copiada."; }
    catch { draft.focus(); draft.select(); get("copy-status").textContent = "Seleccioné el texto para que lo copies."; }
  });
  form.hidden = false;
  follow(location.hash);
  refresh();
})();
