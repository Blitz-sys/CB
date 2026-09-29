const html = document.documentElement
let darkModeState = JSON.parse(localStorage.getItem("darkMode"))
function applyDarkMode() {
  if (JSON.parse(localStorage.getItem("darkMode"))) {
    html.id = ("dark-mode")
  }
  else {
    html.removeAttribute("id")
  }
}
applyDarkMode()
