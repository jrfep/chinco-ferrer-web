/**
 * Smart ES <-> EN language switcher for equivalent pages.
 * Keeps the visitor on the matching section when toggling languages.
 */
(function () {
  var esToEn = {
    "": "en/index.html",
    "index.html": "en/index.html",
    "biografia.html": "en/biography.html",
    "trayectoria.html": "en/career.html",
    "testimonios.html": "en/testimonials.html",
    "galeria.html": "en/gallery.html",
    "cronologia.html": "en/timeline.html"
  };

  var enToEs = {
    "": "../index.html",
    "index.html": "../index.html",
    "biography.html": "../biografia.html",
    "career.html": "../trayectoria.html",
    "testimonials.html": "../testimonios.html",
    "gallery.html": "../galeria.html",
    "timeline.html": "../cronologia.html"
  };

  function updateLanguageLinks() {
    var path = window.location.pathname || "/";
    var parts = path.split("/").filter(Boolean);
    var isEn = parts.indexOf("en") !== -1;
    var last = parts.length > 0 ? parts[parts.length - 1] : "index.html";
    if (last === "en") {
      last = "index.html";
    }
    if (last.indexOf(".") === -1 && last !== "") {
      last = last + ".html";
    }

    var target = isEn ? (enToEs[last] || "../index.html") : (esToEn[last] || "en/index.html");
    var links = document.querySelectorAll(".navbar a.nav-link, .nav-footer a");
    links.forEach(function (link) {
      var text = (link.textContent || "").trim().toLowerCase();
      if (
        text === "english" ||
        text === "español" ||
        text === "english version" ||
        text === "versión en español"
      ) {
        link.setAttribute("href", target);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateLanguageLinks);
  } else {
    updateLanguageLinks();
  }
})();
