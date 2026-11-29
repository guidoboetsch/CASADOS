/* Las cuatro identidades originales conservan sus reglas en designs.js. */
"use strict";
window.KazaCollection = (() => {
  const families = ["Colección original","Minimalistas y modernos","Románticos","Clásicos y de época","Cine y música","Gamer","Fantasía e ilustración","Paisaje y viaje"];
  function preset(id, name, layout, note, paper, tint, ink, accent, font, family) {
    return { id, name, layout, note, paper, tint, ink, accent, font, family, swatches: [paper, ink, accent] };
  }
  const additions = [
    preset("silencio", "Silencio", "quiet", "Un gran margen en blanco, nombres al pie y una línea fina.", "#faf7f2", "#eeeae3", "#232220", "#433f3a", "clean", "Minimalistas y modernos"),
    preset("pliegue", "Pliegue", "fold", "Una diagonal de papel separa las dos mitades de la portada.", "#fff0bb", "#ece9dd", "#222b56", "#293264", "human", "Minimalistas y modernos"),
    preset("modulo", "Módulo", "grid", "Una retícula negra, un círculo rojo y un cuadrado azul ordenan el programa.", "#f7f4e9", "#f1ebdd", "#141512", "#193aaa", "heavy", "Minimalistas y modernos"),
    preset("pulso", "Pulso", "wave", "Una onda luminosa atraviesa la noche violeta entre los nombres.", "#29123c", "#361b48", "#faf3ff", "#653774", "round", "Minimalistas y modernos"),
    preset("merengue", "Merengue", "cake", "Los nombres se escriben sobre una torta de corazón con cerezas.", "#fcf1da", "#f2e3c7", "#453725", "#7c312c", "script", "Románticos"),
    preset("correo-de-amor", "Correo de amor", "letter", "Una carta desplegada, tinta azul y fecha con matasellos.", "#f6ecdc", "#ece0ca", "#21374c", "#344762", "script", "Románticos"),
    preset("camafeo", "Camafeo", "portrait", "Un retrato ovalado, encaje y una cartela en tinta bordó.", "#f9ded8", "#f0c9c4", "#512131", "#752541", "classic", "Románticos"),
    preset("fotomaton", "Fotomatón", "strip", "Una tira de fotos en blanco y negro junto a una firma en rojo ladrillo.", "#c3d8e2", "#d6e4e9", "#172e39", "#892d29", "script", "Románticos"),
    preset("lacre", "Lacre", "seal", "Papel marfil, un sello de cera y los nombres grabados al centro.", "#f7f1e4", "#ede4d2", "#312924", "#742b2d", "classic", "Clásicos y de época"),
    preset("salon-dorado", "Salón Dorado", "deco", "Un arco escalonado enmarca las letras altas sobre verde esmeralda.", "#112f2c", "#1e3934", "#faeac6", "#6b5129", "caps", "Clásicos y de época"),
    preset("azulejo", "Azulejo", "tiles", "Una guarda de cerámica azul enmarca la invitación y el programa.", "#fcf9ef", "#e7edf3", "#203d6c", "#234980", "italic", "Clásicos y de época"),
    preset("filete", "Filete", "sign", "Una marquesina porteña con curvas doradas y letra de cartel.", "#f7e4b4", "#eed7a5", "#243d3a", "#794021", "script", "Clásicos y de época"),
    preset("festival", "Festival", "ticket", "Un talón perforado lleva la fecha junto a los nombres.", "#f7bd94", "#f3caa9", "#492336", "#662139", "narrow", "Cine y música"),
    preset("medianoche", "Medianoche", "noir", "Una calle a contraluz y un título de cine negro.", "#171919", "#252726", "#fcf4de", "#644337", "italic", "Cine y música"),
    preset("matine", "Matiné", "cut", "Dos haces de luz recortados en papel iluminan el cartel.", "#edbc4d", "#f6d378", "#24221d", "#763323", "heavy", "Cine y música"),
    preset("lado-a", "Lado A", "record", "Una funda de vinilo con el programa como lista de pistas.", "#244a43", "#31554c", "#f9e5bb", "#6e462b", "slab", "Cine y música"),
    preset("dos-jugadores", "Dos jugadores", "arcade", "Dos avatares, un marcador de fecha y un escenario de arcade.", "#181728", "#29243c", "#e5fded", "#663a79", "pixel", "Gamer"),
    preset("partida-guardada", "Partida guardada", "lcd", "Una consola portátil muestra los nombres y el programa en su pantalla monocroma.", "#b8c894", "#ccdab0", "#283824", "#394b31", "mono", "Gamer"),
    preset("mapa-de-aventura", "Mapa de aventura", "quest", "Un mapa de dos destinos convierte la ceremonia y la fiesta en un recorrido.", "#f3e8c8", "#e9d9ad", "#343c2d", "#3f543e", "slab", "Gamer"),
    preset("novela-visual", "Novela visual", "dialogue", "Una escena de café y una caja de diálogo presentan la invitación.", "#eeeadf", "#e2e0ec", "#272b51", "#363c79", "human", "Gamer"),
    preset("luciernagas", "Luciérnagas", "forest", "Un sendero de luces en el bosque guía la lectura del itinerario.", "#102e29", "#1b3a32", "#fff1c9", "#64552c", "italic", "Fantasía e ilustración"),
    preset("carta-astral", "Carta astral", "sky", "Dos constelaciones unidas sobre un mapa del cielo nocturno.", "#142237", "#203248", "#f4e7ca", "#6b5037", "caps", "Fantasía e ilustración"),
    preset("libro-de-horas", "Libro de horas", "folio", "Una inicial iluminada abre una página de manuscrito en azul y oro.", "#f6edda", "#f0e0be", "#3b302c", "#803c32", "classic", "Fantasía e ilustración"),
    preset("reino-de-papel", "Reino de papel", "theatre", "Un castillo de papel entre bambalinas abre el programa de la noche.", "#f6e2cf", "#ebd6d8", "#51334b", "#704562", "slab", "Fantasía e ilustración"),
    preset("quebrada", "Quebrada", "hills", "La tipografía en tinta terracota se posa sobre los cerros del norte.", "#f5e8c8", "#eed6b3", "#643923", "#7f3725", "slab", "Paisaje y viaje"),
    preset("carta-nautica", "Carta náutica", "coast", "Una carta costera y dos marcas de ruta señalan las etapas de la fiesta.", "#eaf0db", "#d9e6dc", "#1c3945", "#31505a", "classic", "Paisaje y viaje")
  ];
  return { families, additions };
})();
