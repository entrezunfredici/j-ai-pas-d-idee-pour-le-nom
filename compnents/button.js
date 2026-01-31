// Cree un bouton ou un lien avec action et attributs optionnels.
export function createButton(options = {}) {
  const {
    tag = "button",
    label = "",
    action,
    event = "click",
    attrs = {},
    className = "",
  } = options;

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
