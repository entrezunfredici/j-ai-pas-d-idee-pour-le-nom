import { createMattrix } from "./mattrix.js";
import { createButton } from "./button.js";

const DEFAULT_THEME_LABELS = {
  light: "Theme sombre",
  dark: "Theme clair",
};

// Cree une navbar et injecte les boutons/liens + toggle de theme optionnel.
export function createNavbar(options = {}) {
  const {
    target,
    items = [],
    className = "",
    menuClassName = "site-menu",
    gap = 12,
    columnSize = "content",
    align = "start",
    includeThemeToggle = true,
    themeLabels = DEFAULT_THEME_LABELS,
    activeClass = "is-active",
    activeHref = "",
  } = options;

  const nav = target instanceof Element ? target : document.createElement("nav");
  nav.classList.add("site-nav");
  if (className) {
    nav.className = [nav.className, className].filter(Boolean).join(" ");
  }

  const elements = items.map((item) => normalizeItem(item));

  let themeButton = null;
  if (includeThemeToggle) {
    themeButton = createButton({
      label: "",
      attrs: { type: "button" },
    });
    themeButton.classList.add("nav-theme-toggle");
    elements.push(themeButton);
  }

  const menu = createMattrix({
    elements,
    rows: 1,
    cols: elements.length,
    gap,
    className: menuClassName,
    columnSize,
    align,
  });

  nav.textContent = "";
  nav.appendChild(menu);

  markActiveLinks(nav, {
    activeClass,
    activeHref,
  });

  if (themeButton) {
    bindThemeToggle(themeButton, themeLabels);
  }

  return nav;
}

// Normalise les items en elements DOM.
function normalizeItem(item) {
  if (item instanceof Element || item instanceof Node) {
    return item;
  }

  if (typeof item === "string" || typeof item === "number") {
    return createButton({ label: String(item) });
  }

  const {
    label = "",
    href,
    tag,
    action,
    attrs = {},
    className = "",
  } = item || {};

  const resolvedTag = tag || (href ? "a" : "button");
  const resolvedAttrs = { ...attrs };

  if (href && resolvedTag === "a") {
    resolvedAttrs.href = href;
  }

  return createButton({
    tag: resolvedTag,
    label,
    action,
    attrs: resolvedAttrs,
    className,
  });
}

// Ajoute une classe sur le lien de la page courante.
function markActiveLinks(nav, { activeClass, activeHref }) {
  if (!nav) {
    return;
  }

  const baseUrl = window.location.href;
  const currentUrl = new URL(activeHref || baseUrl, baseUrl);
  const currentPath = normalizePath(currentUrl.pathname);

  nav.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) {
      return;
    }

    const targetUrl = new URL(href, baseUrl);
    if (normalizePath(targetUrl.pathname) === currentPath) {
      link.classList.add(activeClass);
    }
  });
}

function normalizePath(pathname) {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

// Change le theme et met a jour le label du bouton.
function bindThemeToggle(button, labels) {
  updateThemeLabel(button, getCurrentTheme(), labels);
  button.addEventListener("click", () => {
    const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    updateThemeLabel(button, nextTheme, labels);
  });
}

function getCurrentTheme() {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === "dark" || explicit === "light") {
    return explicit;
  }

  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

function updateThemeLabel(button, theme, labels) {
  const resolvedLabels = labels || DEFAULT_THEME_LABELS;
  button.textContent = theme === "dark" ? resolvedLabels.dark : resolvedLabels.light;
}
