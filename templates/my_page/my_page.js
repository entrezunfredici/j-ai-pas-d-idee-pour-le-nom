// Construit la navbar avec le bundle Components (pas besoin de module).
const components = window.Components || {};
const nav = document.getElementById("site-nav");

if (nav && typeof components.createNavbar === "function") {
  components.createNavbar({
    target: nav,
    items: [
      { label: "Accueil", href: "../../index.html" },
      { label: "My Page", href: "my_page.html" },
    ],
    columnSize: "content",
    align: "center",
  });
}

// Zone d'exemple pour afficher une mattrix d'elements.
const exampleArea = document.getElementById("example-area");

if (exampleArea && typeof components.createMattrix === "function") {
  const items = ["Element 1", "Element 2", "Element 3", "Element 4", "Element 5", "Element 6"];

  const matrix = components.createMattrix({
    elements: items,
    rows: 2,
    cols: 3,
    gap: 16,
  });

  exampleArea.appendChild(matrix);
}
