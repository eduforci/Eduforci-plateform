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
    regle(".logo img,.side-menu img", "background:#fff;border-radius:10px;padding:4px") +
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
