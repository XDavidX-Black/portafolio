"use strict";

const tracks = {
  cocina: {
    title: "Cocina",
    description: "Mis negocios, mi trabajo gastronómico y la forma en que organizo una cocina.",
    projects: [
      {
        title: "Medio Urbano",
        type: "Proyecto gastronómico",
        description: "Proyecto de marcas de comida donde participo en la operación y en la identidad de cada concepto.",
        detail: "Incluye el desarrollo y operación de conceptos como Café Medio Urbano. Aquí reúno la experiencia de construir una marca desde la cocina: producto, servicio y presentación.",
        link: ""
      },
      {
        title: "Recetario de Medio Urbano",
        type: "Recetario",
        description: "Selección de recetas estandarizadas para cafetería.",
        detail: "Recetas documentadas para bebidas y alimentos de cafetería (cafés, crepas, baguettes y más), pensadas para mantener consistencia y calidad.",
        link: ""
      },
      {
        title: "Sistema Integral de Cocina",
        type: "Herramienta operativa",
        description: "Formatos para ordenar la operación diaria de una cocina.",
        detail: "Registros de inventario, producción y requisiciones que ayudan a llevar control y orden en el trabajo de cocina.",
        link: ""
      }
    ],
    certificates: [],
    diplomas: []
  },
  tecnologia: {
    title: "Tecnología",
    description: "Los proyectos de software y las herramientas que voy construyendo mientras me formo.",
    projects: [
      {
        title: "Web de pedidos de Medio Urbano",
        type: "Sitio web",
        description: "Sitio de pedidos para varias marcas, con menús por concepto y un pedido agrupado.",
        detail: "Concepto de aplicación web para ordenar de distintas marcas en un solo flujo, acompañado de un panel de administración. Proyecto enfocado en resolver un caso real de negocio.",
        link: ""
      },
      {
        title: "Bot de Discord",
        type: "Proyecto en Python",
        description: "Bot para moderación y utilidades de una comunidad.",
        detail: "Proyecto en Python con comandos de utilidad y funciones de moderación para servidores de Discord, hecho para automatizar tareas y mejorar la convivencia.",
        link: ""
      },
      {
        title: "Este portafolio personal",
        type: "Sitio web",
        description: "Mi portafolio personal para mostrar mi trabajo en cocina y tecnología.",
        detail: "Diseñado y construido por mí como una página estática, rápida y publicable, con secciones por área y vista de detalle para cada proyecto.",
        link: ""
      }
    ],
    certificates: [],
    diplomas: []
  }
};

const kindLabels = {
  proyecto: { noun: "proyecto", plural: "proyectos", list: "projects" },
  certificado: { noun: "certificado", plural: "certificados", list: "certificates" },
  diplomado: { noun: "diplomado", plural: "diplomados", list: "diplomas" }
};

const element = (id) => document.getElementById(id);
const home = element("home");
const trackView = element("track");
const curtain = element("curtain");
const entries = element("entries");
const queryField = element("entry-query");
const tabs = Array.from(document.querySelectorAll("[data-kind]"));

let page = "inicio";
let kind = "proyecto";
let transition = [];

const routeFromHash = () => {
  const hash = location.hash.slice(1);
  return Object.hasOwn(tracks, hash) || hash === "formacion" ? hash : "inicio";
};

function node(tag, text, className) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function normalize(text) {
  return (text || "").toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function renderEntries() {
  const selected = tracks[page];
  if (!selected) return;
  for (const tab of tabs) tab.setAttribute("aria-pressed", String(tab.dataset.kind === kind));
  entries.replaceChildren();

  const list = selected[kindLabels[kind].list] || [];
  const q = normalize(queryField.value.trim());
  const filtered = q
    ? list.filter((item) => [item.title, item.type, item.description, item.detail].some((v) => normalize(v).includes(q)))
    : list;

  for (const item of filtered) {
    const card = node("article", "", "entry-card");
    if (item.type) card.append(node("p", item.type, "card-type"));
    card.append(node("h2", item.title));
    if (item.description) card.append(node("p", item.description));
    if (item.detail) {
      const details = node("details");
      details.append(node("summary", "Ver detalles"), node("p", item.detail));
      card.append(details);
    }
    if (item.link) {
      const link = node("a", "Ver proyecto");
      link.href = item.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.append(link);
    }
    entries.append(card);
  }

  if (!filtered.length) {
    const empty = node("div", "", "empty");
    if (q) {
      const clear = node("button", "Quitar filtro", "secondary");
      clear.type = "button";
      clear.addEventListener("click", () => { queryField.value = ""; renderEntries(); });
      empty.append(node("p", 'No hay coincidencias para "' + queryField.value.trim() + '".'), clear);
    } else if (kind === "proyecto") {
      empty.append(node("p", "Pronto sumaré proyectos aquí."));
    } else {
      empty.append(node("p", "Aún no hay " + kindLabels[kind].plural + " en " + selected.title + ". Cuando los tenga, los sumaré aquí."));
    }
    entries.append(empty);
  }
}

function show(next, focus = true) {
  page = next;
  kind = "proyecto";
  const area = tracks[next];
  home.hidden = !!area;
  trackView.hidden = !area;
  document.body.dataset.track = area ? next : "";
  document.title = (area ? area.title + " — " : "") + "David Suarez | Cocina y Tecnología";

  for (const link of document.querySelectorAll(".bar nav a")) {
    if (link.dataset.page === next) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }

  if (area) {
    element("track-hero").className = "track-hero " + next + "-hero";
    element("track-title").textContent = area.title;
    element("track-description").textContent = area.description;
    queryField.value = "";
    renderEntries();
  }

  if (next === "formacion") {
    element("formacion").scrollIntoView({ block: "center", behavior: "instant" });
  } else {
    window.scrollTo(0, 0);
  }
  if (focus) {
    const heading = area ? "track-title" : (next === "formacion" ? "formation-title" : "home-title");
    element(heading).focus({ preventScroll: true });
  }
}

function stopCurtain() {
  for (const timer of transition) clearTimeout(timer);
  transition = [];
  curtain.hidden = true;
}

function navigate(next) {
  if (transition.length || next === page) return;
  const theme = tracks[next] ? next : (tracks[page] ? page : "");
  const change = () => {
    history.pushState(null, "", next === "inicio" ? location.pathname + location.search : "#" + next);
    show(next);
  };
  if (!theme || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    change();
    return;
  }
  curtain.dataset.theme = theme;
  element("curtain-word").textContent = tracks[theme].title;
  curtain.hidden = false;
  transition = [setTimeout(change, 365), setTimeout(stopCurtain, 810)];
}

for (const link of document.querySelectorAll("[data-page]")) {
  link.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    navigate(link.dataset.page);
  });
}
function syncFromLocation() {
  const hash = location.hash.slice(1);
  if (hash && hash !== "formacion" && !Object.hasOwn(tracks, hash)) return;
  const next = routeFromHash();
  if (next === page && !transition.length) return;
  stopCurtain();
  show(next);
}
window.addEventListener("hashchange", syncFromLocation);
window.addEventListener("popstate", syncFromLocation);

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    kind = tab.dataset.kind;
    renderEntries();
  });
}

queryField.addEventListener("input", renderEntries);
element("print-area").addEventListener("click", () => window.print());

/* abrir detalles al imprimir y restaurar despues */
let printDetails = [];
window.addEventListener("beforeprint", () => {
  printDetails = [...entries.querySelectorAll("details:not([open])")];
  for (const d of printDetails) d.open = true;
});
window.addEventListener("afterprint", () => {
  for (const d of printDetails) d.open = false;
  printDetails = [];
});

show(routeFromHash(), false);
