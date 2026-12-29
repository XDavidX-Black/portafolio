
"use strict";
/* DavidVerse /davidverse/ - render V20 tiles + panel de control (V23) integrado. */
const STORAGE_KEY = "davidverse.links.v2";

const DEFAULTS = [
  { id:"kick",      name:"Kick",      url:"https://kick.com/l-david-verse-l", desc:"Directos y gaming",        icon:"K", color:"#75ff45", active:true,  featured:true },
  { id:"youtube",   name:"YouTube",   url:"https://www.youtube.com/@David-Verse-0", desc:"Videos y aventuras", icon:"▶", color:"#ff4767", active:true,  featured:false },
  { id:"instagram", name:"Instagram", url:"https://www.instagram.com/david_verse_0?dmpr=OGt1MzI4NGZ3Z3p4", desc:"Fotos, historias y reels", icon:"◎", color:"#f58bd6", active:true, featured:false },
  { id:"tiktok",    name:"TikTok",    url:"https://www.tiktok.com/@davidverse_official", desc:"Clips y momentos", icon:"♪", color:"#75eaff", active:true, featured:false },
  { id:"facebook",  name:"Facebook",  url:"", desc:"Comunidad y novedades",     icon:"f", color:"#4285ff", active:false, featured:false },
  { id:"discord",   name:"Discord",   url:"", desc:"Servidor de la comunidad",  icon:"◈", color:"#8b8cff", active:false, featured:false },
  { id:"twitch",    name:"Twitch",    url:"", desc:"Streams en Twitch",         icon:"▣", color:"#a970ff", active:false, featured:false },
  { id:"x",         name:"X",         url:"", desc:"Noticias y actualizaciones",icon:"X", color:"#eeeeee", active:false, featured:false },
  { id:"steam",     name:"Steam",     url:"", desc:"Perfil de gaming",          icon:"◉", color:"#66aaff", active:false, featured:false }
];

const SOCIAL_ICONS = {
  kick: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M3 3h7v7h3V7h3V3h6v7h-4v4h4v7h-7v-4h-3v-3h-2v7H3z"/></svg>',
  youtube: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M4 4h16v2h3v12h-3v2H4v-2H1V6h3z"/><path fill="#090b12" d="M9 7h3v2h3v2h3v2h-3v2h-3v2H9z"/></svg>',
  instagram: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="16.5" y="5.5" width="2" height="2" fill="currentColor"/></svg>',
  tiktok: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M14 3h3c.2 2 1.4 3.3 3.5 3.6V10a8 8 0 0 1-3.5-.9v6.2A5.5 5.5 0 1 1 11.5 9.8c.4 0 .7 0 1.1.1v3.2a2.3 2.3 0 1 0 1.4 2.1V3z"/></svg>',
  facebook: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.8-.1-1.7-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.5H7v3.1h2.7V21h3.8z"/></svg>',
  discord: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="currentColor" d="M19.3 5.3a16 16 0 0 0-4-1.2l-.5 1a15 15 0 0 0-5.6 0l-.5-1a16 16 0 0 0-4 1.2C2.2 9 1.5 12.6 1.9 16.2a16 16 0 0 0 4.8 2.4l1-1.6a10 10 0 0 1-1.6-.8l.4-.3a11.3 11.3 0 0 0 10.8 0l.4.3c-.5.3-1 .6-1.6.8l1 1.6a16 16 0 0 0 4.8-2.4c.5-4.2-.8-7.8-2.6-10.9zM8.6 14.2c-.9 0-1.7-.9-1.7-2s.8-2 1.7-2 1.7.9 1.7 2-.8 2-1.7 2zm6.8 0c-.9 0-1.7-.9-1.7-2s.8-2 1.7-2 1.7.9 1.7 2-.8 2-1.7 2z"/></svg>',
  x: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="currentColor" d="M17.5 3h3l-6.6 7.6L21.7 21h-5.9l-4.6-6.1L5.9 21H3l7.1-8.1L2.7 3h6l4.2 5.5L17.5 3zm-1 16h1.6L7.6 4.7H5.9L16.5 19z"/></svg>',
  twitch: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="currentColor" d="M4 3h17v10l-5 5h-4l-2.5 2.5V18H4V3zm2 2v11h4v2l2-2h3.5L19 12.2V5H6zm4 2h2v5h-2V7zm5 0h2v5h-2V7z"/></svg>',
  steam: '<svg class="arcade-social" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="8" r="1.5" fill="currentColor"/><path fill="currentColor" d="M2 14.5a3 3 0 1 0 2.1 5.1L9 17.4a3 3 0 0 0 3-3l.1-.1-2.3-2.3A3 3 0 0 0 6.4 15l-2.3 2.2a3 3 0 0 0-2.1-2.7z"/></svg>'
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
    const name = esc(x.name || x.title || "Enlace");
    const id = esc(x.id || name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "link-" + i);
    const icon = esc(x.icon || name.slice(0, 1).toUpperCase() || "↗");
    const color = /^#[0-9a-f]{6}$/i.test(x.color || "") ? x.color : "#75eaff";
    const active = typeof x.active === "boolean" ? x.active : readyUrl(x.url);
    return { id, name, url: esc(x.url || ""), desc: esc(x.desc || ""), icon, color, active, featured: Boolean(x.featured || x.primary) };
  });
}

function published() {
  const fromWindow = cleanList(window.DAVIDVERSE_LINKS);
  if (fromWindow) return fromWindow;
  return cleanList(DEFAULTS) || [];
}

function load() {
  try {
    const local = cleanList(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    if (local) return local;
  } catch {}
  return published();
}

let links = load();

function saveLocal(msg) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(links)); say(msg || "Cambios guardados en este navegador."); }
  catch { say("No se pudo guardar en este navegador. Descarga links-config.js."); }
}

function iconFor(item) {
  const key = (item.id || item.name || "").toLowerCase().trim();
  if (SOCIAL_ICONS[key]) return SOCIAL_ICONS[key];
  // fallback: text glyph from icon field
  const g = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  return null; // handled separately
}

/* ===== Reacciones al hacer clic (burst + sonido retro) ===== */
function playRetro() {
  const sfx = window.DV_SFX;
  if (sfx && typeof sfx.play === "function") {
    sfx.play([523, 784, 1047], 0.055, 0.07);
  }
}
function pixelBurst(x, y, color) {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.createElement("div");
  root.className = "pixel-burst";
  root.style.left = x + "px";
  root.style.top = y + "px";
  const colors = [color || "#75eaff", "#ffffff", color || "#75eaff", "#ffe34d"];
  const count = 14;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4);
    const dist = 18 + Math.random() * 34;
    p.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    p.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    p.style.setProperty("--c", colors[i % colors.length]);
    p.style.animationDelay = (Math.random() * 0.05) + "s";
    root.appendChild(p);
  }
  document.body.appendChild(root);
  setTimeout(() => root.remove(), 800);
}

function renderPublic() {
  const nav = document.getElementById("redes");
  nav.replaceChildren();
  const visible = links.filter((l) => l.active && readyUrl(l.url));
  visible.forEach((item) => {
    const a = document.createElement("a");
    a.className = "link" + (item.featured ? " is-featured" : "");
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.setProperty("--accent", item.color || "#75eaff");

    const icon = document.createElement("span");
    icon.className = "icon";
    icon.setAttribute("aria-hidden", "true");
    const svg = SOCIAL_ICONS[(item.id || item.name || "").toLowerCase().trim()];
    if (svg) icon.innerHTML = svg;
    else icon.textContent = (item.icon || item.name || "?").slice(0, 2);

    const copy = document.createElement("span");
    copy.className = "copy";
    const strong = document.createElement("strong");
    strong.textContent = item.name;
    const small = document.createElement("small");
    small.textContent = item.desc || "";
    copy.append(strong, small);

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "\u2192";

    a.append(icon, copy, arrow);
    a.addEventListener("click", (e) => {
      playRetro();
      const rect = a.getBoundingClientRect();
      const x = (e && typeof e.clientX === "number" && e.clientX) ? e.clientX : (rect.left + rect.width / 2);
      const y = (e && typeof e.clientY === "number" && e.clientY) ? e.clientY : (rect.top + rect.height / 2);
      pixelBurst(x, y, item.color || "#75eaff");
    });

    nav.append(a);
  });

  if (!visible.length) {
    const empty = document.createElement("p");
    empty.style.color = "#9aacc3";
    empty.style.padding = "10px 0";
    empty.textContent = "No hay enlaces visibles aún. Abre el panel de enlaces para configurarlos.";
    nav.append(empty);
  }
}

/* ---------- Panel de control (protegido por NIP) ---------- */
const PANEL_HASH = "5430ce55f0f5ef99cbf064d29c90928e7dc81dc7c361554f5c352b6f1a7036eb";
const UNLOCK_KEY = "davidverse.panel.unlocked.v1";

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
  // Fallback (non-secure context): small SHA-256
  function rrot(n, x) { return (x >>> n) | (x << (32 - n)); }
  const K = new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
  const l = data.length * 8;
  const withOne = data.length + 1;
  const k = (withOne % 64 <= 56 ? 56 - (withOne % 64) : 120 - (withOne % 64));
  const total = withOne + k + 8;
  const m = new Uint8Array(total);
  m.set(data);
  m[data.length] = 0x80;
  const view = new DataView(m.buffer);
  view.setUint32(total - 4, l >>> 0, false);
  view.setUint32(total - 8, Math.floor(l / 4294967296), false);
  let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  const w = new Uint32Array(64);
  for (let i = 0; i < total; i += 64) {
    for (let j = 0; j < 16; j++) w[j] = view.getUint32(i + j * 4, false);
    for (let j = 16; j < 64; j++) {
      const s0 = rrot(7,w[j-15]) ^ rrot(18,w[j-15]) ^ (w[j-15]>>>3);
      const s1 = rrot(17,w[j-2]) ^ rrot(19,w[j-2]) ^ (w[j-2]>>>10);
      w[j] = (w[j-16] + s0 + w[j-7] + s1) >>> 0;
    }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for (let j = 0; j < 64; j++) {
      const S1 = rrot(6,e) ^ rrot(11,e) ^ rrot(25,e);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
      const S0 = rrot(2,a) ^ rrot(13,a) ^ rrot(22,a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    h0=(h0+a)>>>0; h1=(h1+b)>>>0; h2=(h2+c)>>>0; h3=(h3+d)>>>0; h4=(h4+e)>>>0; h5=(h5+f)>>>0; h6=(h6+g)>>>0; h7=(h7+h)>>>0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map((n)=>n.toString(16).padStart(8,"0")).join("");
}

function isUnlocked() {
  try { return sessionStorage.getItem(UNLOCK_KEY) === "1"; } catch { return false; }
}
function setUnlocked(v) {
  try {
    if (v) { sessionStorage.setItem(UNLOCK_KEY, "1"); localStorage.setItem(UNLOCK_KEY, "1"); }
    else { sessionStorage.removeItem(UNLOCK_KEY); localStorage.removeItem(UNLOCK_KEY); }
  } catch {}
}
function unlockedAny() {
  if (isUnlocked()) return true;
  try { return localStorage.getItem(UNLOCK_KEY) === "1"; } catch { return false; }
}

function showGate(show) {
  gate.hidden = !show;
  if (show) {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    pinError.textContent = "";
    pinInput.value = "";
    gate.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => pinInput.focus({ preventScroll: true }), 60);
  }
}

function revealToggle() {
  toggle.hidden = false;
}

function openPanel(open) {
  if (open && !unlockedAny()) { showGate(true); return; }
  gate.hidden = true;
  panel.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  if (open) { revealToggle(); panel.scrollIntoView({ behavior: "smooth", block: "start" }); closeBtn.focus({ preventScroll: true }); }
}

function field(label, input) {
  const wrap = document.createElement("label");
  wrap.className = "cc-field";
  const span = document.createElement("span");
  span.textContent = label;
  input.classList.add("cc-input");
  wrap.append(span, input);
  return wrap;
}
function textInput(value, placeholder, key) {
  const i = document.createElement("input");
  i.type = "text"; i.value = value || ""; i.placeholder = placeholder || ""; i.dataset.key = key;
  return i;
}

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
    card.className = "cc-card";
    card.style.setProperty("--accent", item.color || "#67e8f9");
    card.dataset.index = String(index);

    const top = document.createElement("div");
    top.className = "cc-card-top";
    const h = document.createElement("h3");
    h.textContent = item.name || "Sin nombre";
    const vis = document.createElement("label");
    vis.className = "cc-vis";
    const cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = !!item.active; cb.dataset.key = "active";
    vis.append(cb, document.createTextNode(item.active ? " Visible" : " Oculta"));
    top.append(h, vis);

    const nameI = textInput(item.name, "Nombre", "name");
    const urlI = textInput(item.url, "https://...", "url"); urlI.type = "url";
    const descI = textInput(item.desc, "Descripción", "desc");
    const iconI = textInput(item.icon, "K / ▶ / ◎", "icon"); iconI.maxLength = 4;
    const colorI = document.createElement("input"); colorI.type = "color"; colorI.value = /^#[0-9a-f]{6}$/i.test(item.color) ? item.color : "#67e8f9"; colorI.dataset.key = "color";

    const row2 = document.createElement("div");
    row2.className = "cc-row2";
    row2.append(field("Icono / símbolo", iconI), field("Color", colorI));

    const actions = document.createElement("div");
    actions.className = "cc-card-actions";
    [["up","↑","Subir"],["down","↓","Bajar"],["del","Eliminar","Eliminar"]].forEach(([act, txt, label]) => {
      const b = document.createElement("button");
      b.type = "button"; b.dataset.action = act; b.textContent = txt; b.title = label;
      if (act === "del") b.className = "del";
      actions.append(b);
    });

    card.append(top, field("Nombre", nameI), field("Enlace HTTPS", urlI), field("Descripción", descI), row2, actions);
    cards.append(card);
  });
  updateMetrics();
}

function commit(msg) { renderPublic(); renderPanel(); saveLocal(msg); }

cards.addEventListener("input", (e) => {
  const t = e.target;
  const key = t.dataset.key;
  if (!key) return;
  const card = t.closest(".cc-card");
  if (!card) return;
  const i = Number(card.dataset.index);
  if (key === "active") { links[i].active = t.checked; }
  else { links[i][key] = t.value; }
  // live visual updates
  if (key === "color") card.style.setProperty("--accent", t.value);
  if (key === "name") card.querySelector("h3").textContent = t.value || "Sin nombre";
  if (key === "active") card.querySelector(".cc-vis").lastChild.textContent = t.checked ? " Visible" : " Oculta";
  updateMetrics();
  renderPublic();
  // debounce-save
  clearTimeout(cards._t); cards._t = setTimeout(() => saveLocal("Cambios guardados en este navegador."), 400);
});

cards.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const card = btn.closest(".cc-card");
  const i = Number(card.dataset.index);
  const a = btn.dataset.action;
  if (a === "up" && i > 0) { [links[i-1], links[i]] = [links[i], links[i-1]]; commit("Orden actualizado."); }
  else if (a === "down" && i < links.length - 1) { [links[i+1], links[i]] = [links[i], links[i+1]]; commit("Orden actualizado."); }
  else if (a === "del") { links.splice(i, 1); commit("Red eliminada."); }
});

search.addEventListener("input", renderPanel);
filter.addEventListener("change", renderPanel);

document.getElementById("cc-add").addEventListener("click", () => {
  links.push({ id: uid(), name: "Nueva red", url: "", desc: "", icon: "↗", color: "#67e8f9", active: false, featured: false });
  commit("Nueva red agregada.");
  // focus last name
  const last = cards.querySelector(".cc-card:last-child input[data-key='name']");
  if (last) last.focus();
});

function validUrl(u) { return !u || /^https:\/\//i.test(u.trim()); }
function validate() {
  for (const l of links) {
    if (!l.name.trim()) { say("Falta nombre en una red."); return false; }
    if (l.url && !validUrl(l.url)) { say("URL inválida en " + l.name + ". Usa https://"); return false; }
  }
  return true;
}

document.getElementById("cc-save").addEventListener("click", () => { if (validate()) saveLocal("Cambios guardados en este navegador."); });

function download(text, name, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.getElementById("cc-download").addEventListener("click", () => {
  if (!validate()) return;
  const header = "/* Configuración publicada de enlaces de DavidVerse.\\n   Edita desde /davidverse/?panel=1 y descarga este archivo para publicarlo. */\\n";
  const body = "window.DAVIDVERSE_LINKS = " + JSON.stringify(links, null, 2) + ";\\n";
  download(header + body, "links-config.js", "text/javascript;charset=utf-8");
  say("Descargado links-config.js. Súbelo a la carpeta davidverse/ del repo para publicarlo.");
});

document.getElementById("cc-backup").addEventListener("click", () => {
  download(JSON.stringify(links, null, 2), "DavidVerse_redes_respaldo.json", "application/json");
  say("Respaldo exportado.");
});

const fileInput = document.getElementById("cc-file");
document.getElementById("cc-import").addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", async () => {
  const f = fileInput.files && fileInput.files[0];
  if (!f) return;
  try {
    const data = cleanList(JSON.parse(await f.text()));
    if (!data) throw new Error("formato");
    links = data;
    commit("Respaldo importado. Revisa y descarga links-config.js para publicar.");
  } catch {
    say("No se pudo importar: archivo JSON inválido.");
  }
  fileInput.value = "";
});

document.getElementById("cc-reset").addEventListener("click", () => {
  if (!confirm("¿Restaurar la configuración original publicada?")) return;
  links = published();
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  renderPublic(); renderPanel();
  say("Restaurado a la configuración original.");
});

toggle.addEventListener("click", () => openPanel(panel.hidden));
closeBtn.addEventListener("click", () => openPanel(false));

pinForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const value = pinInput.value;
  if (!value) { pinError.textContent = "Ingresa tu NIP."; return; }
  const hash = await sha256Hex(value);
  if (hash === PANEL_HASH) {
    setUnlocked(true);
    pinError.textContent = "";
    showGate(false);
    openPanel(true);
  } else {
    pinError.textContent = "NIP incorrecto.";
    pinInput.focus();
    pinInput.select();
  }
});

pinCancel.addEventListener("click", () => {
  showGate(false);
  pinError.textContent = "";
  pinInput.value = "";
  if (location.search.includes("panel=1")) {
    const url = new URL(location.href);
    url.searchParams.delete("panel");
    history.replaceState({}, "", url.pathname + url.hash);
  }
});

/* ---------- init ---------- */
renderPublic();
renderPanel();
if (unlockedAny()) revealToggle();
if (new URLSearchParams(location.search).get("panel") === "1") openPanel(true);
