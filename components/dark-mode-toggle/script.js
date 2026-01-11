const KEY = "css-micro-ui-theme";
const btn = document.getElementById("toggle");

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
}

const saved = localStorage.getItem(KEY);
applyTheme(saved || "dark");

btn.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  const next = isLight ? "dark" : "light";
  localStorage.setItem(KEY, next);
  applyTheme(next);
});
