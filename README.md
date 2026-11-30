# Le Fournil Doré

Site vitrine d'une boulangerie artisanale (TP gestion de projets).
Site statique : HTML, CSS et JavaScript, sans outil de build. Il suffit d'ouvrir `index.html`.

## Pages

| Page | Fichier | Responsable |
|---|---|---|
| Accueil | `index.html` | Evan |
| Contact | `contact.html` | Evan |
| Nos produits | `produits.html` | Loan |
| Mentions légales | `mentions-legales.html` | Loan |
| Éléments communs (header, footer, styles) | `css/`, `js/components.js` | Loan |

## Structure

```
css/variables.css   couleurs, polices, espacements (à réutiliser avec var(--...))
css/base.css        reset, typographie, boutons, conteneur
css/layout.css      style du header et du footer
js/components.js    injecte le header et le footer dans chaque page
images/             photos des produits (crédits dans images/CREDITS.txt)
modele-page.html    squelette à copier pour créer une nouvelle page
```

## Créer une nouvelle page

1. Copier `modele-page.html` et le renommer.
2. Régler `data-page` sur le `<body>` pour surligner le bon lien du menu.
3. Ne pas recopier le header ni le footer : `js/components.js` les ajoute.
4. Mettre les styles propres à la page dans `css/<page>.css`.

## Organisation Git

```
main      version stable (rendu)
 └─ dev   intégration : toutes les fonctionnalités arrivent ici
     └─ feature/<nom>   une branche par fonctionnalité
```

1. Partir de `dev` à jour : `git checkout dev && git pull`
2. Créer sa branche : `git checkout -b feature/<nom>`
3. Commits petits et clairs, puis `git push -u origin feature/<nom>`
4. Ouvrir une **Pull Request vers `dev`** (jamais directement vers `main`)
5. Relecture par l'autre membre, puis fusion dans `dev`
6. Quand `dev` est stable : Pull Request `dev` → `main`

Le suivi des tâches est dans le Kanban Notion « Le Fournil Doré ».
