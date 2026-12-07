/**
 * Progressive-enhancement AJAX submit for Netlify Forms
 * with inline confirmation messages in Spanish and English.
 */
(function () {
  function initNetlifyForms() {
    var forms = document.querySelectorAll("form.memorial-form");
    forms.forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var submitBtn = form.querySelector('button[type="submit"]');
        var statusBox = form.querySelector(".form-status");
        var sendingText = form.getAttribute("data-sending") || "Enviando...";
        var defaultText = submitBtn ? submitBtn.textContent : "";

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = sendingText;
        }
        if (statusBox) {
          statusBox.className = "form-status";
          statusBox.textContent = "";
        }

        var formData = new FormData(form);
        var encoded = new URLSearchParams(formData).toString();
        var postUrl = window.location.pathname || "/";

        fetch(postUrl, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encoded
        })
          .then(function (response) {
            if (!response.ok) {
              throw new Error("HTTP " + response.status);
            }
            form.reset();
            if (statusBox) {
              statusBox.className = "form-status is-success";
              statusBox.textContent =
                form.getAttribute("data-success") ||
                "Muchas gracias por su mensaje.";
            }
          })
          .catch(function () {
            if (statusBox) {
              statusBox.className = "form-status is-error";
              statusBox.textContent =
                form.getAttribute("data-error") ||
                "No se pudo enviar el mensaje. Por favor intente nuevamente.";
            }
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = defaultText;
            }
          });
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNetlifyForms);
  } else {
    initNetlifyForms();
  }
})();
