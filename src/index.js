import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { analyses } from "./ui/analysisDefinitions.js";
import { analyzePlayers } from "./analysis/playerAnalysis.js";
import { aggregatePlayerStats } from "./analysis/playerAggregations.js";
import { calculateDerivedStats } from "./analysis/playerTransformation.js";
import { classifyScorers } from "./analysis/playerPipelines.js";
import { loadData } from "./utils/loadData.js";
import { validatePlayers } from "./utils/validatePlayers.js";

const options = [
  ["map", "Map: poeni na 36 minuta"],
  ["reduce", "Reduce: sezonski zbrojevi"],
  ["pipe", "Pipe: top 10 poena na 36 minuta"],
  ["filter", "Filter: igrači s 20+ PPG"],
  ["groupBy", "GroupBy: igrači po klubu"],
  ["classification", "Klasifikacija strijelaca"],
  ["hidden", "Skriveni talenti"],
  ["defense", "Obrambena statistika"],
  ["aggregations", "Dodatne agregacije"],
  ["derived", "Izvedene statistike igrača"],
  ["report", "Cjelovita analiza igrača"],
];

const maxRows = 15;

function showTable(rows) {
  const displayRows = rows.slice(0, maxRows).map((row) =>
    Object.fromEntries(
      Object.entries(row).map(([field, value]) => [
        field,
        Number.isFinite(value) ? Math.round((value + Number.EPSILON) * 10) / 10 : value,
      ]),
    ),
  );
  console.table(displayRows);
  if (rows.length > maxRows) console.log(`Prikazano ${maxRows} od ${rows.length} redaka.`);
}
function showAnalysis(key, players) {
  console.log(`\n${options.find(([name]) => name === key)[1]}`);
  if (key === "aggregations") {
    console.table([aggregatePlayerStats(players)]);
  } else if (key === "derived") {
    showTable(calculateDerivedStats(players));
  } else if (key === "report") {
    const report = analyzePlayers(players, 20);
    console.log("Sažetak (igrači s najmanje 20 utakmica)");
    console.table([report.summary]);
    console.log("Vodeći igrači");
    console.table(Object.entries(report.leaders).map(([statistic, player]) => ({
      statistic,
      player: player?.name ?? "Nema igrača",
    })));
    console.log("Analiza po klubovima");
    console.table(report.teams.map(({ team, playerCount, topScorer }) => ({
      team,
      playerCount,
      topScorer: topScorer?.name ?? "Nema igrača",
      ppg: topScorer?.ppg ?? null,
    })));
  } else if (key === "classification") {
    const result = classifyScorers(players);
    console.log("Pragovi klasifikacije");
    console.table([result.thresholds]);
    console.log("Sažetak kategorija");
    console.table(result.categories);
    console.log("Igrači po kategorijama");
    showTable(result.players);
  } else {
    showTable(analyses[key].run(players));
  }
}

function showMenu() {
  console.log("\nOdaberi analizu:");
  options.forEach(([key, title], index) => console.log(`${index + 1}. ${title} (${key})`));
  console.log("0. Izlaz");
}

function resolveOption(input) {
  const value = input.trim();
  if (/^\d+$/.test(value)) return options[Number(value) - 1]?.[0];
  return options.find(([key]) => key.toLowerCase() === value.toLowerCase())?.[0];
}

try {
  const players = validatePlayers(await loadData());
  console.log(`Učitano ${players.length} igrača.`);
  const argument = process.argv[2];
  if (argument) {
    if (argument === "--help" || argument === "-h") {
      showMenu();
    } else if (argument === "all") {
      for (const [key] of options) showAnalysis(key, players);
    } else {
      const key = resolveOption(argument);
      if (!key) throw new Error(`Nepoznata opcija: ${argument}. Pokreni npm start -- --help.`);
      showAnalysis(key, players);
    }
  } else {
    const terminal = createInterface({ input: stdin, output: stdout });
    try {
      while (true) {
        showMenu();
        const answer = (await terminal.question("Unesi broj ili naziv: ")).trim();
        if (answer === "0" || answer.toLowerCase() === "exit") break;
        const key = resolveOption(answer);
        if (!key) {
          console.log("Nepoznata opcija. Odaberi broj ili naziv iz izbornika.");
          continue;
        }
        showAnalysis(key, players);
      }
    } finally {
      terminal.close();
    }
  }
} catch (error) {
  console.error(`Greška: ${error.message}`);
  process.exitCode = 1;
}
