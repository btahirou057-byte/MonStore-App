// MonStore : traduction français / anglais
(function () {
  var CLE = "monstore_lang";
  var lang;
  try { lang = localStorage.getItem(CLE); } catch (e) {}
  if (lang !== "fr" && lang !== "en") lang = (navigator.language || "fr").toLowerCase().indexOf("fr") === 0 ? "fr" : "en";
  document.documentElement.lang = lang;

  var D = {
    // Commun
    "MonStore - Développeurs": "MonStore - Developers",
    "Télécharger MonStore": "Download MonStore",
    "⬇️ Télécharger MonStore": "⬇️ Download MonStore",
    "Conditions": "Terms",
    "Confidentialité": "Privacy",
    "Conditions d'utilisation": "Terms of use",
    "Chargement...": "Loading...",
    "🔍 Rechercher une appli": "🔍 Search for an app",
    "Toutes": "All", "Jeux": "Games", "Outils": "Tools", "Social": "Social",
    "Éducation": "Education", "Religion": "Religion", "Autre": "Other",
    "Aucune appli pour l'instant.": "No apps yet.",
    "Voir": "View", "← Retour": "← Back", "⬇️ Installer": "⬇️ Install",
    "À propos": "About", "Ouvrir": "Open", "Mettre à jour": "Update",
    "🔄 Mettre à jour": "🔄 Update", "Toutes les applis": "All apps",
    // Appli
    "🔄 Nouvelle version de MonStore disponible": "🔄 New version of MonStore available",
    "Mettre à jour MonStore": "Update MonStore",
    "⏳ Téléchargement...": "⏳ Downloading...",
    "🛡️ Une seule fois": "🛡️ Only once",
    "Pour installer des applis, Android doit autoriser MonStore. C'est normal et sans danger : tu ne le feras qu'une fois.": "To install apps, Android must allow MonStore. This is normal and safe: you only do it once.",
    "Continuer": "Continue", "Plus tard": "Later",
    "Avis": "Reviews", "Aucun avis pour l'instant.": "No reviews yet.",
    "Aucun avis pour l'instant. Sois le premier !": "No reviews yet. Be the first!",
    "Donne ta note :": "Your rating:", "Ton prénom": "Your first name",
    "Ton avis (facultatif)": "Your review (optional)", "Envoyer mon avis": "Send my review",
    "Choisis une note de 1 à 5 étoiles.": "Choose a rating from 1 to 5 stars.",
    "Écris ton prénom.": "Write your first name.",
    "Connexion en cours, réessaie dans quelques secondes.": "Connecting, try again in a few seconds.",
    "✅ Merci pour ton avis !": "✅ Thanks for your review!",
    "🚩 Signaler cette appli": "🚩 Report this app", "Quel est le problème ?": "What is the problem?",
    "Virus ou arnaque": "Virus or scam", "Fausse appli ou copie": "Fake app or copy",
    "Contenu interdit": "Forbidden content", "L'appli ne marche pas": "The app doesn't work",
    "Explique le problème (facultatif)": "Explain the problem (optional)",
    "Envoyer le signalement": "Send report",
    "✅ Merci, nous allons vérifier cette appli.": "✅ Thanks, we will check this app.",
    "❌ Erreur, réessayer": "❌ Error, try again",
    // Espace développeur
    "Espace développeur": "Developer area", "E-mail": "Email", "Mot de passe": "Password",
    "Se connecter": "Log in", "Créer un compte": "Create an account",
    "Devenir développeur": "Become a developer",
    "Nom complet (comme sur la pièce)": "Full name (as on your ID)",
    "Téléphone (ex : +221...)": "Phone (e.g. +1...)",
    "Pièce d'identité : recto": "ID document: front", "Pièce d'identité : verso": "ID document: back",
    "Selfie avec ta pièce dans la main": "Selfie holding your ID",
    "Envoyer ma demande": "Send my request", "Demande envoyée ⏳": "Request sent ⏳",
    "Ta demande est en cours de vérification (identité). Tu pourras publier dès qu'elle sera validée. Reviens sur cette page plus tard.": "Your request is being checked (identity). You can publish as soon as it is approved. Come back to this page later.",
    "Publier une appli": "Publish an app", "Nom de l'appli": "App name",
    "Package (ex : com.kisankisan.app)": "Package (e.g. com.myapp.app)",
    "Description": "Description", "versionCode (ex : 1, 2, 3…)": "versionCode (e.g. 1, 2, 3…)",
    "Icône": "Icon", "Captures d'écran (jusqu'à 5)": "Screenshots (up to 5)",
    "Fichier APK": "APK file", "Publier": "Publish", "Mes applis": "My apps", "Déconnexion": "Log out",
    "Remplis tous les champs et ajoute les 3 photos.": "Fill in all fields and add the 3 photos.",
    "Accepte les conditions pour continuer.": "Accept the terms to continue.",
    "⏳ Envoi en cours...": "⏳ Uploading...", "Ne ferme pas la page.": "Don't close the page.",
    "Remplis tous les champs": "Fill in all fields",
    "Package invalide (ex : com.kisankisan.app)": "Invalid package (e.g. com.myapp.app)",
    "versionCode invalide (ex : 1)": "Invalid versionCode (e.g. 1)",
    "Envoi de l'APK...": "Uploading the APK...",
    "✅ Envoyée ! En attente de validation.": "✅ Sent! Waiting for approval.",
    // Page de téléchargement
    "Le magasin d'applis pour le monde entier 🌍": "The app store for the whole world 🌍",
    "Android · gratuit · environ 3 Mo": "Android · free · about 3 MB",
    "Comment l'installer ?": "How to install it?",
    "Tu es développeur ?": "Are you a developer?"
  };

  var R = [
    [/^Téléchargement (\d+) %$/, "Downloading $1%"],
    [/^🔄 Mises à jour disponibles \((\d+)\)$/, "🔄 Updates available ($1)"],
    [/^Envoi des captures \((.+)\)\.\.\.$/, "Uploading screenshots ($1)..."],
    [/^❌ Demande refusée : /, "❌ Request refused: "],
    [/ Corrige et renvoie ta demande\.$/, " Fix it and send your request again."],
    [/(\d+) téléchargements\b/, "$1 downloads"],
    [/(\d+) téléchargement\b/, "$1 download"],
    [/(\d+) avis$/, "$1 reviews"],
    [/^(Jeux|Outils|Éducation|Autre)( ·)/, function (m, c, s) { return D[c] + s; }],
    [/^(Confidentialité|Conditions d'utilisation) – MonStore$/, function (m, c) { return D[c] + " – MonStore"; }],
    [/· en_attente ·/, "· pending ·"], [/· publiee ·/, "· published ·"], [/· refusee ·/, "· refused ·"]
  ];

  function tr(s) {
    if (lang !== "en" || !s) return s;
    var t = s.trim();
    if (!t) return s;
    if (Object.prototype.hasOwnProperty.call(D, t)) return s.replace(t, D[t]);
    var r = s;
    for (var i = 0; i < R.length; i++) r = r.replace(R[i][0], R[i][1]);
    return r;
  }
  window.T = tr;

  function noeud(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode;
      if (p && (p.nodeName === "SCRIPT" || p.nodeName === "STYLE")) return;
      var v = tr(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
      return;
    }
    if (n.nodeType !== 1) return;
    if (n.hasAttribute("data-en") && lang === "en" && !n.__tr) { n.__tr = 1; n.innerHTML = n.getAttribute("data-en"); }
    var l = n.getAttribute("data-lang");
    if (l) n.style.display = l === lang ? "" : "none";
    if (n.nodeName === "OPTION" && !n.hasAttribute("value")) n.setAttribute("value", n.textContent);
    if (n.placeholder) { var ph = tr(n.placeholder); if (ph !== n.placeholder) n.placeholder = ph; }
    for (var c = n.firstChild; c; c = c.nextSibling) noeud(c);
  }

  var A = window.alert, C = window.confirm, P = window.prompt;
  window.alert = function (m) { return A.call(window, tr(String(m))); };
  window.confirm = function (m) { return C.call(window, tr(String(m))); };
  window.prompt = function (m, d) { return P.call(window, tr(String(m)), d); };

  function bouton() {
    var b = document.createElement("button");
    b.textContent = lang === "en" ? "🌐 FR" : "🌐 EN";
    b.setAttribute("style", "position:fixed;top:10px;right:10px;z-index:99;width:auto;margin:0;padding:6px 10px;border-radius:16px;border:1px solid #ccc;background:#fff;color:#01875f;font-weight:bold;font-size:13px");
    b.onclick = function () {
      try { localStorage.setItem(CLE, lang === "en" ? "fr" : "en"); } catch (e) {}
      location.reload();
    };
    document.body.appendChild(b);
  }

  function demarrer() {
    document.title = tr(document.title);
    noeud(document.body);
    bouton();
    if (lang !== "en") return;
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") noeud(m.target);
        else m.addedNodes.forEach(noeud);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
