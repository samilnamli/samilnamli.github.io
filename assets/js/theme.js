// Light / dark / system theme toggle, compatible with al-folio's CSS
// (html[data-theme] picks the palette, html[data-theme-setting] picks the toggle icon).
(function () {
  var KEY = "theme";

  function getSetting() {
    var s = null;
    try {
      s = localStorage.getItem(KEY);
    } catch (e) {}
    return s === "dark" || s === "light" || s === "system" ? s : "system";
  }

  function computed(setting) {
    if (setting === "system") {
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return setting;
  }

  function apply(animate) {
    var root = document.documentElement;
    var setting = getSetting();
    if (animate) {
      root.classList.add("transition");
      window.setTimeout(function () {
        root.classList.remove("transition");
      }, 500);
    }
    root.setAttribute("data-theme-setting", setting);
    root.setAttribute("data-theme", computed(setting));
    if (window.medium_zoom) {
      window.medium_zoom.update({ background: getComputedStyle(root).getPropertyValue("--global-bg-color") + "ee" });
    }
  }

  window.determineComputedTheme = function () {
    return computed(getSetting());
  };

  window.toggleThemeSetting = function () {
    var s = getSetting();
    var next = s === "system" ? "light" : s === "light" ? "dark" : "system";
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {}
    apply(true);
  };

  window.initTheme = function () {
    apply(false);
    document.addEventListener("DOMContentLoaded", function () {
      var btn = document.getElementById("light-toggle");
      if (btn) btn.addEventListener("click", window.toggleThemeSetting);
    });
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function () {
        apply(false);
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  };
})();
