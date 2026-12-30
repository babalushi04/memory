import "./styles/main.scss";

const APP = document.getElementById("app") as HTMLElement;

/** Starts the app. */
function init(): void {
  APP.innerHTML = renderHome();
}

/** Returns the HTML of the home screen. */
function renderHome(): string {
  return "<h1>Ready to play?</h1>";
}

init();
