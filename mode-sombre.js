(function () {
  var racine = document.documentElement;
  var choix = null;
  try { choix = localStorage.getItem("eduforci-theme"); } catch (e) {}
  var sombre = choix ? choix === "sombre" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  racine.classList.toggle("sombre", sombre);

  var S = "html.sombre ";
  function regle(sel, css) { return sel.split(",").map(function (s) { return S + s.trim(); }).join(",") + "{" + css + "}"; }

  var style = document.createElement("style");
  style.textContent =
    "html.sombre{color-scheme:dark;background:#0b1220}" +
    regle("body", "background:transparent!important;color:#aab4c5!important") +
    "html.sombre body::before{content:'';position:fixed;inset:0;z-index:-1;background:linear-gradient(rgba(11,18,32,.88),rgba(11,18,32,.93)),url('fond-sombre.jpg') 65% center/cover}" +
    regle(".hero", "background:linear-gradient(rgba(11,18,32,.45),rgba(11,18,32,.75)),url('fond-sombre.jpg') 65% center/cover!important") +
    regle(".hero .overlay", "background:transparent!important") +
    regle(".quick-access,.communes-accueil,.teachers-preview,.services,.gallery,.contact-section,.contact-form", "background:transparent!important") +
    regle("header,.navbar,.side-menu", "background:#0f1a30!important") +
    regle("#menuBtn,#closeBtn,.side-menu a,.side-menu h4", "color:#dce7ff!important") +
    regle(".card,.service-card,.gallery-card,.contact-card,.teacher-card,.recherche-ville-form", "background:rgba(22,32,51,.94)!important;border-color:#2a3a5c!important") +
    regle("h2,h3,h4", "color:#dce7ff!important") +
    regle(".card p,.service-card p,.contact-card p,.teacher-card p,.teachers-preview-title p", "color:#aab4c5!important") +
    regle(".card>i,.service-card>i,.contact-card>i", "color:#7fb0ff!important") +
    regle(".btn-arrow,.btn,.btn-teacher,.contact-form button", "background:#2563eb!important;color:#fff!important") +
    regle(".recherche-ville-form input,.contact-form input,.contact-form textarea", "background:#0f1a30!important;color:#e8eefc!important;border:1px solid #33476e!important") +
    "#boutonTheme{position:fixed;right:31px;bottom:92px;z-index:999;width:42px;height:42px;border-radius:50%;border:1px solid #33476e;background:#fff;font-size:19px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)}" +
    "html.sombre #boutonTheme{background:#162033}";
  document.head.appendChild(style);

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.createElement("button");
    b.id = "boutonTheme";
    b.type = "button";
    function afficher() {
      var actif = racine.classList.contains("sombre");
      b.textContent = actif ? "☀️" : "🌙";
      b.setAttribute("aria-label", actif ? "Passer en mode clair" : "Passer en mode sombre");
    }
    b.addEventListener("click", function () {
      var actif = racine.classList.toggle("sombre");
      try { localStorage.setItem("eduforci-theme", actif ? "sombre" : "clair"); } catch (e) {}
      afficher();
    });
    afficher();
    document.body.appendChild(b);
  });
})();

/* Fonds clairs restants + titre coupé */
(function () {
  var racine = document.documentElement, attente;
  var style = document.createElement("style");
  style.textContent =
    ".hero{height:auto!important;min-height:80vh;box-sizing:border-box;padding-bottom:40px}" +
    "html.sombre .fond-clair{background:#162033!important;border-color:#2a3a5c!important}" +
    "html.sombre .texte-fonce{color:#c3cde0!important}";
  document.head.appendChild(style);

  function clarte(c) {
    var v = c.match(/[\d.]+/g);
    if (!v || (v.length > 3 && +v[3] < 0.5)) return null;
    return 0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2];
  }
  function analyser() {
    if (!racine.classList.contains("sombre")) return;
    document.querySelectorAll("body *").forEach(function (el) {
      if (el.closest(".header-marquee,.wa-widget,#boutonTheme,svg")) return;
      var s = getComputedStyle(el);
      var fond = clarte(s.backgroundColor);
      var degrade = s.backgroundImage.indexOf("url(") < 0 ? s.backgroundImage.match(/rgba?\([^)]*\)/g) : null;
      var degradeClair = degrade && degrade.every(function (c) { return clarte(c) > 200; });
      if ((fond > 200 || degradeClair) && el.offsetWidth > 40 && el.offsetHeight > 30) el.classList.add("fond-clair");
      var texte = clarte(s.color);
      if (texte !== null && texte < 130 && !(fond > 100)) el.classList.add("texte-fonce");
    });
  }
  function relancer() { clearTimeout(attente); attente = setTimeout(analyser, 150); }
  function degagerTitre() {
    var entete = document.querySelector("header"), hero = document.querySelector(".hero");
    if (!entete || !hero) return;
    hero.style.paddingTop = "";
    var recouvre = entete.getBoundingClientRect().bottom + window.scrollY - (hero.getBoundingClientRect().top + window.scrollY);
    hero.style.paddingTop = Math.max(recouvre, 0) + 30 + "px";
  }
  window.addEventListener("load", function () {
    degagerTitre(); relancer();
    new MutationObserver(relancer).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(relancer).observe(racine, { attributes: true, attributeFilter: ["class"] });
  });
})();
