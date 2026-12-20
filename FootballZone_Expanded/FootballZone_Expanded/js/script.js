// FootballZone interactive features

document.addEventListener("DOMContentLoaded", function () {
  // Show the current year in every page footer.
  document.querySelectorAll(".year").forEach(function (item) {
    item.textContent = new Date().getFullYear();
  });

  // Mobile navigation menu.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });
  }

  // Theme choice is remembered in this browser.
  const themeButton = document.querySelector(".theme-toggle");
  if (localStorage.getItem("footballzone-theme") === "light") {
    document.body.classList.add("light-theme");
  }

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      document.body.classList.toggle("light-theme");
      const theme = document.body.classList.contains("light-theme") ? "light" : "dark";
      localStorage.setItem("footballzone-theme", theme);
    });
  }

  // Search clubs by the words in each card.
  const teamSearch = document.getElementById("teamSearch");
  if (teamSearch) {
    const cards = Array.from(document.querySelectorAll("#teamGrid .team-card"));
    const count = document.getElementById("teamCount");
    const empty = document.getElementById("teamEmpty");

    teamSearch.addEventListener("input", function () {
      const query = teamSearch.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(function (card) {
        const matches = card.dataset.search.includes(query);
        card.hidden = !matches;
        if (matches) visible++;
      });
      count.textContent = visible + (visible === 1 ? " team" : " teams");
      empty.hidden = visible !== 0;
    });
  }

  // Search players and restore saved favourites.
  const playerSearch = document.getElementById("playerSearch");
  if (playerSearch) {
    const cards = Array.from(document.querySelectorAll("#playerGrid .player-card"));
    const count = document.getElementById("playerCount");
    const empty = document.getElementById("playerEmpty");

    cards.forEach(function (card) {
      const button = card.querySelector(".favorite-btn");
      const playerName = card.querySelector("h3").textContent;
      const saved = JSON.parse(localStorage.getItem("footballzone-favourites") || "[]");
      if (saved.includes(playerName)) setFavourite(button, true);

      button.addEventListener("click", function () {
        setFavourite(button, button.getAttribute("aria-pressed") !== "true");
        const current = JSON.parse(localStorage.getItem("footballzone-favourites") || "[]");
        const updated = button.getAttribute("aria-pressed") === "true"
          ? Array.from(new Set(current.concat(playerName)))
          : current.filter(function (name) { return name !== playerName; });
        localStorage.setItem("footballzone-favourites", JSON.stringify(updated));
      });
    });

    playerSearch.addEventListener("input", function () {
      const query = playerSearch.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(function (card) {
        const matches = card.dataset.search.includes(query);
        card.hidden = !matches;
        if (matches) visible++;
      });
      count.textContent = visible + (visible === 1 ? " player" : " players");
      empty.hidden = visible !== 0;
    });
  }

  // Filter sample fixtures by competition and team name.
  const fixtureSearch = document.getElementById("fixtureSearch");
  const leagueFilter = document.getElementById("leagueFilter");
  const resetButton = document.getElementById("resetFilters");

  if (fixtureSearch && leagueFilter) {
    const rows = Array.from(document.querySelectorAll("#fixtureBody tr"));
    const empty = document.getElementById("fixtureEmpty");

    function filterFixtures() {
      const query = fixtureSearch.value.trim().toLowerCase();
      const league = leagueFilter.value;
      let visible = 0;

      rows.forEach(function (row) {
        const leagueMatches = league === "all" || row.dataset.league === league;
        const teamMatches = row.dataset.teams.includes(query);
        const show = leagueMatches && teamMatches;
        row.hidden = !show;
        if (show) visible++;
      });
      empty.hidden = visible !== 0;
    }

    fixtureSearch.addEventListener("input", filterFixtures);
    leagueFilter.addEventListener("change", filterFixtures);

    if (resetButton) {
      resetButton.addEventListener("click", function () {
        fixtureSearch.value = "";
        leagueFilter.value = "all";
        filterFixtures();
      });
    }
  }
});

function setFavourite(button, isFavourite) {
  button.setAttribute("aria-pressed", String(isFavourite));
  button.classList.toggle("is-favorite", isFavourite);
  button.textContent = isFavourite ? "♥" : "♡";
}
