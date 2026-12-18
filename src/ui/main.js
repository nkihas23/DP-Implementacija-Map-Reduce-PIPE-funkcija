import "../styles/main.css";

import playersData from "../../data/nba_players_2024_25.json";
import { validatePlayers } from "../utils/validatePlayers.js";

import { analyses } from "./analysisDefinitions.js";
import { createNavigation } from "./navigation.js";
import { createViewSwitcher } from "./viewSwitcher.js";
import { createTable } from "./tableRender.js";

const get = (id) => document.getElementById(id);

function initializeApp() {
  const players = validatePlayers(playersData);
  let activeAnalysis = "map";

  const table = createTable({
    container: get("table-container"),
    searchInput: get("search"),
    previousButton: get("previous"),
    nextButton: get("next"),
    pageStatus: get("page-status"),
  });

  const viewSwitcher = createViewSwitcher(get("view-buttons"));

  const navigation = createNavigation(
    get("navigation"),
    analyses,
    selectAnalysis,
  );

  function selectAnalysis(key) {
    activeAnalysis = key;
    const analysis = analyses[key];

    get("title").textContent = analysis.title;
    get("description").textContent = analysis.description;
    get("code").textContent = analysis.code;
    get("result-count").textContent = "0";

    get("status").textContent = "Odaberi Pokreni analizu za prikaz rezultata";
    get("steps").replaceChildren();

    for (const text of analysis.steps) {
      const item = document.createElement("li");
      item.textContent = text;
      get("steps").append(item);
    }

    navigation.setActive(key);
    viewSwitcher.show("results");
    table.setRows([], analysis.title);
  }

  function runAnalysis() {
    const analysis = analyses[activeAnalysis];

    try {
      const rows = analysis.run(players);

      get("result-count").textContent = rows.length;
      get("status").textContent = "Analiza je završena.";

      table.setRows(rows, analysis.title);
      viewSwitcher.show("results");
    } catch (error) {
      get("result-count").textContent = "0";
      get("status").textContent = `Greška: ${error.message}`;

      table.setRows([], analysis.title);
      viewSwitcher.show("results");
    }
  }

  get("player-count").textContent = players.length;
  get("run").addEventListener("click", runAnalysis);

  selectAnalysis("map");
}

try {
  initializeApp();
} catch (error) {
  get("status").textContent =
    `Aplikacija se ne može pokrenuti: ${error.message}`;

  get("run").disabled = true;
}