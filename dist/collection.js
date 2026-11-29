"use strict";
(() => {
  const designs = window.KazaDesigns;
  const invite = window.KazaInvitation;
  const get = id => document.getElementById(id);
  const family = get("design-family"), options = get("catalog-options");
  let current;

  function showChoices(group) {
    options.querySelectorAll("label").forEach(label => label.remove());
    for (const design of designs.filter(item => item.family === group)) {
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio"; radio.name = "catalog-style"; radio.value = design.id;
      const thumb = document.createElement("img");
      thumb.src = "presets/miniaturas/" + design.id + ".webp";
      thumb.alt = ""; thumb.width = 240; thumb.height = 210; thumb.decoding = "async";
      const title = document.createElement("b"); title.textContent = design.name;
      label.append(radio, thumb, title); options.append(label);
      radio.addEventListener("change", () => display(design, true));
    }
  }
  function display(design, remember) {
    current = design;
    family.value = design.family;
    if (!options.querySelector('input[value="' + design.id + '"]')) showChoices(design.family);
    options.querySelector('input[value="' + design.id + '"]').checked = true;
    invite.renderSample(get("design-sample"), design, false);
    get("sample-label").textContent = design.name;
    get("design-copy").textContent = design.note;
    get("open-sample").href = "muestra/index.html?estilo=" + design.id;
    get("choice-status").textContent = "";
    const chosen = get("consult-design");
    if (chosen) chosen.textContent = "Diseño elegido: " + design.name;
    if (remember && /^https?:$/.test(location.protocol)) {
      const url = new URL(location.href);
      url.searchParams.set("estilo", design.id); history.replaceState(null, "", url);
    }
  }
  window.KazaCollection.families.forEach(group => family.add(new Option(group, group)));
  family.addEventListener("change", () => display(designs.find(d => d.family === family.value), true));
  display(invite.find(new URLSearchParams(location.search).get("estilo")), false);

  get("copy-choice").onclick = async () => {
    let text = "Para nuestra invitación elegimos " + current.name + " de la colección KAZA.";
    if (/^https?:$/.test(location.protocol)) {
      const link = new URL(get("open-sample").href); text += " " + link.href;
    }
    try {
      await navigator.clipboard.writeText(text);
      get("choice-status").textContent = "Elección copiada. Podés pegarla en un mensaje.";
    } catch { get("choice-status").textContent = text; }
  };
})();
