// Construit la navbar avec le bundle Components (pas besoin de module).
const nav = document.getElementById("site-nav");
const components = window.Components || {};

if (nav && typeof components.createNavbar === "function") {
  components.createNavbar({
    target: nav,
    items: [
      { label: "Accueil", href: "index.html" },
      { label: "My Page", href: "templates/my_page/my_page.html" },
    ],
    columnSize: "content",
    align: "center",
  });
}
