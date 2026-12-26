// Les seules choses à remplir. Tant qu'une ligne est vide, le site affiche « Bientôt » ou cache la ligne.
const REGLAGES = {
  googlePlay: "", // adresse de la fiche Bubble Pitou sur Google Play
  appStore: "",   // adresse de la fiche Bubble Pitou sur l'App Store
  contact: "",    // adresse e-mail publique
  editeur: "",    // mentions légales : ton nom, ou celui de ton entreprise avec son adresse et son numéro SIRET
  hebergeur: "GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",  // mentions légales : nom, adresse et téléphone de l'hébergeur
};

for (const m of document.querySelectorAll("[data-magasin]")) {
  const lien = REGLAGES[m.dataset.magasin]; if (!lien) continue;
  const a = document.createElement("a"); a.href = lien; a.className = m.className + " ouvert"; a.textContent = m.dataset.nom; m.replaceWith(a);
}
if (REGLAGES.googlePlay || REGLAGES.appStore) for (const e of document.querySelectorAll("[data-sortie]"))
  e.textContent = "Disponible sur " + [REGLAGES.googlePlay && "Android", REGLAGES.appStore && "iPhone"].filter(Boolean).join(" et ");
if (REGLAGES.contact) for (const e of document.querySelectorAll("[data-contact]")) {
  e.hidden = false; const a = e.matches("a") ? e : e.querySelector("a"); a.href = "mailto:" + REGLAGES.contact; if (a.dataset.adresse !== undefined) a.textContent = REGLAGES.contact;
}
for (const n of ["editeur", "hebergeur"]) if (REGLAGES[n]) for (const e of document.querySelectorAll(`[data-${n}]`)) { e.hidden = false; e.querySelector("p").textContent = REGLAGES[n]; }
if (REGLAGES.hebergeur) for (const e of document.querySelectorAll("[data-legal]")) e.hidden = false;
