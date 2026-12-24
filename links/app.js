"use strict";

/* ============================================================
   CONFIGURACIÓN ÚNICA DE ENLACES DE DAVIDVERSE
   - Reordena los bloques para cambiar el orden.
   - Agrega Instagram, TikTok, Discord u otras redes copiando un bloque.
   - Deja url vacío (o "[PEGAR URL OFICIAL]") para que la tarjeta
     se oculte automáticamente hasta que tengas el enlace real.
   - Usa únicamente enlaces de DavidVerse.
   ============================================================ */
const LINKS = [
  {
    id: "kick",
    title: "Ver directos en Kick",
    desc: "Kick · DavidVerse",
    url: "[PEGAR URL OFICIAL]",
    icon: "kick",
    primary: true
  },
  {
    id: "youtube",
    title: "Ver videos en YouTube",
    desc: "YouTube · @David-Verse-0",
    url: "https://www.youtube.com/@David-Verse-0",
    icon: "youtube"
  },
  {
    id: "facebook",
    title: "Seguir en Facebook",
    desc: "Facebook · DavidVerse",
    url: "[PEGAR URL OFICIAL]",
    icon: "facebook"
  }

  /* Ejemplos para añadir más adelante:
  ,
  {
    id: "instagram",
    title: "Seguir en Instagram",
    desc: "Instagram · DavidVerse",
    url: "https://www.instagram.com/tu_cuenta",
    icon: "instagram"
  },
  {
    id: "tiktok",
    title: "Ver en TikTok",
    desc: "TikTok · DavidVerse",
    url: "https://www.tiktok.com/@tu_cuenta",
    icon: "tiktok"
  },
  {
    id: "discord",
    title: "Entrar al Discord",
    desc: "Comunidad · DavidVerse",
    url: "https://discord.gg/tu_invitacion",
    icon: "discord"
  }
  */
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

function render() {
  const list = document.getElementById("links");
  list.replaceChildren();
  let index = 0;

  for (const item of LINKS) {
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

async function copyUrl() {
  const url = location.href;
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
function status(message, manualUrl) {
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
    return; // se mantiene visible para copiar a mano
  }
  el.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { el.textContent = ""; }, 2600);
}

document.getElementById("share-button").addEventListener("click", async () => {
  const data = {
    title: "DavidVerse | Enlaces",
    text: "GAMING · TECH · VIAJES · VLOGS",
    url: location.href
  };
  if (navigator.share) {
    try {
      await navigator.share(data);
      status("¡Compartido!");
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }
  if (await copyUrl()) {
    status("¡Enlace copiado!");
  } else {
    status("", location.href);
  }
});

render();
