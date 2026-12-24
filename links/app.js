"use strict";

/* ============================================================
   DAVIDVERSE · ENLACES
   - La configuración publicada vive en ./links-config.js
   - El «Panel de enlaces» permite editarla sin tocar código:
     guarda en este navegador y descarga links-config.js listo
     para subir a la carpeta links/ de GitHub Pages.
   ============================================================ */
const STORAGE_KEY = "davidverse.links.v1";

const DEFAULT_LINKS = [
  { id: "kick", title: "Ver directos en Kick", desc: "Kick · DavidVerse", url: "[PEGAR URL OFICIAL]", icon: "kick", primary: true },
  { id: "youtube", title: "Ver videos en YouTube", desc: "YouTube · @David-Verse-0", url: "https://www.youtube.com/@David-Verse-0", icon: "youtube" },
  { id: "facebook", title: "Seguir en Facebook", desc: "Facebook · DavidVerse", url: "[PEGAR URL OFICIAL]", icon: "facebook" }
];

const ICONS = {
  kick: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h6v4h4V3h5v7l-4 4 5 7h-6l-4-6H9v6H3V3zm6 4v6h3l3-3V7h-3v3H9V7z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6a22 22 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.4H8v3.1h2.5v8h3z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 3h3c.2 2.2 1.5 3.6 3.5 3.8v3a8.7 8.7 0 0 1-3.5-.9v6.6a5.6 5.6 0 1 1-5.6-5.6c.4 0 .8 0 1.1.1v3.1a2.6 2.6 0 1 0 1.5 2.4V3z"/></svg>',
  discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.3 5.3a16 16 0 0 0-4-1.2l-.5 1a15 15 0 0 0-5.6 0l-.5-1a16 16 0 0 0-4 1.2C2.2 9 1.5 12.6 1.9 16.2a16 16 0 0 0 4.8 2.4l1-1.6a10 10 0 0 1-1.6-.8l.4-.3a11.3 11.3 0 0 0 10.8 0l.4.3c-.5.3-1 .6-1.6.8l1 1.6a16 16 0 0 0 4.8-2.4c.5-4.2-.8-7.8-2.6-10.9zM8.6 14.2c-.9 0-1.7-.9-1.7-2s.8-2 1.7-2 1.7.9 1.7 2-.8 2-1.7 2zm6.8 0c-.9 0-1.7-.9-1.7-2s.8-2 1.7-2 1.7.9 1.7 2-.8 2-1.7 2z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 3h3l-6.6 7.6L21.7 21h-5.9l-4.6-6.1L5.9 21H3l7.1-8.1L2.7 3h6l4.2 5.5L17.5 3zm-1 16h1.6L7.6 4.7H5.9L16.5 19z"/></svg>',
  twitch: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h17v13l-5 5h-4l-3 3v-3H4V3zm3 3v10h4v3l3-3h3V6H7zm4 3h2v5h-2V9zm5 0h2v5h-2V9z"/></svg>',
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.7 4 5.7 4 9s-1.3 6.3-4 9c-2.7-2.7-4-5.7-4-9s1.3-6.3 4-9z"/></svg>'
};

const readyUrl = (url) => {
  const value = (url || "").trim();
  return /^https?:\/\//i.test(value) && !/\[|PEGAR|ejemplo\.com/i.test(value);
};

function cleanList(value) {
  if (!Array.isArray(value) || !value.length) return null;
  return value.filter((item) => item && typeof item === "object").map((item, i) => ({
    id: String(item.id || "link-" + i),
    title: String(item.title || "Enlace"),
    desc: String(item.desc || ""),
    url: String(item.url || ""),
    icon: Object.prototype.hasOwnProperty.call(ICONS, item.icon) ? item.icon : "web",
    primary: Boolean(item.primary)
  }));
}

function publishedLinks() {
  return cleanList(window.DAVIDVERSE_LINKS) ||
    DEFAULT_LINKS.map((item) => ({ ...item }));
}

function localLinks() {
  try {
    return cleanList(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return null;
  }
}

let links = localLinks() || publishedLinks();

/* ---------- Vista pública ---------- */
function renderPublic() {
  const list = document.getElementById("links");
  list.replaceChildren();
  let index = 0;

  for (const item of links) {
    if (!readyUrl(item.url)) continue; // oculta enlaces pendientes
    const link = document.createElement("a");
    link.className = "link-card" + (item.primary ? " primary" : "");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.setProperty("--delay", index++ * 45 + "ms");

    const icon = document.createElement("span");
    icon.className = "link-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = ICONS[item.icon] || ICONS.web;

    const text = document.createElement("span");
    text.className = "link-text";
    const name = document.createElement("span");
    name.className = "link-name";
    name.textContent = item.title;
    const desc = document.createElement("span");
    desc.className = "link-desc";
    desc.textContent = item.desc;
    text.append(name, desc);

    const arrow = document.createElement("span");
    arrow.className = "link-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    link.append(icon, text, arrow);
    list.append(link);
  }
}

/* ---------- Panel privado de edición ---------- */
const panel = document.getElementById("edit-panel");
const panelToggle = document.getElementById("panel-toggle");
const panelList = document.getElementById("panel-list");
const panelState = document.getElementById("panel-state");

function showPanel(open) {
  panel.hidden = !open;
  panelToggle.setAttribute("aria-expanded", String(open));
  if (open) {
    panel.querySelector(".panel-close").focus();
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    panelToggle.focus();
  }
}

function stateMessage(text) {
  panelState.textContent = text || "";
}

function updateBadge(index) {
  const item = panelList.querySelector(`[data-index="${index}"]`);
  if (!item) return;
  const badge = item.querySelector(".item-badge");
  const active = readyUrl(links[index].url);
  badge.textContent = active ? "ACTIVA · visible" : "PENDIENTE · oculta";
  badge.className = "item-badge " + (active ? "on" : "off");
}

function field(labelText, input, extraClass) {
  const wrap = document.createElement("div");
  wrap.className = "field" + (extraClass ? " " + extraClass : "");
  const label = document.createElement("label");
  label.textContent = labelText;
  const id = "f-" + Math.random().toString(36).slice(2, 9);
  input.id = id;
  label.htmlFor = id;
  wrap.append(label, input);
  return wrap;
}

function makeInput(type, value, attrs) {
  const input = document.createElement("input");
  input.type = type;
  input.value = value;
  for (const [key, val] of Object.entries(attrs || {})) input.setAttribute(key, val);
  return input;
}

function renderPanel() {
  panelList.replaceChildren();
  links.forEach((item, index) => {
    const box = document.createElement("div");
    box.className = "panel-item";
    box.dataset.index = String(index);

    const top = document.createElement("div");
    top.className = "panel-item-top";
    const badge = document.createElement("span");
    badge.className = "item-badge";
    top.append(badge);

    const tools = document.createElement("div");
    tools.className = "item-tools";
    const actions = [
      ["↑", "Subir enlace", "up"],
      ["↓", "Bajar enlace", "down"],
      ["✕", "Eliminar enlace", "del"]
    ];
    for (const [text, label, action] of actions) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = text;
      btn.setAttribute("aria-label", label + " " + item.title);
      btn.dataset.action = action;
      if (action === "del") btn.className = "del";
      tools.append(btn);
    }
    top.append(tools);

    const titleInput = makeInput("text", item.title, { "data-field": "title", maxlength: "80" });
    const descInput = makeInput("text", item.desc, { "data-field": "desc", maxlength: "100" });
    const urlInput = makeInput("url", item.url === "[PEGAR URL OFICIAL]" ? "" : item.url, {
      "data-field": "url", placeholder: "https://...", inputmode: "url"
    });
    const iconSelect = document.createElement("select");
    iconSelect.setAttribute("data-field", "icon");
    for (const name of Object.keys(ICONS)) {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      if (name === item.icon) opt.selected = true;
      iconSelect.append(opt);
    }
    const check = makeInput("checkbox", "", { "data-field": "primary" });
    check.checked = item.primary;
    const checkLabel = document.createElement("label");
    checkLabel.className = "field-check";
    checkLabel.append(check, document.createTextNode("Botón principal verde"));

    const row1 = document.createElement("div");
    row1.className = "field-row";
    row1.append(field("Nombre del enlace", titleInput), field("Descripción", descInput));

    const fields = document.createElement("div");
    fields.className = "panel-fields";
    fields.append(row1, field("URL oficial (vacío = oculto)", urlInput), field("Ícono", iconSelect), checkLabel);

    box.append(top, fields);
    panelList.append(box);
    updateBadge(index);
  });
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
    stateMessage("Guardado en este navegador · descarga links-config.js para publicarlo");
  } catch {
    stateMessage("No se pudo guardar localmente · descarga links-config.js");
  }
  renderPublic();
}

panelList.addEventListener("input", (event) => {
  const input = event.target;
  const fieldName = input.dataset.field;
  if (!fieldName) return;
  const box = input.closest(".panel-item");
  const index = Number(box.dataset.index);
  if (fieldName === "primary") {
    links.forEach((entry) => { entry.primary = false; });
    links[index].primary = input.checked;
    renderPanel();
  } else {
    links[index][fieldName] = input.value.trim();
  }
  persist();
  updateBadge(index);
});

panelList.addEventListener("change", (event) => {
  if (event.target.dataset.field === "icon") {
    const box = event.target.closest(".panel-item");
    links[Number(box.dataset.index)].icon = event.target.value;
    persist();
  }
});

panelList.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;
  const index = Number(btn.closest(".panel-item").dataset.index);
  const action = btn.dataset.action;
  if (action === "up" && index > 0) {
    [links[index - 1], links[index]] = [links[index], links[index - 1]];
    renderPanel(); persist();
  } else if (action === "down" && index < links.length - 1) {
    [links[index + 1], links[index]] = [links[index], links[index + 1]];
    renderPanel(); persist();
  } else if (action === "del") {
    links.splice(index, 1);
    renderPanel(); persist();
  }
});

document.getElementById("add-link").addEventListener("click", () => {
  links.push({
    id: "red-" + Date.now().toString(36),
    title: "Nueva red",
    desc: "DavidVerse",
    url: "",
    icon: "web",
    primary: false
  });
  renderPanel();
  persist();
  panelList.lastElementChild?.querySelector('[data-field="title"]')?.focus();
});

document.getElementById("download-config").addEventListener("click", () => {
  const header = "/* Configuración publicada de enlaces de DavidVerse */\n" +
    "window.DAVIDVERSE_LINKS = ";
  const blob = new Blob([header + JSON.stringify(links, null, 2) + ";\n"], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "links-config.js";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  stateMessage("Descargado links-config.js · súbelo a la carpeta links/ de GitHub");
});

document.getElementById("reset-links").addEventListener("click", () => {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  links = publishedLinks();
  renderPanel();
  renderPublic();
  stateMessage("Restablecido a la configuración publicada");
});

panelToggle.addEventListener("click", () => showPanel(panel.hidden));
document.getElementById("panel-close").addEventListener("click", () => showPanel(false));

/* ---------- Compartir / copiar ---------- */
async function copyUrl() {
  const url = location.href.split("?")[0];
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
      return true;
    }
    const field = document.createElement("textarea");
    field.value = url;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:-9999px";
    document.body.append(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    return ok;
  } catch {
    return false;
  }
}

let statusTimer;
function showStatus(message, manualUrl) {
  const el = document.getElementById("share-status");
  el.replaceChildren();
  if (manualUrl) {
    const label = document.createElement("span");
    label.textContent = "Copia el enlace: ";
    const field = document.createElement("input");
    field.type = "text";
    field.readOnly = true;
    field.value = manualUrl;
    field.className = "share-url";
    field.setAttribute("aria-label", "URL de DavidVerse");
    el.append(label, field);
    field.focus();
    field.select();
    return;
  }
  el.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { el.textContent = ""; }, 2600);
}

document.getElementById("share-button").addEventListener("click", async () => {
  const url = location.href.split("?")[0];
  const data = {
    title: "DavidVerse | Enlaces",
    text: "GAMING · TECH · VIAJES · VLOGS",
    url
  };
  if (navigator.share) {
    try {
      await navigator.share(data);
      showStatus("¡Compartido!");
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }
  if (await copyUrl()) {
    showStatus("¡Enlace copiado!");
  } else {
    showStatus("", url);
  }
});

renderPublic();
renderPanel();
if (new URLSearchParams(location.search).has("panel")) showPanel(true);
