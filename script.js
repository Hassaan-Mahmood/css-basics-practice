const themeButton = document.querySelector("#theme-button");
const themeMessage = document.querySelector("#theme-message");

themeButton.addEventListener("click", () => {
  const sunset = document.body.classList.toggle("sunset-theme");
  themeButton.textContent = sunset ? "Switch to daylight theme" : "Switch to sunset theme";
  themeButton.setAttribute("aria-pressed", String(sunset));
  themeMessage.textContent = sunset
    ? "Sunset theme is on. Notice how the same borders, spacing, shadows, and paragraph styles still shape the page."
    : "Daylight theme is back. The button changed the mood while keeping every styled element easy to compare.";
});
