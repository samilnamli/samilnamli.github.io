// Open links to other websites in a new tab (same behaviour as al-folio).
document.addEventListener("DOMContentLoaded", function () {
  var links = document.querySelectorAll('a[href^="http"]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (a.hostname && a.hostname !== window.location.hostname && !a.hasAttribute("target")) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "external noopener");
    }
  }
});
