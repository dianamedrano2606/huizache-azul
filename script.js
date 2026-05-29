const WHATSAPP_NUMBER = "5214499322016";
const WHATSAPP_MESSAGE =
  "Hola, me interesa reservar El Huizache Azul. ¿Me pueden dar información de disponibilidad y precios?";
const INSTAGRAM_URL = "https://www.instagram.com/huizacheazul/reels/";

// EDITABLE: Cambia aquí el número de WhatsApp e Instagram
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const instagramLink = document.querySelector('a[aria-label="Instagram"]');
if (instagramLink) {
  instagramLink.href = INSTAGRAM_URL;
  instagramLink.target = "_blank";
  instagramLink.rel = "noopener noreferrer";
}

const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
  siteNav.querySelectorAll("a").forEach((navLink) => {
    navLink.addEventListener("click", () => siteNav.classList.remove("open"));
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const availabilityData = [
  { date: "2026-06-07", status: "unavailable" },
  { date: "2026-06-14", status: "pending" },
  { date: "2026-06-21", status: "available" },
  { date: "2026-06-28", status: "unavailable" },
  { date: "2026-07-05", status: "pending" },
  { date: "2026-07-12", status: "available" },
  { date: "2026-07-19", status: "unavailable" },
  { date: "2026-07-26", status: "available" }
];

const calendarEl = document.getElementById("availabilityCalendar");
if (calendarEl) {
  availabilityData.forEach((item) => {
    const day = document.createElement("div");
    day.className = `calendar-day ${item.status}`;
    const date = new Date(`${item.date}T00:00:00`);
    day.innerHTML = `<small>${date.toLocaleDateString("es-MX", { month: "short" })}</small><strong>${date.getDate()}</strong>`;
    calendarEl.appendChild(day);
  });
}

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(bookingForm);
    const payload = {
      nombre: formData.get("nombre")?.toString().trim() || "",
      telefono: formData.get("telefono")?.toString().trim() || "",
      fecha: formData.get("fecha")?.toString() || "",
      horario: formData.get("horario")?.toString().trim() || "",
      tipoEvento: formData.get("tipoEvento")?.toString().trim() || "",
      personas: formData.get("personas")?.toString().trim() || "",
      comentarios: formData.get("comentarios")?.toString().trim() || ""
    };

    if (bookingMessage) {
      bookingMessage.textContent =
        "Gracias, recibimos tu solicitud. Te contactaremos por WhatsApp para confirmar disponibilidad.";
    }

    const detailedMessage = [
      "Hola, me interesa reservar El Huizache Azul.",
      `Nombre: ${payload.nombre}`,
      `WhatsApp: ${payload.telefono}`,
      `Fecha deseada: ${payload.fecha}`,
      `Horario estimado: ${payload.horario}`,
      `Tipo de evento: ${payload.tipoEvento}`,
      `Personas aproximadas: ${payload.personas}`,
      `Comentarios: ${payload.comentarios || "Sin comentarios adicionales"}`,
      "Entiendo que la reserva se confirma manualmente después del anticipo."
    ].join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(detailedMessage)}`, "_blank");

    const reservationRequest = {
      ...payload,
      status: "pending_confirmation",
      requestedAt: new Date().toISOString()
    };

    // TODO: Conectar aquí Google Calendar API para consultar/bloquear fechas (no confirmar automáticamente).
    // TODO: Conectar aquí base de datos de reservas para guardar solicitud y estados (disponible/pendiente/no disponible).
    // TODO: Conectar aquí automatización de email para notificación interna y respuesta al cliente.
    // TODO: Conectar aquí automatización de WhatsApp (API oficial) para seguimiento sin intervención manual.
    console.log("Solicitud de reserva (pendiente):", reservationRequest);

    bookingForm.reset();
  });
}
