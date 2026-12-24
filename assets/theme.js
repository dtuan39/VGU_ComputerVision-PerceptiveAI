// Use the device setting until a theme has been chosen on this device.
try {
  const theme = localStorage.getItem("vgu-coursework-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch { /* The page also works with storage disabled. */ }

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme");
  const preference = window.matchMedia("(prefers-color-scheme: dark)");

  function syncTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : preference.matches;
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
  }

  themeButton.addEventListener("click", () => {
    root.dataset.theme = themeButton.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    syncTheme();
    try { localStorage.setItem("vgu-coursework-theme", root.dataset.theme); } catch {}
  });
  preference.addEventListener?.("change", syncTheme);
  syncTheme();
  themeButton.hidden = false;
});
