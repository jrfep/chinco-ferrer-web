/**
 * Smart ES <-> EN <-> DE language switcher for equivalent pages.
 * Keeps the visitor on the matching section when switching between any of the three languages.
 */
(function () {
  var pages = [
    { es: "index.html", en: "index.html", de: "index.html" },
    { es: "biografia.html", en: "biography.html", de: "biografie.html" },
    { es: "trayectoria.html", en: "career.html", de: "werdegang.html" },
    { es: "testimonios.html", en: "testimonials.html", de: "stimmen.html" },
    { es: "galeria.html", en: "gallery.html", de: "galerie.html" },
    { es: "cronologia.html", en: "timeline.html", de: "chronologie.html" }
  ];

  function detectContext() {
    var path = window.location.pathname || "/";
    var parts = path.split("/").filter(Boolean);
    var lang = "es";
    if (parts.indexOf("en") !== -1) {
      lang = "en";
    } else if (parts.indexOf("de") !== -1) {
      lang = "de";
    }

    var last = parts.length > 0 ? parts[parts.length - 1] : "index.html";
    if (last === "en" || last === "de" || last === "") {
      last = "index.html";
    }
    if (last.indexOf(".") === -1) {
      last = last + ".html";
    }

    var entry = pages[0];
    for (var i = 0; i < pages.length; i++) {
      if (pages[i][lang] === last) {
        entry = pages[i];
        break;
      }
    }
    return { lang: lang, entry: entry };
  }

  function buildHref(currentLang, targetLang, entry) {
    var file = entry[targetLang] || "index.html";
    if (currentLang === targetLang) {
      return file;
    }
    if (currentLang === "es") {
      return targetLang + "/" + file;
    }
    if (targetLang === "es") {
      return "../" + file;
    }
    return "../" + targetLang + "/" + file;
  }

  function updateLanguageLinks() {
    var ctx = detectContext();
    var links = document.querySelectorAll(
      ".navbar .dropdown-menu a.dropdown-item, .navbar a.nav-link, .nav-footer a"
    );
    links.forEach(function (link) {
      var text = (link.textContent || "").trim().toLowerCase();
      if (text === "español" || text === "versión en español") {
        link.setAttribute("href", buildHref(ctx.lang, "es", ctx.entry));
      } else if (text === "english" || text === "english version") {
        link.setAttribute("href", buildHref(ctx.lang, "en", ctx.entry));
      } else if (text === "deutsch" || text === "deutsche version") {
        link.setAttribute("href", buildHref(ctx.lang, "de", ctx.entry));
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateLanguageLinks);
  } else {
    updateLanguageLinks();
  }
})();
