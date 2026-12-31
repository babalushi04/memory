import "@fontsource/almarai/400.css";
import "@fontsource/red-rose/700.css";
import "./styles/main.scss";

const APP = document.getElementById("app") as HTMLElement;

/** Starts the app. */
function init(): void {
  APP.innerHTML = renderHome();
}

/** Returns the HTML of the home screen. */
function renderHome(): string {
  return `
    <section class="home">
      <p class="home__subtitle">It's play time.</p>
      <h1 class="home__title">Ready to play?</h1>
      <button class="play-button" type="button">Play</button>
    </section>
  `;
}

init();
