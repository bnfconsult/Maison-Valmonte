const NOM_FEUILLE = 'Commandes Valmonte';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.site) return reponse(true); // piège à robots
    traiter(d);
    return reponse(true);
  } catch (err) {
    console.error(err);
    return reponse(false);
  }
}

function traiter(d) {
  const t = (v, n) => String(v || '').trim().slice(0, n);
  const c = { nom: t(d.nom, 100), email: t(d.email, 150), tel: t(d.telephone, 30), ville: t(d.ville, 100), message: t(d.message, 2000) };
  if (!c.nom || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(c.email)) throw new Error('Champs invalides');
  const articles = (d.articles || []).slice(0, 50)
    .map(a => (Number(a.qte) || 1) + ' x ' + t(a.nom, 100) + (a.prix ? ' (' + Number(a.prix) + ' €)' : '')).join('\n');
  if (!articles) throw new Error('Sélection vide');

  // Anti-abus : 3 demandes par adresse et 40 au total par heure
  const cache = CacheService.getScriptCache();
  [[c.email.toLowerCase(), 3], ['total', 40]].forEach(([cle, max]) => {
    const n = Number(cache.get(cle) || 0);
    if (n >= max) throw new Error('Trop de demandes');
    cache.put(cle, String(n + 1), 3600);
  });

  const sur = v => /^[=+\-@]/.test(v) ? "'" + v : v; // pas de formule injectée
  const verrou = LockService.getScriptLock();
  verrou.waitLock(20000);
  try {
    feuille().appendRow([new Date(), sur(c.nom), sur(c.email), sur(c.tel), sur(c.ville), sur(articles), sur(c.message), 'À répondre']);
  } finally {
    verrou.releaseLock();
  }

  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    replyTo: c.email,
    name: 'Site Maison Valmonte',
    subject: 'Nouvelle demande Valmonte : ' + c.nom,
    body: 'Nom : ' + c.nom + '\nE-mail : ' + c.email + '\nTéléphone : ' + c.tel + '\nVille : ' + c.ville +
      '\n\nSélection :\n' + articles + '\n\nMessage :\n' + c.message
  });
  MailApp.sendEmail({
    to: c.email,
    name: 'Maison Valmonte',
    subject: 'Votre demande — Maison Valmonte',
    body: 'Merci pour votre demande. La Maison Valmonte vous répond par e-mail sous 24 h.'
  });
}

function feuille() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('feuille');
  if (!id) {
    const ss = SpreadsheetApp.create(NOM_FEUILLE);
    ss.getSheets()[0].appendRow(['date', 'nom', 'e-mail', 'téléphone', 'ville', 'articles', 'message', 'statut']);
    id = ss.getId();
    props.setProperty('feuille', id);
  }
  return SpreadsheetApp.openById(id).getSheets()[0];
}

function reponse(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

// À lancer une fois : autorise le script et envoie une fausse demande à vous-même.
function test() {
  traiter({ nom: 'Test', email: Session.getEffectiveUser().getEmail(), articles: [{ nom: 'Article test', qte: 1 }] });
}
