const SAFETY = {
  green:  { color: "#2e7d32", icon: "🟢", label: "Sigur" },
  yellow: { color: "#d9a400", icon: "🟡", label: "Atenție" },
  red:    { color: "#d64545", icon: "🔴", label: "Periculos" },
};

const CATEGORY = {
  insecta: "🐛 Insectă", paianjen: "🕷️ Păianjen", planta: "🌱 Plantă",
  ciuperca: "🍄 Ciupercă", fruct: "🫐 Fruct", piatra: "🪨 Piatră/mineral",
  animal: "🦎 Animal", altele: "🔍",
};

function panel(title, text) {
  if (!title || !text) return "";
  return `<details class="panel"><summary>${title}</summary><p>${text}</p></details>`;
}

// Întoarce HTML pentru cardul de rezultat. `userPhoto` = dataURL poza utilizatorului.
export function renderResult(data, userPhoto) {
  if (!data.is_subject) {
    return `<div class="card warn">Nu reușesc să identific ceva în poză. Încearcă una mai clară și mai apropiată.</div>`;
  }
  const s = SAFETY[data.safety?.level] || SAFETY.green;
  const isMushroom = data.category === "ciuperca";
  const sections = (data.sections || [])
    .map(sec => panel(sec.title, sec.text)).join("");

  return `
  <div class="card">
    <div class="safety" style="background:${s.color}">
      ${s.icon} ${s.label} — ${data.safety?.summary_ro || ""}
    </div>
    ${isMushroom ? `<div class="mushroom-warn">⚠️ Ciupercile NU pot fi identificate sigur după poză — sosiile toxice arată identic. Nu mânca pe baza acestei aplicații.</div>` : ""}
    <p class="cat">${CATEGORY[data.category] || "🔍"}</p>
    <h2>${data.common_name_ro} <em>(${data.scientific_name})</em></h2>
    <p class="confidence">${data.tagline_ro || ""} · Încredere: ${data.confidence}</p>
    <figure class="myphoto"><img src="${userPhoto}" alt="poza ta"></figure>
    ${sections}
    <button id="save-btn">💾 Salvează în jurnal</button>
  </div>`;
}
