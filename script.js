const footerYear = document.getElementById("current-year");
footerYear.textContent = new Date().getFullYear();

// visual theme (the starting theme is set by the inline script in index.html's <head>)
const themeToggleBtn = document.getElementById("theme-toggle");

themeToggleBtn.textContent =
  document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";

themeToggleBtn.addEventListener("click", () => {
  let theme = document.documentElement.getAttribute("data-theme");

  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    themeToggleBtn.textContent = "🌙";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    themeToggleBtn.textContent = "☀️";
  }
})
