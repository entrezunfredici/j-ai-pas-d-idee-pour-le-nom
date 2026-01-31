// Cree une grille (mattrix) d'elements avec positions et tailles optionnelles.
export function createMattrix(options = {}) {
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
  } = options;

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
