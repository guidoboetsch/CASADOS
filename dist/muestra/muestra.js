"use strict";
(() => {
  const select = document.getElementById("presets");
  for (const family of window.KazaCollection.families) {
    const group = document.createElement("optgroup"); group.label = family;
    for (const design of window.KazaDesigns.filter(d => d.family === family)) group.append(new Option(design.name, design.id));
    select.append(group);
  }
  function show(id) {
    const design = window.KazaInvitation.find(id);
    select.value = design.id;
    window.KazaInvitation.renderSample(document.getElementById("invitacion"), design, true);
    document.title = design.name + " · Guido y María · KAZA";
    const landing = "../index.html?estilo=" + design.id;
    document.getElementById("volver").href = landing + "#disenos";
    document.getElementById("elegir").href = landing + "#consulta";
  }
  let pendingLink;
  select.onchange = () => {
    show(select.value);
    if (/^https?:$/.test(location.protocol)) {
      clearTimeout(pendingLink);
      pendingLink = setTimeout(() => {
        const url = new URL(location.href);
        url.searchParams.set("estilo", select.value);
        history.replaceState(null, "", url);
      }, 150);
    }
  };
  show(new URLSearchParams(location.search).get("estilo"));
})();
