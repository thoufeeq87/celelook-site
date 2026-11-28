// ============ EDIT THESE TWO LINES BEFORE GOING LIVE ============
// WhatsApp number: digits only, with country code, no + or spaces (UAE example: 971501234567)
var WHATSAPP_NUMBER = "971000000000";
// Email that receives enquiries
var CONTACT_EMAIL = "hello@celelook.com";
// =================================================================

(function () {
  var form = document.getElementById("lead-form");
  var mailLink = document.getElementById("mail-link");
  var waFloat = document.getElementById("wa-float");
  document.getElementById("year").textContent = new Date().getFullYear();

  waFloat.href = "https://wa.me/" + 971508916886 + "?text=" +
    encodeURIComponent("Hi Celelook, I'd like a free ad concept.");

  function buildMessage() {
    var d = new FormData(form);
    var lines = [
      "Hi Celelook, I'd like a free ad concept.",
      "",
      "Name: " + (d.get("name") || ""),
      "Business: " + (d.get("business") || "-"),
      "Website/Instagram: " + (d.get("link") || "-"),
      "Need: " + (d.get("need") || "-"),
      "Monthly ad budget: " + (d.get("budget") || "Not sure"),
      "Contact: " + (d.get("contact") || "")
    ];
    return lines.join("\n");
  }

  function valid() {
    var ok = true;
    ["name", "need", "contact"].forEach(function (n) {
      var el = form.elements[n];
      var bad = !el.value.trim();
      el.classList.toggle("err", bad);
      if (bad) ok = false;
    });
    return ok;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!valid()) return;
    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(buildMessage());
    window.open(url, "_blank", "noopener");
  });

  mailLink.addEventListener("click", function (e) {
    e.preventDefault();
    if (!valid()) return;
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent("Free ad concept request") +
      "&body=" + encodeURIComponent(buildMessage());
  });
})();
