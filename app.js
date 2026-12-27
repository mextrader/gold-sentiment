
const BACKEND_URL = "https://script.google.com/macros/s/AKfycbz6egOXHF1zzYvQq57lI2_ESK0P0OWXnFpeeIc0_wtzffMbOwO8-qxwetDyy9ZZmkCp/exec";

const factorNames = [
  ["Dólar estadounidense (DXY)", "Fortaleza o debilidad del dólar"],
  ["Rendimientos reales", "Bonos del Tesoro y tasas reales"],
  ["Expectativas de la Reserva Federal", "Decisiones, discursos y expectativas"],
  ["Inflación", "CPI, PCE y expectativas inflacionarias"],
  ["Riesgo geopolítico", "Conflictos y tensiones internacionales"],
  ["Bancos centrales", "Compras y ventas de reservas de oro"],
  ["Flujos de ETF de oro", "Entradas y salidas de capital"],
  ["Posicionamiento COT", "Posiciones reportadas por la CFTC"],
  ["Aversión al riesgo", "Acciones, volatilidad y refugios"],
  ["Liquidez y condiciones financieras", "Liquidez, crédito y estrés financiero"]
];

const list = document.getElementById("factor-list");

factorNames.forEach((f, i) => {
  const el = document.createElement("article");
  el.className = "card factor";
  el.innerHTML = `
    <div>
      <b>${i + 1}. ${f[0]}</b>
      <small>${f[1]}</small>
    </div>
    <span class="pending">SIN DATOS</span>
  `;
  list.appendChild(el);
});

function show(view) {
  document.querySelectorAll(".view").forEach(v =>
    v.classList.toggle("active", v.id === view)
  );

  document.querySelectorAll(".nav").forEach(n =>
    n.classList.toggle("active", n.dataset.view === view)
  );

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(el => {
  el.addEventListener("click", e => {
    e.preventDefault();
    show(el.dataset.view);
  });
});

async function analyze() {
  const message = document.getElementById("message");
  const button = document.getElementById("analyze");

  message.textContent = "Conectando con Gold Sentiment Backend...";

  button.disabled = true;

  try {
    const response = await fetch(
      BACKEND_URL + "?action=health",
      {
        method: "GET",
        redirect: "follow",
        cache: "no-store"
      }
    );

    if (!response.ok) {
      throw new Error("Error HTTP: " + response.status);
    }

    const data = await response.json();

    if (data.success && data.status === "online") {
      message.textContent =
        "CONEXIÓN EXITOSA. Gold Sentiment Backend está ONLINE. " +
        "Versión: " + data.version +
        ". Los factores todavía esperan fuentes de datos.";
    } else {
      throw new Error("Respuesta inesperada del servidor");
    }

  } catch (error) {
    message.textContent =
      "No se pudo confirmar la conexión desde la aplicación. " +
      "Puede existir una restricción del navegador (CORS). " +
      "Detalle: " + error.message;
  }

  button.disabled = false;
}

document.getElementById("analyze").addEventListener("click", analyze);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
