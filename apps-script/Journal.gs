// Petit programme Google (Apps Script) attaché au tableau des vidéos de Gaby.
// Le livre lui envoie chaque action de Gaby (vidéo regardée, J'aime, 👎, J'ai fini…)
// et il l'écrit sur une nouvelle ligne de l'onglet « Journal ».
//
// Installation (une seule fois) : dans le tableau, menu Extensions > Apps Script,
// coller ce code, puis Déployer > Nouveau déploiement > Application Web,
// « Exécuter en tant que : moi », « Qui a accès : Tout le monde ».
// Copier l'adresse obtenue (https://script.google.com/macros/s/…/exec)
// dans l'onglet Réglages, ligne « Adresse du journal ».

function doPost(e) {
  // Le livre envoie un petit texte au format JSON : {action, activite, theme, lien}
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput("illisible"); }

  // On ne garde que des textes courts (au cas où quelqu'un d'autre enverrait n'importe quoi)
  function court(t) { return String(t || "").slice(0, 200); }

  var feuille = SpreadsheetApp.getActive().getSheetByName("Journal");
  if (!feuille) return ContentService.createTextOutput("pas d'onglet Journal");

  var maintenant = new Date();
  var fuseau = "Europe/Paris";
  feuille.appendRow([
    Utilities.formatDate(maintenant, fuseau, "dd/MM/yyyy"),
    Utilities.formatDate(maintenant, fuseau, "HH:mm"),
    court(d.action),
    court(d.activite),
    court(d.theme),
    court(d.lien)
  ]);
  return ContentService.createTextOutput("ok");
}

// Pour vérifier que le programme répond (ouvrir l'adresse dans un navigateur)
function doGet() {
  return ContentService.createTextOutput("Le journal du livre de Gaby fonctionne.");
}
