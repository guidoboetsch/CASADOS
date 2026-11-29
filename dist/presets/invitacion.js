"use strict";
window.KazaInvitation = (() => {
  const designs = window.KazaDesigns;
  const find = id => designs.find(design => design.id === id) || designs[0];
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function apply(root, design) {
    root.dataset.design = design.id;
    if (design.layout) root.dataset.layout = design.layout;
    else delete root.dataset.layout;
  }
  function cover(block, design, heading) {
    const section = el("section", undefined, "invite-section cover");
    section.dataset.block = "cover";
    const inner = el("div", undefined, "cover-content");
    section.append(inner);
    let art;
    if (design.layout) {
      art = el("span", undefined, "preset-art");
      art.setAttribute("aria-hidden", "true");
      inner.append(art);
    }
    if (block.photo) {
      const image = el("img", undefined, "cover-image");
      image.alt = ""; image.src = block.photo;
      if (art) { art.append(image); section.classList.add("custom-photo"); }
      else section.prepend(image);
    }
    if (block.logo) {
      const logo = el("img", undefined, "image-mark");
      logo.alt = "Logo de la pareja"; logo.src = block.logo; inner.append(logo);
    } else if (block.mark) inner.append(el("div", block.mark, "mark"));
    const names = block.names || "Nuestro casamiento";
    const title = el(heading, names, heading === "h1" ? "couple-names" : "sample-names couple-names");
    if (["fold","wave","grid","arcade"].includes(design.layout)) {
      const parts = names.match(/^(.+?)\s+([y&])\s+(.+)$/iu);
      if (parts) title.replaceChildren(el("span", parts[1]), " ", el("span", parts[2] + " " + parts[3]));
    }
    inner.append(title);
    const formatted = window.KazaEvento.prettyDate(block.date);
    if (formatted) {
      const time = el("time", formatted);
      time.dateTime = block.date;
      if (design.layout === "ticket") {
        const date = new Date(block.date + "T12:00:00Z");
        const month = date.toLocaleString("es-AR", {month:"short", timeZone:"UTC"}).replace(".", "");
        time.setAttribute("aria-label", formatted);
        time.replaceChildren(...[date.getUTCDate(), month, date.getUTCFullYear()].map(value => el("span", value)));
      }
      inner.append(time);
    }
    return section;
  }
  function timeline(list, items) {
    for (const line of items.split("\n").map(s => s.trim()).filter(Boolean)) {
      const row = el("li");
      const [first, ...rest] = line.split("|").map(s => s.trim());
      if (rest.length && first) {
        const [moment, ...notes] = rest;
        const content = el("span", moment, "moment");
        if (notes.length) content.append(el("small", notes.join(" | "), "moment-note"));
        row.append(el("strong", first), content);
      } else row.append(el("span", line));
      list.append(row);
    }
    return list;
  }
  function dayRows(dl, blocks) {
    const day = blocks.day;
    for (const [label, value] of [["Fecha",window.KazaEvento.prettyDate(blocks.cover.date)],["Lugar",day.venue],
        ["Dirección",day.address],["Dresscode",day.dress]]) {
      if (!value) continue;
      const row = el("div"); row.append(el("dt", label), el("dd", value)); dl.append(row);
    }
    return dl;
  }
  function renderSample(root, design, full) {
    const b = window.KazaEvento.blocks;
    apply(root, design);
    root.replaceChildren(cover(b.cover, design, full ? "h1" : "h3"));
    function section(key, label) {
      const wrap = el("section", undefined, "invite-section " + key);
      wrap.dataset.block = key;
      const inner = el("div");
      inner.append(el("p", label, "kicker"), el(full ? "h2" : "h4", b[key].title, "sample-heading"));
      wrap.append(inner); root.append(wrap);
      return inner;
    }
    if (full) {
      const day = section("day", "El día");
      const map = el("a", "Cómo llegar", "invite-action");
      map.href = b.day.map; map.target = "_blank"; map.rel = "noopener noreferrer";
      day.append(dayRows(el("dl"), b), map);
    }
    section("timeline", "Itinerario").append(timeline(el("ol", undefined, "schedule"), b.timeline.items));
    if (full) {
      const formPreview = el("a", "Ver ejemplo de confirmación", "invite-action");
      formPreview.href = "../rsvp/index.html?estilo=" + design.id;
      section("confirm", "Asistencia").append(el("p", b.confirm.body, "copy"), formPreview);
      const gifts = section("gifts", "Regalos");
      const details = el("details", undefined, "gift-details"), list = el("ul", undefined, "gift-list");
      const rows = b.gifts.items.split("\n");
      list.append(...rows.map(name => el("li", name)));
      details.append(el("summary", "Ver las " + rows.length + " ideas de regalos"), list);
      gifts.append(el("p", b.gifts.body, "copy"), details);
    }
  }
  return { find, apply, cover, timeline, dayRows, renderSample };
})();
