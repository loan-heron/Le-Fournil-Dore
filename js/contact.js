/* ==========================================================
   Page Contact — validation du formulaire (côté navigateur)

   Le site est statique : il n'y a pas de serveur pour envoyer le message.
   Pour l'instant le formulaire vérifie les champs et affiche une confirmation.
   Pour un vrai envoi, brancher un service (Formspree, Netlify Forms, etc.)
   à l'endroit indiqué « ENVOI » plus bas.
   ========================================================== */
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");

  // Règles : [id du champ, test, message d'erreur]
  const rules = [
    ["nom", (v) => v.trim().length >= 2, "Indiquez votre nom (2 caractères minimum)."],
    ["email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), "Indiquez une adresse e-mail valide."],
    ["message", (v) => v.trim().length >= 10, "Votre message doit faire au moins 10 caractères."],
  ];

  function setError(id, text) {
    const field = document.getElementById(id);
    const box = document.getElementById("erreur-" + id);
    box.textContent = text;
    field.closest(".field").classList.toggle("field--invalid", Boolean(text));
    field.setAttribute("aria-invalid", text ? "true" : "false");
  }

  function validate() {
    let firstInvalid = null;

    rules.forEach(([id, test, message]) => {
      const ok = test(document.getElementById(id).value);
      setError(id, ok ? "" : message);
      if (!ok && !firstInvalid) firstInvalid = document.getElementById(id);
    });

    const consent = document.getElementById("consentement");
    setError("consentement", consent.checked ? "" : "Vous devez accepter pour envoyer votre message.");
    if (!consent.checked && !firstInvalid) firstInvalid = consent;

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  // Efface l'erreur dès que l'utilisateur corrige
  form.addEventListener("input", (e) => {
    if (e.target.id && document.getElementById("erreur-" + e.target.id)) {
      setError(e.target.id, "");
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    status.classList.remove("form-status--ok");
    if (!validate()) return;

    // ENVOI : brancher ici un service d'envoi (fetch vers Formspree, etc.)
    status.textContent = "Merci ! Votre message a bien été pris en compte. Nous vous répondons sous 48 h.";
    status.classList.add("form-status--ok");
    form.reset();
  });
})();
