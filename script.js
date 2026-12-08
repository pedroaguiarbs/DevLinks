const themeSwitch = document.querySelector("#switch button");

themeSwitch.addEventListener("click", () => {
  const lightTheme = document.documentElement.classList.toggle("light");
  themeSwitch.setAttribute("aria-pressed", String(!lightTheme));
});
