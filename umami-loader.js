// Loads Umami's tracking script using the values in config.js,
// so the URL and Website ID only need to be set in one place.
(function () {
  var url = (window.UMAMI_URL || "").replace(/\/+$/, "");
  var id = window.UMAMI_WEBSITE_ID || "";
  if (!url || url.indexOf("YOUR-UMAMI-URL") !== -1 || !id || id.indexOf("PASTE") !== -1) {
    // Show the yellow banner once the page has loaded
    document.addEventListener("DOMContentLoaded", function () {
      var banner = document.getElementById("setup-banner");
      if (banner) banner.hidden = false;
    });
    console.warn("Umami not configured: edit config.js");
    return;
  }

  var s = document.createElement("script");
  s.defer = true;
  s.src = url + "/script.js";
  s.setAttribute("data-website-id", id);
  document.head.appendChild(s);
})();
