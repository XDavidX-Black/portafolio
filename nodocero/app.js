
"use strict";
/* NODOCERO /nodocero/ - links + panel privado (NIP). */
const STORAGE_KEY = "nodocero.links.v1";
const PANEL_HASH = "5430ce55f0f5ef99cbf064d29c90928e7dc81dc7c361554f5c352b6f1a7036eb";
const UNLOCK_KEY = "nodocero.panel.unlocked.v1";

const DEFAULTS = [
  { id:"youtube",   name:"YouTube",   url:"https://www.youtube.com/@SOMOSNODOCERO", desc:"@SOMOSNODOCERO · Videos y episodios", accent:"#ff3434", active:true },
  { id:"kick",      name:"Kick",      url:"https://kick.com/nodocero", desc:"kick.com/nodocero · Directos", accent:"#53e2a1", active:true },
  { id:"facebook",  name:"Facebook",  url:"https://www.facebook.com/nodocero", desc:"NODOCERO · Comunidad y novedades", accent:"#e8e8f0", active:true },
  { id:"instagram", name:"Instagram", url:"https://www.instagram.com/somosnodocero", desc:"@somosnodocero · Clips y detrás de cámaras", accent:"#f18bd0", active:true },
  { id:"tiktok",    name:"TikTok",    url:"https://www.tiktok.com/@somosnodocero", desc:"@somosnodocero · Momentos y clips", accent:"#d8d8e4", active:true },
  { id:"discord",   name:"Discord",   url:"", desc:"Comunidad en Discord", accent:"#8b8cff", active:false }
];

const ICONS = {
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
  kick: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 2h7v7l4-7h7l-5.5 9L22 22h-7l-4-7v7H4z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.5 1.6-1.5h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm5 2.3a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.8-3a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 5.5a5.8 5.8 0 0 1-3.5-3.2A6.5 6.5 0 0 1 15.7 1h-3.8v14.2a3.1 3.1 0 1 1-2.2-3V8.3a7 7 0 1 0 6 6.9V8a9.5 9.5 0 0 0 5.3 1.6V5.8a5.7 5.7 0 0 1-1.4-.3Z"/></svg>',
  discord: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.3 5.3a16 16 0 0 0-4-1.2l-.5 1a15 15 0 0 0-5.6 0l-.5-1a16 16 0 0 0-4 1.2C2.2 9 1.5 12.6 1.9 16.2a16 16 0 0 0 4.8 2.4l1-1.6a10 10 0 0 1-1.6-.8l.4-.3a11.3 11.3 0 0 0 10.8 0l.4.3c-.5.3-1 .6-1.6.8l1 1.6a16 16 0 0 0 4.8-2.4c.5-4.2-.8-7.8-2.6-10.9zM8.6 14.2c-.9 0-1.7-.9-1.7-2s.8-2 1.7-2 1.7.9 1.7 2-.8 2-1.7 2zm6.8 0c-.9 0-1.7-.9-1.7-2s.8-2 1.7-2 1.7.9 1.7 2-.8 2-1.7 2z"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.5 3h3l-6.6 7.6L21.7 21h-5.9l-4.6-6.1L5.9 21H3l7.1-8.1L2.7 3h6l4.2 5.5L17.5 3zm-1 16h1.6L7.6 4.7H5.9L16.5 19z"/></svg>',
  twitch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3h17v10l-5 5h-4l-2.5 2.5V18H4V3zm2 2v11h4v2l2-2h3.5L19 12.2V5H6zm4 2h2v5h-2V7zm5 0h2v5h-2V7z"/></svg>',
  web: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18Zm-9 9h18M12 3c2.7 2.7 4 5.7 4 9s-1.3 6.3-4 9c-2.7-2.7-4-5.7-4-9s1.3-6.3 4-9Z"/></svg>'
};

const readyUrl = (url) => {
  const v = (url || "").trim();
  return /^https?:\/\//i.test(v) && !/\[|PEGAR|ejemplo\.com/i.test(v);
};
const uid = () => "id-" + Math.random().toString(36).slice(2, 9);
const esc = (s) => String(s ?? "");

function cleanList(value) {
  if (!Array.isArray(value) || !value.length) return null;
  return value.filter((x) => x && typeof x === "object").map((x, i) => {
    const name = esc(x.name || "Enlace");
    const id = esc(x.id || name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "link-" + i);
    const accent = /^#[0-9a-f]{3,8}$/i.test(x.accent || x.color || "") ? (x.accent || x.color) : "#53e2a1";
    return { id, name, url: esc(x.url || ""), desc: esc(x.desc || ""), accent, active: x.active !== false };
  });
}
function published() { return cleanList(window.NODOCERO_LINKS) || cleanList(DEFAULTS) || []; }
function load() {
  try { const local = cleanList(JSON.parse(localStorage.getItem(STORAGE_KEY))); if (local) return local; } catch {}
  return published();
}
let links = load();

function saveLocal(msg) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(links)); say(msg || "Cambios guardados en este navegador."); }
  catch { say("No se pudo guardar en este navegador. Descarga links-config.js."); }
}

function renderPublic() {
  const nav = document.getElementById("links");
  nav.replaceChildren();
  const visible = links.filter((l) => l.active && readyUrl(l.url));
  visible.forEach((item) => {
    const a = document.createElement("a");
    a.className = "link";
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.setProperty("--accent", item.accent || "#53e2a1");

    const icon = document.createElement("span");
    icon.className = "icon";
    const key = (item.id || item.name || "").toLowerCase().trim();
    icon.innerHTML = ICONS[key] || ICONS.web;

    const copy = document.createElement("span");
    copy.className = "copy";
    const strong = document.createElement("strong");
    strong.textContent = item.name;
    const small = document.createElement("small");
    small.textContent = item.desc || "";
    copy.append(strong, small);

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "→";
    arrow.setAttribute("aria-hidden", "true");

    a.append(icon, copy, arrow);
    nav.append(a);
  });
  if (!visible.length) {
    const p = document.createElement("p");
    p.style.color = "#b8b9c6";
    p.style.fontFamily = "'IBM Plex Mono',monospace";
    p.style.padding = "10px 0";
    p.textContent = "No hay enlaces visibles aún. Abre el panel de enlaces para configurarlos.";
    nav.append(p);
  }
}

/* ---------- Panel ---------- */
const panel = document.getElementById("control-center");
const toggle = document.getElementById("cc-toggle");
const closeBtn = document.getElementById("cc-close");
const cards = document.getElementById("cc-cards");
const statusEl = document.getElementById("cc-status");
const search = document.getElementById("cc-search");
const filter = document.getElementById("cc-filter");
const gate = document.getElementById("pin-gate");
const pinForm = document.getElementById("pin-form");
const pinInput = document.getElementById("pin-input");
const pinError = document.getElementById("pin-error");
const pinCancel = document.getElementById("pin-cancel");

function say(msg) { statusEl.textContent = msg || ""; }
function updateMetrics() {
  document.getElementById("m-total").textContent = String(links.length);
  const visible = links.filter((l) => l.active && readyUrl(l.url)).length;
  document.getElementById("m-visible").textContent = String(visible);
  document.getElementById("m-hidden").textContent = String(links.length - visible);
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  if (globalThis.crypto && crypto.subtle && crypto.subtle.digest) {
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function rrot(n, x) { return (x >>> n) | (x << (32 - n)); }
  const K = new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
  const l = data.length * 8; const withOne = data.length + 1; const k = (withOne % 64 <= 56 ? 56 - (withOne % 64) : 120 - (withOne % 64));
  const total = withOne + k + 8; const m = new Uint8Array(total); m.set(data); m[data.length] = 0x80;
  const view = new DataView(m.buffer); view.setUint32(total - 4, l >>> 0, false); view.setUint32(total - 8, Math.floor(l / 4294967296), false);
  let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  const w = new Uint32Array(64);
  for (let i = 0; i < total; i += 64) {
    for (let j = 0; j < 16; j++) w[j] = view.getUint32(i + j * 4, false);
    for (let j = 16; j < 64; j++) { const s0 = rrot(7,w[j-15]) ^ rrot(18,w[j-15]) ^ (w[j-15]>>>3); const s1 = rrot(17,w[j-2]) ^ rrot(19,w[j-2]) ^ (w[j-2]>>>10); w[j] = (w[j-16] + s0 + w[j-7] + s1) >>> 0; }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for (let j = 0; j < 64; j++) { const S1=rrot(6,e)^rrot(11,e)^rrot(25,e); const ch=(e&f)^(~e&g); const t1=(h+S1+ch+K[j]+w[j])>>>0; const S0=rrot(2,a)^rrot(13,a)^rrot(22,a); const maj=(a&b)^(a&c)^(b&c); const t2=(S0+maj)>>>0; h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0; }
    h0=(h0+a)>>>0; h1=(h1+b)>>>0; h2=(h2+c)>>>0; h3=(h3+d)>>>0; h4=(h4+e)>>>0; h5=(h5+f)>>>0; h6=(h6+g)>>>0; h7=(h7+h)>>>0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map((n)=>n.toString(16).padStart(8,"0")).join("");
}
function unlockedAny() { try { return sessionStorage.getItem(UNLOCK_KEY) === "1" || localStorage.getItem(UNLOCK_KEY) === "1"; } catch { return false; } }
function setUnlocked(v) { try { if (v) { sessionStorage.setItem(UNLOCK_KEY,"1"); localStorage.setItem(UNLOCK_KEY,"1"); } else { sessionStorage.removeItem(UNLOCK_KEY); localStorage.removeItem(UNLOCK_KEY); } } catch {} }
function showGate(show) {
  gate.hidden = !show;
  if (show) { panel.hidden = true; toggle.setAttribute("aria-expanded","false"); pinError.textContent=""; pinInput.value=""; gate.scrollIntoView({behavior:"smooth",block:"start"}); setTimeout(()=>pinInput.focus({preventScroll:true}),60); }
}
function revealToggle() { toggle.hidden = false; }
function openPanel(open) {
  if (open && !unlockedAny()) { showGate(true); return; }
  gate.hidden = true; panel.hidden = !open; toggle.setAttribute("aria-expanded", String(open));
  if (open) { revealToggle(); panel.scrollIntoView({behavior:"smooth",block:"start"}); closeBtn.focus({preventScroll:true}); }
}

function field(label, input) {
  const wrap = document.createElement("label"); wrap.className = "field";
  const span = document.createElement("span"); span.textContent = label;
  input.classList.add("cc-input"); wrap.append(span, input); return wrap;
}
function textInput(value, placeholder, key) { const i = document.createElement("input"); i.type="text"; i.value=value||""; i.placeholder=placeholder||""; i.dataset.key=key; return i; }

function renderPanel() {
  const q = (search.value || "").toLowerCase().trim();
  const f = filter.value;
  cards.replaceChildren();
  links.forEach((item, index) => {
    const visible = item.active && readyUrl(item.url);
    if (f === "visible" && !visible) return;
    if (f === "hidden" && visible) return;
    const hay = (item.name + " " + item.desc + " " + item.url).toLowerCase();
    if (q && !hay.includes(q)) return;

    const card = document.createElement("article");
    card.className = "cc-card"; card.style.setProperty("--accent", item.accent || "#53e2a1"); card.dataset.index = String(index);

    const top = document.createElement("div"); top.className = "cc-card-top";
    const h = document.createElement("h3"); h.textContent = item.name || "Sin nombre";
    const vis = document.createElement("label"); vis.className = "cc-vis";
    const cb = document.createElement("input"); cb.type="checkbox"; cb.checked = !!item.active; cb.dataset.key = "active";
    vis.append(cb, document.createTextNode(item.active ? " Visible" : " Oculta"));
    top.append(h, vis);

    const nameI = textInput(item.name, "Nombre", "name");
    const urlI = textInput(item.url, "https://...", "url"); urlI.type = "url";
    const descI = textInput(item.desc, "Descripción", "desc");
    const colorI = document.createElement("input"); colorI.type = "color"; colorI.value = /^#[0-9a-f]{6}$/i.test(item.accent) ? item.accent : "#53e2a1"; colorI.dataset.key = "accent";

    const row2 = document.createElement("div"); row2.className = "cc-row2";
    const idI = textInput(item.id, "id (youtube/kick/...)", "id");
    row2.append(field("ID/icono (youtube, kick, facebook, instagram, tiktok, discord, x, twitch, web)", idI), field("Color", colorI));

    const actions = document.createElement("div"); actions.className = "cc-card-actions";
    [["up","↑","Subir"],["down","↓","Bajar"],["del","Eliminar","Eliminar"]].forEach(([act, txt, label]) => {
      const b = document.createElement("button"); b.type="button"; b.dataset.action=act; b.textContent=txt; b.title=label; if (act==="del") b.className="del"; actions.append(b);
    });

    card.append(top, field("Nombre", nameI), field("Enlace HTTPS", urlI), field("Descripción", descI), row2, actions);
    cards.append(card);
  });
  updateMetrics();
}

function commit(msg) { renderPublic(); renderPanel(); saveLocal(msg); }

cards.addEventListener("input", (e) => {
  const t = e.target; const key = t.dataset.key; if (!key) return;
  const card = t.closest(".cc-card"); if (!card) return;
  const i = Number(card.dataset.index);
  if (key === "active") links[i].active = t.checked; else links[i][key] = t.value;
  if (key === "accent") card.style.setProperty("--accent", t.value);
  if (key === "name") card.querySelector("h3").textContent = t.value || "Sin nombre";
  if (key === "active") card.querySelector(".cc-vis").lastChild.textContent = t.checked ? " Visible" : " Oculta";
  updateMetrics(); renderPublic();
  clearTimeout(cards._t); cards._t = setTimeout(() => saveLocal("Cambios guardados en este navegador."), 400);
});
cards.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]"); if (!btn) return;
  const i = Number(btn.closest(".cc-card").dataset.index); const a = btn.dataset.action;
  if (a === "up" && i > 0) { [links[i-1], links[i]] = [links[i], links[i-1]]; commit("Orden actualizado."); }
  else if (a === "down" && i < links.length - 1) { [links[i+1], links[i]] = [links[i], links[i+1]]; commit("Orden actualizado."); }
  else if (a === "del") { links.splice(i, 1); commit("Red eliminada."); }
});
search.addEventListener("input", renderPanel);
filter.addEventListener("change", renderPanel);

document.getElementById("cc-add").addEventListener("click", () => {
  links.push({ id:"web", name:"Nueva red", url:"", desc:"", accent:"#53e2a1", active:false });
  commit("Nueva red agregada.");
  const last = cards.querySelector(".cc-card:last-child input[data-key='name']"); if (last) last.focus();
});

function validUrl(u) { return !u || /^https:\/\//i.test(u.trim()); }
function validate() { for (const l of links) { if (!l.name.trim()) { say("Falta nombre en una red."); return false; } if (l.url && !validUrl(l.url)) { say("URL inválida en " + l.name + ". Usa https://"); return false; } } return true; }

document.getElementById("cc-save").addEventListener("click", () => { if (validate()) saveLocal("Cambios guardados en este navegador."); });
function download(text, name, type) { const blob = new Blob([text], { type }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
document.getElementById("cc-download").addEventListener("click", () => {
  if (!validate()) return;
  const header = "/* Configuración publicada de enlaces de NODOCERO.\\n   Edita desde /nodocero/?panel=1 y descarga este archivo para publicarlo. */\\n";
  const body = "window.NODOCERO_LINKS = " + JSON.stringify(links, null, 2) + ";\\n";
  download(header + body, "links-config.js", "text/javascript;charset=utf-8");
  say("Descargado links-config.js. Súbelo a la carpeta nodocero/ del repo para publicarlo.");
});
document.getElementById("cc-backup").addEventListener("click", () => { download(JSON.stringify(links, null, 2), "NodoCero_redes_respaldo.json", "application/json"); say("Respaldo exportado."); });
const fileInput = document.getElementById("cc-file");
document.getElementById("cc-import").addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", async () => {
  const f = fileInput.files && fileInput.files[0]; if (!f) return;
  try { const data = cleanList(JSON.parse(await f.text())); if (!data) throw new Error("formato"); links = data; commit("Respaldo importado. Revisa y descarga links-config.js para publicar."); }
  catch { say("No se pudo importar: archivo JSON inválido."); }
  fileInput.value = "";
});
document.getElementById("cc-reset").addEventListener("click", () => {
  if (!confirm("¿Restaurar la configuración original publicada?")) return;
  links = published(); try { localStorage.removeItem(STORAGE_KEY); } catch {}
  renderPublic(); renderPanel(); say("Restaurado a la configuración original.");
});

toggle.addEventListener("click", () => openPanel(panel.hidden));
closeBtn.addEventListener("click", () => openPanel(false));
pinForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const value = pinInput.value; if (!value) { pinError.textContent = "Ingresa tu NIP."; return; }
  const hash = await sha256Hex(value);
  if (hash === PANEL_HASH) { setUnlocked(true); pinError.textContent = ""; showGate(false); openPanel(true); }
  else { pinError.textContent = "NIP incorrecto."; pinInput.focus(); pinInput.select(); }
});
pinCancel.addEventListener("click", () => {
  showGate(false); pinError.textContent = ""; pinInput.value = "";
  if (location.search.includes("panel=1")) { const url = new URL(location.href); url.searchParams.delete("panel"); history.replaceState({}, "", url.pathname + url.hash); }
});

renderPublic(); renderPanel();
if (unlockedAny()) revealToggle();
if (new URLSearchParams(location.search).get("panel") === "1") openPanel(true);
