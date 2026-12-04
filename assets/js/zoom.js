// Click-to-zoom for images marked data-zoomable (publication and project figures).
document.addEventListener("DOMContentLoaded", function () {
  if (!window.mediumZoom) return;
  window.medium_zoom = mediumZoom("[data-zoomable]", {
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee",
  });
});
