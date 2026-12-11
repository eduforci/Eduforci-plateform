/* EDUFORCI - Décoration Noël / Nouvel An
   Actif du 11 décembre 2026 au 5 janvier 2027 inclus, puis se désactive tout seul. */
(function () {
  var debut = new Date(2026, 11, 11, 0, 0, 0);
  var fin = new Date(2027, 0, 5, 23, 59, 59);
  var maintenant = new Date();
  if (maintenant < debut || maintenant > fin) return;

  function init() {
    var css = document.createElement("style");
    css.textContent =
      ".noel-garland,.noel-etoiles{position:absolute;left:0;right:0;pointer-events:none;z-index:3;overflow:hidden}" +
      ".noel-garland{top:0;height:34px}" +
      ".noel-etoiles{top:0;bottom:0}" +
      ".noel-ampoule{position:absolute;width:10px;height:14px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;animation:noelBlink 1.6s ease-in-out infinite alternate}" +
      ".noel-etoile{position:absolute;color:#FDB813;animation:noelTwinkle 2.4s ease-in-out infinite;text-shadow:0 0 6px rgba(253,184,19,.8)}" +
      ".noel-bonnet{position:absolute;width:34px;height:34px;pointer-events:none;z-index:5;transform:rotate(12deg);filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}" +
      ".header-marquee,.marquee-track{direction:ltr}.noel-msg{display:inline-block;padding-right:80px;white-space:nowrap}" +
      "@keyframes noelBlink{from{opacity:.35}to{opacity:1}}" +
      "@keyframes noelTwinkle{0%,100%{opacity:.15;transform:scale(.7)}50%{opacity:.95;transform:scale(1.1)}}" +
      "@media (prefers-reduced-motion:reduce){.noel-ampoule,.noel-etoile{animation:none;opacity:.8}}";
    document.head.appendChild(css);

    /* 1. Message de vœux dans la bande jaune (traduit selon la langue choisie) */
    var MSG = {
      fr: "🎄 Joyeuses fêtes et bonne année 2027 ! Préparez la rentrée de janvier avec un enseignant qualifié. ✨",
      en: "🎄 Happy holidays and a happy 2027! Get ready for the January back-to-school with a qualified teacher. ✨",
      de: "🎄 Frohe Feiertage und ein gutes neues Jahr 2027! Bereiten Sie den Schulstart im Januar mit einer qualifizierten Lehrkraft vor. ✨",
      es: "🎄 ¡Felices fiestas y feliz año 2027! Prepare la vuelta al cole de enero con un profesor cualificado. ✨",
      ar: "🎄 أعياد سعيدة وسنة 2027 سعيدة! حضّروا لعودة يناير الدراسية مع معلّم مؤهَّل. ✨",
      zh: "🎄 节日快乐，2027 新年快乐！请在一月开学前为孩子找一位合格的教师。✨"
    };
    var piste = document.querySelector(".marquee-track");
    if (piste) {
      var msg = document.createElement("span");
      msg.className = "noel-msg";
      piste.insertBefore(msg, piste.firstChild);
      var langAffichee = "";
      var majMessage = function () {
        var l = (document.documentElement.lang || "fr").slice(0, 2).toLowerCase();
        if (!MSG[l]) l = "fr";
        if (l === langAffichee) return;
        langAffichee = l;
        msg.textContent = MSG[l];
      };
      majMessage();
      new MutationObserver(majMessage).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
      setInterval(majMessage, 1000);
    }

    /* 2. Guirlande et étoiles dans le héros */
    var hero = document.querySelector(".hero");
    if (hero) {
      if (getComputedStyle(hero).position === "static") hero.style.position = "relative";

      var garland = document.createElement("div");
      garland.className = "noel-garland";
      var couleurs = ["#FDB813", "#ffffff", "#FF8A00", "#FFD966"];
      var hote = document.querySelector(".navbar") || hero;
      if (getComputedStyle(hote).position === "static") hote.style.position = "relative";
      var largeur = hote.clientWidth || window.innerWidth;
      var nb = Math.max(8, Math.floor(largeur / 34));
      for (var i = 0; i < nb; i++) {
        var a = document.createElement("span");
        a.className = "noel-ampoule";
        var c = couleurs[i % couleurs.length];
        a.style.background = c;
        a.style.boxShadow = "0 0 8px " + c;
        a.style.left = (i + 0.5) * (100 / nb) + "%";
        a.style.top = (6 + 8 * Math.sin(i * 1.1)) + "px";
        a.style.animationDelay = (i * 0.23) + "s";
        garland.appendChild(a);
      }
      hote.appendChild(garland);

      var etoiles = document.createElement("div");
      etoiles.className = "noel-etoiles";
      for (var j = 0; j < 10; j++) {
        var e = document.createElement("span");
        e.className = "noel-etoile";
        e.textContent = "✦";
        e.style.top = (10 + Math.random() * 80) + "%";
        e.style.left = (3 + Math.random() * 92) + "%";
        e.style.fontSize = (10 + Math.random() * 8) + "px";
        e.style.animationDelay = (Math.random() * 2.4) + "s";
        etoiles.appendChild(e);
      }
      hero.appendChild(etoiles);
    }

    /* 3. Bonnet de Père Noël sur le logo */
    var logo = document.querySelector(".navbar .logo");
    var img = logo && logo.querySelector("img");
    if (logo && img) {
      if (getComputedStyle(logo).position === "static") logo.style.position = "relative";
      var bonnet = document.createElement("div");
      bonnet.className = "noel-bonnet";
      bonnet.innerHTML =
        '<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">' +
        '<path d="M8 44C14 20 30 8 52 14C46 20 48 34 56 44Z" fill="#D62828"/>' +
        '<rect x="4" y="42" width="56" height="12" rx="6" fill="#fff"/>' +
        '<circle cx="54" cy="14" r="7" fill="#fff"/></svg>';
      logo.appendChild(bonnet);

      function placer() {
        /* Réglage de la position du bonnet : modifiez 0.38 (gauche/droite) et -10 (haut/bas) */
        bonnet.style.left = (img.offsetLeft + img.offsetWidth * 0.38) + "px";
        bonnet.style.top = (img.offsetTop - 10) + "px";
      }
      if (img.complete) placer(); else img.addEventListener("load", placer);
      window.addEventListener("resize", placer);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
