const htmlClass = document.documentElement.classList;
const darkModeButton = document.getElementById("darkModeButton");

if (localStorage.getItem("darkMode") === "true") {
  htmlClass.add("darkmode");
}

darkModeButton?.addEventListener("click", () => {
  htmlClass.toggle("darkmode");
  localStorage.setItem("darkMode", htmlClass.contains("darkmode") ? "true" : "false");
});
