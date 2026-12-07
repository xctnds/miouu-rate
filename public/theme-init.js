(function () {
  var THEME_STORAGE_KEY = "miouu-theme";
  var THEME_COLORS = {
    light: "#f5f7fb",
    dark: "#0b1120"
  };

  var theme = null;
  try {
    var saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      theme = saved;
    }
  } catch (e) {
    // Ignore storage errors in restricted browsing contexts.
  }

  if (!theme) {
    theme =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }

  document.documentElement.dataset.theme = theme;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", THEME_COLORS[theme]);
  }
})();
