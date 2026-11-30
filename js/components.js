/* ==========================================================
   Le Fournil Doré — éléments communs (en-tête + pied de page)

   Comment l'utiliser dans une page :
     1. <body data-page="produits">   (accueil | produits | contact | mentions)
     2. <div id="site-header"></div> en haut du body
     3. <div id="site-footer"></div> en bas du body
     4. <script src="js/components.js" defer></script>

   Modifier le menu ou le pied de page ici met à jour TOUTES les pages.
   ========================================================== */
(function () {
  const PAGES = [
    { id: "accueil", label: "Accueil", href: "index.html" },
    { id: "produits", label: "Nos produits", href: "produits.html" },
    { id: "contact", label: "Contact", href: "contact.html" },
  ];

  // Coordonnées de la boulangerie (fictives pour le TP)
  const INFO = {
    name: "Le Fournil Doré",
    address: "12 rue du Four, 75000 Paris",
    phone: "01 23 45 67 89",
    hours: ["Mardi – Samedi : 6h30 – 19h30", "Dimanche : 7h00 – 13h00", "Lundi : fermé"],
  };

  const currentPage = document.body.dataset.page;

  function buildHeader() {
    const links = PAGES.map(
      (p) =>
        `<li><a class="nav__link" href="${p.href}"${
          p.id === currentPage ? ' aria-current="page"' : ""
        }>${p.label}</a></li>`
    ).join("");

    return `
      <a class="skip-link" href="#contenu">Aller au contenu</a>
      <header class="site-header">
        <div class="container site-header__inner">
          <a class="brand" href="index.html" aria-label="${INFO.name} — accueil">
            <svg class="brand__logo" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="#c98a1b"/>
              <path d="M24 9c-7 5-11 10-11 17 0 6 5 10 11 10s11-4 11-10c0-7-4-12-11-17z" fill="#fbf4e6"/>
              <path d="M24 17v18M24 22l-5-4M24 28l-6-4M24 22l5-4M24 28l6-4" stroke="#8a4b1f" stroke-width="2" stroke-linecap="round" fill="none"/>
            </svg>
            <span>Le Fournil <em>Doré</em></span>
          </a>
          <button class="nav-toggle" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16"/>
            </svg>
          </button>
          <nav class="nav" id="menu" aria-label="Navigation principale">
            <ul class="nav__list">${links}</ul>
          </nav>
        </div>
      </header>`;
  }

  function buildFooter() {
    const year = new Date().getFullYear();
    const links = PAGES.map((p) => `<li><a href="${p.href}">${p.label}</a></li>`).join("");
    const hours = INFO.hours.map((h) => `<li>${h}</li>`).join("");

    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer__grid">
            <div>
              <p class="footer__title">${INFO.name}</p>
              <p>Boulangerie artisanale : pains au levain, viennoiseries pur beurre et pâtisseries faites maison, chaque jour.</p>
            </div>
            <div>
              <p class="footer__title">Navigation</p>
              <ul class="footer__list">${links}</ul>
            </div>
            <div>
              <p class="footer__title">Horaires &amp; adresse</p>
              <ul class="footer__list">${hours}</ul>
              <p style="margin-top:.75rem">${INFO.address}<br>${INFO.phone}</p>
            </div>
          </div>
          <div class="footer__bottom">
            <span>© ${year} ${INFO.name}. Tous droits réservés.</span>
            <a href="mentions-legales.html">Mentions légales</a>
          </div>
        </div>
      </footer>`;
  }

  function setupMenu() {
    const btn = document.querySelector(".nav-toggle");
    const nav = document.getElementById("menu");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
  }

  const headerSlot = document.getElementById("site-header");
  const footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.outerHTML = buildHeader();
  if (footerSlot) footerSlot.outerHTML = buildFooter();
  setupMenu();
})();
