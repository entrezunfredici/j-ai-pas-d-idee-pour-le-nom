## Projet
Template simple (HTML/CSS/JS) avec composants reutilisables :
- `mattrix` : grille pour organiser des elements.
- `navbar` : barre de navigation avec bouton de theme.
- `button` : bouton ou lien stylise.

## Structure
- `index.html` : page principale.
- `templates/my_page/` : exemple de page.
- `style/colors.css` : couleurs (clair/sombre).
- `style/components.css` : forme des boutons (arrondi, bordures).
- `style/index.css` : styles globaux + composants.
- `compnents/` : composants JS.
  - `bundle.js` : version sans modules (fonctionne en `file://`).
  - `button.js`, `mattrix.js`, `navbar.js` : versions modules.

## Demarrage
Tu peux ouvrir `index.html` directement dans le navigateur (mode `file://`).
Le bundle est charge automatiquement et tout fonctionne sans serveur.

Si tu utilises un serveur local (Live Server), tu peux utiliser les
modules ES et remplacer `bundle.js` par des imports `type="module"`.

## Creer une nouvelle page
1. Copie `templates/my_page/my_page.html` vers un nouveau dossier.
2. Mets a jour les chemins des CSS et scripts si besoin.
3. Garde le conteneur de nav :
   ```html
   <nav class="site-nav" id="site-nav"></nav>
   ```
4. Ajoute un script page (ex: `ma_page.js`) pour creer la navbar.

Exemple (mode bundle) :
```html
<script src="../../compnents/bundle.js"></script>
<script src="ma_page.js"></script>
```

Dans `ma_page.js` :
```js
const nav = document.getElementById("site-nav");
const components = window.Components || {};

if (nav && typeof components.createNavbar === "function") {
  components.createNavbar({
    target: nav,
    items: [
      { label: "Accueil", href: "../../index.html" },
      { label: "Ma Page", href: "ma_page.html" },
    ],
    columnSize: "content",
    align: "center",
  });
}
```

## Ajouter du contenu
Place ton contenu dans un `<main>` :
```html
<main class="page">
  <h1>Titre</h1>
  <p>Ton texte ici.</p>
</main>
```

## Composants

### Button
Creer un bouton ou un lien.
```js
const btn = Components.createButton({
  tag: "a",
  label: "Clique ici",
  attrs: { href: "page.html" },
});
```

Options utiles :
- `tag` : "button" ou "a"
- `label` : texte
- `action` : fonction appelee au clic
- `attrs` : attributs HTML (href, type, etc.)

### Mattrix
Creer une grille.
```js
const grid = Components.createMattrix({
  elements: ["A", "B", "C", "D"],
  rows: 2,
  cols: 2,
  gap: 12,
  columnSize: "content", // "stretch" (defaut) ou "content"
  align: "center", // "start", "center", "end"
});
```

Taille des colonnes :
- `columnSize: "stretch"` = prend toute la largeur (defaut)
- `columnSize: "content"` = largeur selon le contenu
- `columnSizes: ["120px", "1fr", "auto"]` pour definir colonne par colonne

### Navbar
Creer la barre de navigation.
```js
Components.createNavbar({
  target: nav,
  items: [
    { label: "Accueil", href: "index.html" },
    { label: "My Page", href: "templates/my_page/my_page.html" },
  ],
  columnSize: "content",
  align: "center",
});
```

La navbar ajoute aussi un bouton "Theme clair/sombre" automatiquement.

## Changer les couleurs
Edite `style/colors.css` :
- Couleurs globales : `--color-*`
- Couleurs des boutons : `--color-btn-*`
- Couleurs des boutons de nav : `--color-nav-btn-*`

Le theme sombre est dans :
```css
:root[data-theme="dark"] { ... }
```

## Changer la forme des boutons
Edite `style/components.css` :
```css
:root {
  --btn-border-width: 5px;
  --btn-radius: 12px;
  --btn-padding-y: 8px;
  --btn-padding-x: 16px;
}
```
