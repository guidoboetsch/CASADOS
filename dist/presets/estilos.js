/* The same stylesheet is embedded by the editor in offline invitations. */
"use strict";
(() => {
  const faces = {
    clean: ["normal",500,"Arial, sans-serif"], human: ["normal",550,"system-ui, sans-serif"],
    round: ["normal",500,"'Trebuchet MS', system-ui, sans-serif"], heavy: ["normal",900,"Arial, sans-serif"],
    script: ["normal",600,"'Caveat', cursive"], classic: ["normal",500,"Georgia, serif"],
    caps: ["normal",550,"Georgia, serif"], italic: ["italic",500,"Georgia, serif"],
    narrow: ["normal",700,"'Barlow Condensed', sans-serif"], slab: ["normal",800,"'Fraunces', Georgia, serif"],
    pixel: ["normal",600,"'Pixelify Sans', monospace"], mono: ["normal",700,"ui-monospace, monospace"]
  };
  const rules = window.KazaCollection.additions.map(d => {
    const [style, weight, family] = faces[d.font];
    return '.invitation[data-design="' + d.id + '"]{' +
      '--paper:' + d.paper + ';--tint:' + d.tint + ';--type:' + d.ink + ';--accent:' + d.accent +
      ';--rule:color-mix(in srgb,' + d.ink + ' 40%,' + d.paper + ');--face:' + family +
      ';--title-style:' + style + ';--title-weight:' + weight + '}';
  });
  const style = document.getElementById("invitation-style");
  style.append(rules.join("\n"), `
/* Variables come from catalogo.js; the viewport of a card can be smaller than the browser. */
.invitation[data-layout] { container-type:inline-size; background:var(--paper); color:var(--type); }
.invitation .moment-note { display:block; font:400 .92rem/1.45 system-ui,sans-serif; color:inherit; letter-spacing:normal; }
.invitation .schedule .moment { flex:1 1 13rem; min-width:0; }
.invitation .invite-section dd { flex:1 1 12rem; }
.invitation .gift-details { margin-block:1rem; }
.invitation .gift-details summary { cursor:pointer; padding:.65rem 0; font-weight:650; }
.invitation[data-layout] .invite-section { color:var(--type); }
.invitation[data-layout] .invite-section > div { max-width:47rem; }
.invitation[data-layout] .invite-section :is(h2,.sample-heading) {
  font:var(--title-style) var(--title-weight) clamp(1.8rem,6cqi,3.3rem)/1.08 var(--face);
  letter-spacing:-.03em; color:inherit;
}
.invitation[data-layout] .invite-section.cover {
  display:block; isolation:isolate; padding:0; min-height:0; background:var(--paper);
}
.invitation[data-layout] .cover::after { display:none; }
.invitation[data-layout] :where(.cover) > .cover-content {
  box-sizing:border-box; max-width:57rem; min-width:0; width:100%; margin:auto;
  display:grid; align-content:center; justify-items:center; position:relative; isolation:isolate;
  gap:.7rem; padding:clamp(1.35rem,5cqi,3.4rem); min-height:clamp(21rem,95cqi,31rem);
}
.invitation[data-layout] :where(.cover) .couple-names {
  font:var(--title-style) var(--title-weight) clamp(2.5rem,12cqi,5.4rem)/1.04 var(--face);
  color:inherit; letter-spacing:-.045em; text-wrap:balance; max-width:100%; margin:0;
}
.invitation[data-layout] .couple-names > span { display:block; }
.invitation[data-layout] .cover :is(.mark,.image-mark) { font:italic 1.25rem/1.2 Georgia,serif; color:inherit; letter-spacing:-.035em; }
.invitation[data-layout] .cover time { font:650 1rem/1.4 system-ui,sans-serif; letter-spacing:.025em; color:inherit; }
.invitation[data-layout] .preset-art { display:block; width:100%; background:var(--preset-art,none) center/cover no-repeat; pointer-events:none; }
.invitation[data-layout] .schedule strong { min-width:3.4em; font-variant-numeric:tabular-nums; }
.invitation[data-layout] .invite-action:focus-visible { outline-color:currentColor; }
.invitation[data-layout] .tally-number { color:var(--type); }
.invitation[data-layout] .invite-section .kicker { font-size:.79rem; }

/* Quiet type, folded paper, a modular poster and a sound wave. */
.invitation[data-layout="quiet"] .cover-content { align-content:end; justify-items:end; text-align:right; padding-top:7rem; }
.invitation[data-layout="quiet"] .cover time { position:absolute; inset:1.8rem auto auto 1.6rem; font:500 1rem monospace; }
.invitation[data-layout="quiet"] .cover .couple-names { font-weight:400; width:min(100%,7.3em); padding-bottom:.25em; border-bottom:1px solid; }
.invitation[data-layout="quiet"] .invite-section .sample-heading { font-weight:400; }
.invitation[data-layout="fold"] .cover-content { background:linear-gradient(163deg,#ffedaa 0 48%,#b9b7af 48.15%,#e6e4dc 49.4%,#f4f2e9 99%); }
.invitation[data-layout="fold"] .couple-names { width:100%; text-align:left; }
.invitation[data-layout="fold"] .couple-names span:last-child { text-align:right; padding-top:.45em; }
.invitation[data-layout="fold"] .cover time { justify-self:end; }
.invitation[data-layout="grid"] .cover-content { padding:0; gap:0; align-content:stretch; justify-items:stretch; text-align:left; border:3px solid; }
.invitation[data-layout="grid"] .preset-art { min-height:4.5rem; border-bottom:3px solid; background:radial-gradient(circle closest-side,#d9432d 93%,transparent 96%) right .75rem center/4rem 4rem no-repeat,linear-gradient(90deg,transparent 60%,#181918 60% 61%,transparent 61%); }
.invitation[data-layout="grid"] .cover .mark { padding:.5rem 1rem; }
.invitation[data-layout="grid"] .cover .couple-names { padding:0 1rem .15em; font-weight:900; line-height:1; }
.invitation[data-layout="grid"] .cover time { padding:.75rem 1rem; border-top:3px solid; border-left:1.75rem solid #204ccd; }
.invitation[data-layout="grid"] .schedule li { border-bottom:2px solid; }
.invitation[data-layout="wave"] .cover-content { background:#280d40; text-align:left; justify-items:start; }
.invitation[data-layout="wave"] .preset-art { position:absolute; z-index:-1; top:42%; left:0; height:24%; }
.invitation[data-layout="wave"] .couple-names { width:100%; }
.invitation[data-layout="wave"] .couple-names span + span { padding-top:clamp(3rem,22cqi,6rem); text-align:right; }
.invitation[data-layout="wave"] .cover .couple-names:not(:has(span)) { margin-bottom:5rem; }
.invitation[data-layout="wave"] .schedule strong { border-inline-start:3px solid #e4a7dc; padding-inline-start:.6rem; }

/* Cakes, letters, cameos and a strip of photographs. */
.invitation[data-layout="cake"] .cover-content { background:var(--preset-art) center/cover; aspect-ratio:1; max-width:35rem; min-height:20rem; padding:12% 17% 17%; color:#792d29; }
.invitation[data-layout="cake"] .cover .couple-names { font-size:clamp(2.4rem,10cqi,4.8rem); }
.invitation[data-layout="cake"] .cover time { color:#344a28; font-size:.95rem; max-width:13em; }
.invitation[data-layout="cake"] .schedule li { border-bottom:2px dotted #8f9673; }
.invitation[data-layout="letter"] .cover-content { align-content:center; justify-items:start; text-align:left; border-left:.85rem solid transparent; border-image:repeating-linear-gradient(148deg,#8d4143 0 9px,#f8efdb 9px 19px,#344f73 19px 28px,#f8efdb 28px 39px) 12; background:linear-gradient(165deg,transparent 50%,#d7c9b3 50.2%,#f7efdf 51%); }
.invitation[data-layout="letter"] .cover .couple-names { color:#23406c; transform:rotate(-3deg); }
.invitation[data-layout="letter"] .cover time { margin-top:1.3rem; padding:.5rem .8rem; border:2px double #496286; border-radius:45%; font:600 .95rem/1.4 monospace; }
.invitation[data-layout="letter"] .schedule { font-family:ui-monospace,monospace; }
.invitation[data-layout="portrait"] .preset-art { width:min(60%,13rem); aspect-ratio:.9; border-radius:48%; background-size:cover; }
.invitation[data-layout="portrait"] .cover .couple-names { border-block:1px solid; padding:.1em .3em .14em; font-style:italic; }
.invitation[data-layout="portrait"] .cover-content { background:radial-gradient(ellipse at top,#fae9dc,#edbdba); }
.invitation[data-layout="strip"] .cover-content { grid-template-columns:minmax(0,.75fr) minmax(0,1fr); grid-template-rows:auto auto auto; text-align:left; column-gap:3%; }
.invitation[data-layout="strip"] .preset-art { grid-column:1; grid-row:1/4; aspect-ratio:.5; background-size:contain; }
.invitation[data-layout="strip"] .cover-content > :not(.preset-art) { grid-column:2; justify-self:start; align-self:center; }
.invitation[data-layout="strip"] .cover .couple-names { color:#892d29; font-size:clamp(2.45rem,11cqi,4.8rem); line-height:1; }
.invitation[data-layout="strip"] .cover time { padding:.35rem; border:1px solid; font:600 .95rem monospace; }
.invitation[data-layout="strip"] .schedule { font-family:ui-monospace,monospace; }

/* Engraving, geometric gilt, ceramic and painted lettering. */
.invitation[data-layout="seal"] .cover-content { outline:1px double #b6a88d; outline-offset:-.8rem; gap:1rem; }
.invitation[data-layout="seal"] .preset-art { width:5.8rem; aspect-ratio:1; border-radius:50%; background-size:126%; }
.invitation[data-layout="seal"] .cover .couple-names { font-variant:small-caps; font-weight:400; }
.invitation[data-layout="deco"] .cover-content { border:4px double #cfa96d; margin:0 auto; padding-top:0; color:#f7e4b9; }
.invitation[data-layout="deco"] .preset-art { height:clamp(5rem,24cqi,9rem); width:calc(100% + 2rem); background-size:cover; background-position:center 18%; }
.invitation[data-layout="deco"] .cover .couple-names { text-transform:uppercase; letter-spacing:.04em; }
.invitation[data-layout="deco"] .cover time { background:#ecd098; color:#263d31; padding:.3em .7em; }
.invitation[data-layout="tiles"] .cover-content { padding-top:0; border-bottom:.5rem double #294b7b; }
.invitation[data-layout="tiles"] .preset-art { height:clamp(6rem,29cqi,10rem); width:calc(100% + 2 * clamp(1.35rem,5cqi,3.4rem)); background-size:auto 100%; background-repeat:repeat-x; }
.invitation[data-layout="tiles"] .cover .couple-names { border-block:1px solid; padding-block:.15em; }
.invitation[data-layout="sign"] .cover-content { background:#003431 var(--preset-art) center/100% 100% no-repeat; color:#ffdf92; padding:clamp(4rem,18cqi,8rem) 13%; min-height:23rem; }
.invitation[data-layout="sign"] .cover .couple-names { text-shadow:2px 3px #953923; transform:rotate(-4deg); }
.invitation[data-layout="sign"] .cover time { background:#f9db9b; color:#19403b; padding:.25em .7em; font-family:Georgia,serif; }

/* A detachable ticket, a film still, cut-paper spotlights and an LP sleeve. */
.invitation[data-layout="ticket"] .cover-content { grid-template-columns:minmax(0,1fr) minmax(4.5rem,24%); align-items:center; align-content:stretch; justify-items:start; text-align:left; padding:0 0 0 1rem; column-gap:.65rem; }
.invitation[data-layout="ticket"] .preset-art { display:none; }
.invitation[data-layout="ticket"] .cover :is(.image-mark,.mark) { align-self:end; grid-column:1; }
.invitation[data-layout="ticket"] .cover .couple-names { grid-column:1; align-self:start; text-transform:uppercase; }
.invitation[data-layout="ticket"] .cover time { height:100%; width:100%; grid-column:2; grid-row:1/3; display:grid; place-content:center; text-align:center; padding:.45em; background:#59213a; color:#ffe6c0; border-inline-start:.24rem dashed #f7bd94; font:700 clamp(1rem,5cqi,1.45rem)/1.2 "Barlow Condensed",sans-serif; text-transform:uppercase; }
.invitation[data-layout="ticket"] .schedule li { border-bottom:1px dashed; }
.invitation[data-layout="noir"] .cover-content { align-content:end; justify-items:start; text-align:left; min-height:29rem; background:linear-gradient(to right,#080909d4,transparent),linear-gradient(0deg,#070909e8,transparent 85%),var(--preset-art) 65% center/cover; }
.invitation[data-layout="noir"] .cover .couple-names { max-width:8em; }
.invitation[data-layout="cut"] .cover-content { justify-items:start; text-align:left; background:conic-gradient(from 18deg at 0 0,transparent 0 115deg,#fff3d4 115deg 140deg,transparent 140deg),conic-gradient(from 28deg at 100% 0,transparent 0 140deg,#e26436 140deg 174deg,transparent 174deg),#edbc4d; }
.invitation[data-layout="cut"] .cover .couple-names { text-transform:uppercase; transform:rotate(-4deg); }
.invitation[data-layout="cut"] .cover time { background:#f8e5bb; padding:.35em .65em; transform:rotate(2deg); }
.invitation[data-layout="record"] .cover-content { overflow:hidden; padding-right:27%; justify-items:start; text-align:left; background:#e9bb89; }
.invitation[data-layout="record"] .cover-content::before { content:""; position:absolute; z-index:-2; right:-1%; top:14%; width:73%; aspect-ratio:1; border-radius:50%; background:radial-gradient(circle,#edb06e 0 21%,transparent 21.5%),conic-gradient(from 18deg,transparent,#aaa4 70deg,transparent 110deg,transparent 230deg,#aaa4 270deg,transparent 310deg),repeating-radial-gradient(#161a18 0 2px,#444741 2.8px,#242b26 3.8px); }
.invitation[data-layout="record"] .cover-content::after { content:""; position:absolute; z-index:-1; inset:0 25% 0 0; background:#264b43; border-right:2px solid #d1bc84; }
.invitation[data-layout="record"] .custom-photo .cover-content::before,.invitation[data-layout="record"] .custom-photo .cover-content::after { display:none; }
.invitation[data-layout="record"] .cover time { padding-block:.6em; border-top:1px solid; }
.invitation[data-layout="record"] .schedule li { border-block-end:1px solid; }

/* Four different game interfaces; programme text remains ordinary live text. */
.invitation[data-layout="arcade"] .cover-content { background:#141329; border:.35rem double #65dabf; border-radius:1.5rem 1.5rem 0 0; box-shadow:inset 0 0 0 .25rem #8d397c; }
.invitation[data-layout="arcade"] .preset-art { aspect-ratio:2.1; max-width:23rem; }
.invitation[data-layout="arcade"] .cover .couple-names { font-size:clamp(2.1rem,9cqi,4.4rem); color:#8df3d2; }
.invitation[data-layout="arcade"] .couple-names span { display:inline; }
.invitation[data-layout="arcade"] .cover time { border:3px solid #e688cc; padding:.35em .8em; font-family:ui-monospace,monospace; }
.invitation[data-layout="lcd"] .cover-content { align-content:center; justify-items:stretch; text-align:left; border:clamp(.7rem,4cqi,1.65rem) solid #708261; border-radius:1rem; box-shadow:inset 0 0 0 .25rem #435638; }
.invitation[data-layout="lcd"] .cover .couple-names { padding:.18em; background:#354c34; color:#d6e7bd; font-size:clamp(2rem,9cqi,4.3rem); }
.invitation[data-layout="lcd"] .cover time,.invitation[data-layout="lcd"] .schedule li { padding:.65em; border:2px solid #617555; border-radius:.3em; }
.invitation[data-layout="quest"] .cover-content { padding-bottom:0; background:#f7ecd0; }
.invitation[data-layout="quest"] .preset-art { order:1; width:calc(100% + 2 * clamp(1.35rem,5cqi,3.4rem)); height:clamp(10rem,54cqi,20rem); background-position:center; }
.invitation[data-layout="quest"] .schedule strong { border-left:3px dotted #846c41; padding-left:.55em; }
.invitation[data-layout="dialogue"] .cover-content { padding:0; gap:0; align-content:end; background:#31396b; color:white; }
.invitation[data-layout="dialogue"] .preset-art { height:clamp(10rem,54cqi,19rem); background-position:50% 42%; }
.invitation[data-layout="dialogue"] .cover .mark { padding-top:.75rem; }
.invitation[data-layout="dialogue"] .couple-names { border-inline:2px solid #cab782; padding:.12em .4em; margin:.5rem; }
.invitation[data-layout="dialogue"] .cover time { padding:0 1em .9em; }
.invitation[data-layout="dialogue"] .schedule li { margin:.5rem 0; border:1px solid #6c6c8c; border-radius:.55rem; padding:.55rem .8rem; }

/* Storybook, star atlas, illuminated page and paper theatre. */
.invitation[data-layout="forest"] .cover-content { padding-bottom:10rem; background:linear-gradient(180deg,#102e29 2%,#102e29f0 38%,transparent 76%),var(--preset-art) center bottom/100% auto no-repeat,#102e29; }
.invitation[data-layout="forest"] .schedule strong::before { content:""; display:inline-block; width:.45em; height:.45em; border-radius:50%; background:#ffe09c; margin-right:.5em; box-shadow:0 0 .5em #fcd594; }
.invitation[data-layout="sky"] .preset-art { width:min(65%,15rem); aspect-ratio:1; border-radius:50%; }
.invitation[data-layout="sky"] .cover .couple-names { text-transform:uppercase; font-size:clamp(2rem,9cqi,4.3rem); letter-spacing:.03em; }
.invitation[data-layout="sky"] .cover time { font-family:ui-monospace,monospace; letter-spacing:.09em; }
.invitation[data-layout="folio"] .cover-content { justify-items:start; text-align:left; padding-left:clamp(3.1rem,17cqi,7.7rem); }
.invitation[data-layout="folio"] .preset-art { position:absolute; inset:0 auto 0 0; width:13%; background-size:100% auto; background-repeat:repeat-y; }
.invitation[data-layout="folio"] .couple-names::first-letter { font-size:1.55em; color:#284487; text-shadow:1px 2px #b48635; }
.invitation[data-layout="folio"] .cover time { color:#843a2c; border-block:1px solid; padding:.35em 0; }
.invitation[data-layout="theatre"] .cover-content { background:#e1c6cd; }
.invitation[data-layout="theatre"] .preset-art { aspect-ratio:1.9; border-radius:48% 48% 0 0; order:1; background-position:center; }
.invitation[data-layout="theatre"] .cover time { order:2; background:#f6e2cf; padding:.4em 1em; border-radius:.5em; }
.invitation[data-layout="hills"] .cover-content { padding-bottom:clamp(10rem,50cqi,20rem); background:linear-gradient(#f5e8c8 0%,#f5e8c8 36%,transparent 63%),var(--preset-art) center bottom/100% auto no-repeat,#f5e8c8; }
.invitation[data-layout="hills"] .cover .couple-names { color:#873f23; }
.invitation[data-layout="hills"] .schedule li { border-bottom:2px solid #b57751; }
.invitation[data-layout="coast"] .cover-content { padding-left:clamp(3.4rem,25cqi,12rem); text-align:left; justify-items:start; }
.invitation[data-layout="coast"] .preset-art { position:absolute; inset:0 auto 0 0; width:21%; background-size:cover; }
.invitation[data-layout="coast"] .cover time { padding:.35em .65em; background:#203f50; color:#f5f1d6; }
.invitation[data-layout="coast"] .schedule strong::before { content:""; display:inline-block; width:.55em;height:.55em;border-radius:50%;background:#aa4923;margin-right:.5em; }

/* Uploaded images take precedence over the stock illustration. */
.invitation[data-design][data-layout] .cover.custom-photo > .cover-content {
  display:flex; flex-flow:column; align-items:center; text-align:center; gap:.75rem;
  max-width:57rem; min-height:0; aspect-ratio:auto; padding:1.25rem; background:var(--paper); color:var(--type);
}
.invitation[data-layout] .cover.custom-photo .preset-art { display:block; position:relative; inset:auto; order:0; width:100%; max-width:none; height:clamp(11rem,55cqi,22rem); aspect-ratio:auto; border:0; border-radius:.2rem; background:none; }
.invitation[data-layout] .cover.custom-photo .cover-image { position:static; z-index:auto; display:block; width:100%; height:100%; object-fit:cover; }
.invitation[data-layout] .cover.custom-photo time { position:static; display:block; height:auto; width:auto; order:0; }
.invitation[data-layout] .cover.custom-photo time span + span::before { content:" "; }
.invitation[data-layout] .cover.custom-photo .couple-names { color:var(--type); max-width:100%; margin:0; }
.invitation[data-layout="lcd"] .cover.custom-photo .couple-names { color:#d6e7bd; }
.invitation[data-layout] .cover.custom-photo .couple-names span + span { padding-top:0; }
@media print { .invitation .cover { break-inside:avoid; } }
`);
  const fontSheet = document.createElement("style");
  fontSheet.textContent = Object.values(window.KazaTypefaces).join("\n");
  document.head.append(fontSheet);
})();
