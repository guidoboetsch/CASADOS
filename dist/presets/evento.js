/* Ficha pública del casamiento de Guido y María. Los enlaces de respuesta son propios de cada cliente. */
"use strict";
window.KazaEvento = (() => {
  const blocks = {
    cover: { names: "Guido y María", mark: "G&M", date: "2026-11-21", photo: "", logo: "" },
    day: {
      title: "Nos vemos acá.", venue: "Darwin Tortugas · Salón Laguna",
      address: "", map: "https://maps.google.com/?q=Darwin+Tortugas",
      dress: "Elegantes. Blanco reservado para la novia, verde para la familia del novio y azul para las damas de honor."
    },
    timeline: {
      title: "Así se vivirá esta noche.",
      items: [
        "17:30 | Recepción | Los esperamos antes de la ceremonia.",
        "18:00 | Ceremonia | ¿Daremos el sí o alguien se opondrá?",
        "19:00 | Cóctel | Comida, fotos y abrazos.",
        "20:30 | Arranca la fiesta | Hay morfi, baile y mucho más.",
        "3:30 | Fin | … o hasta que nos saquen."
      ].join("\n")
    },
    confirm: { title: "¿Venís?", body: "Confirmá tu asistencia antes del 20 de septiembre.", modo: "grupo", grupoUrl: "", url: "" },
    gifts: {
      title: "Regalá un recuerdo.", body: "El mejor regalo es compartir este día con ustedes. Estas son nuestras ideas para acompañarnos en la próxima etapa.", url: "",
      items: [
        "Asado para toda la flia", "Buceo en Tailandia", "Excursión con gorilas", "Globo aerostático por Turquía",
        "Noche de truco con Paredes y De Paul", "Paseo en barco por Capri", "Pisar la Luna", "Entradas para la F1",
        "Van para recorrer el país", "Camión de Coca-Cola", "Noche de glamping en Bali", "Viaje en primera clase",
        "Latas de atún La Campagnola × 3", "Llenar el tanque", "2 combos Doble Cuarto de Libra", "Masajes de 60 minutos",
        "2 noches all-inclusive", "Noche de cine premium", "Paquete de Lays", "Llenar la heladera", "Picnic en la plaza",
        "Safari por África", "Cena en la Torre Eiffel", "Clase de doble de riesgo", "Visitar el Titanic",
        "Fotolibro de la luna de miel", "Tour de vinos en Mendoza", "Máquina de arcade", "Cámara profesional", "Cargar la SUBE"
      ].join("\n")
    },
    social: { title: "Seguí la fiesta.", body: "Compartamos las fotos y los momentos de esta noche.", tag: "", url: "" }
  };
  function prettyDate(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "";
    const d = new Date(date + "T12:00:00Z");
    return Number.isNaN(+d) ? "" : new Intl.DateTimeFormat("es-AR", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
    }).format(d);
  }
  return { blocks, prettyDate };
})();
