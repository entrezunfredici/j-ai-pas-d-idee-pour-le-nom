(function (global) {
  const Components = {};

  // Cree un bouton ou un lien avec action et attributs optionnels.
  function createButton(options) {
    const {
      tag = "button",
      label = "",
      action,
      event = "click",
      attrs = {},
      className = "",
    } = options || {};

    const element = document.createElement(tag);
    element.className = ["btn", className].filter(Boolean).join(" ");

    if (label !== undefined && label !== null) {
      element.textContent = String(label);
    }

    if (tag === "button" && !("type" in attrs)) {
      element.type = "button";
    }

    Object.entries(attrs).forEach(([key, value]) => {
      if (value === false || value == null) {
        return;
      }

      if (value === true) {
        element.setAttribute(key, "");
        return;
      }

      element.setAttribute(key, String(value));
    });

    // Attache l'event handler si fourni.
    if (typeof action === "function") {
      element.addEventListener(event, action);
    }

    return element;
  }

  // Cree une grille (mattrix) d'elements avec positions et tailles optionnelles.
  function createMattrix(options) {
    const {
      elements = [],
      rows = 1,
      cols = 1,
      positions = [],
      gap,
      className = "",
      columnSizes,
      columnSize = "stretch",
      align = "start",
    } = options || {};

    const resolvedCols = Array.isArray(columnSizes) && columnSizes.length > 0 ? columnSizes.length : cols;

    const grid = document.createElement("div");
    grid.className = ["mattrix", className].filter(Boolean).join(" ");
    grid.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;
    grid.style.gridTemplateColumns = resolveColumns({
      columnSizes,
      columnSize,
      cols: resolvedCols,
    });

    const resolvedAlign = resolveAlign(align);
    if (resolvedAlign) {
      // Alignement horizontal de la grille dans son conteneur.
      grid.style.justifyContent = resolvedAlign;
    }

    if (gap != null) {
      grid.style.gap = typeof gap === "number" ? `${gap}px` : String(gap);
    }

    elements.forEach((element, index) => {
      const item = toElement(element);
      item.classList.add("mattrix__item");

      const position = getPosition(positions, index);
      if (position) {
        applyPosition(item, position);
      }

      grid.appendChild(item);
    });

    return grid;
  }

  // Convertit les options de taille en template CSS.
  function resolveColumns({ columnSizes, columnSize, cols }) {
    if (Array.isArray(columnSizes) && columnSizes.length > 0) {
      return columnSizes.map((value) => String(value)).join(" ");
    }

    if (typeof columnSizes === "string" && columnSizes.trim()) {
      return columnSizes;
    }

    if (columnSize === "content" || columnSize === "max-content") {
      return `repeat(${cols}, max-content)`;
    }

    if (columnSize === "auto") {
      return `repeat(${cols}, auto)`;
    }

    return `repeat(${cols}, minmax(0, 1fr))`;
  }

  // Convertit un alignement simple en valeur CSS.
  function resolveAlign(value) {
    if (!value) {
      return null;
    }

    const normalized = String(value).toLowerCase();
    if (normalized === "left" || normalized === "start") {
      return "start";
    }

    if (normalized === "right" || normalized === "end") {
      return "end";
    }

    if (normalized === "center" || normalized === "centre") {
      return "center";
    }

    if (normalized === "between" || normalized === "space-between") {
      return "space-between";
    }

    if (normalized === "around" || normalized === "space-around") {
      return "space-around";
    }

    if (normalized === "evenly" || normalized === "space-evenly") {
      return "space-evenly";
    }

    return normalized;
  }

  function toElement(value) {
    if (value instanceof Element) {
      return value;
    }

    const wrapper = document.createElement("div");
    if (value instanceof Node) {
      wrapper.appendChild(value);
    } else if (value != null) {
      wrapper.textContent = String(value);
    }

    return wrapper;
  }

  function getPosition(positions, index) {
    if (!positions) {
      return null;
    }

    if (Array.isArray(positions)) {
      return positions[index] || null;
    }

    return positions[index] || positions[String(index)] || null;
  }

  function applyPosition(item, position) {
    const row = position.row ?? position.r;
    const col = position.col ?? position.c;

    if (row != null) {
      item.style.gridRowStart = row;
    }

    if (col != null) {
      item.style.gridColumnStart = col;
    }

    if (position.rowSpan != null) {
      item.style.gridRowEnd = `span ${position.rowSpan}`;
    }

    if (position.colSpan != null) {
      item.style.gridColumnEnd = `span ${position.colSpan}`;
    }
  }

  const DEFAULT_THEME_LABELS = {
    light: "Theme sombre",
    dark: "Theme clair",
  };

  // Cree une navbar et injecte les boutons/liens + toggle de theme optionnel.
  function createNavbar(options) {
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
    } = options || {};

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

  Components.createButton = createButton;
  Components.createMattrix = createMattrix;
  Components.createNavbar = createNavbar;

  global.Components = Components;
})(window);
