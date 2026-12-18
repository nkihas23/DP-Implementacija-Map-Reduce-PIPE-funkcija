import { filter } from "../functional/filter.js";

const labels = {
  name: "Igrač",
  team: "Klub",
  gamesPlayed: "Utakmice",
  mpg: "MPG",
  ppg: "PPG",
  spg: "SPG",
  bpg: "BPG",
  pointsPer36: "PTS/36",
  reboundsPer36: "REB/36",
  assistsPer36: "AST/36",
  stocksPer36: "STL + BLK / 36",
  trueShootingPct: "TS%",
  defensiveRating: "DEF RTG",
  drebpg: "DREB",
  reboundPct: "REB%",
  category: "Kategorija",
  playerCount: "Broj igrača",
  totalPoints: "Ukupno poena",
  totalAssists: "Ukupno asistencija",
  totalRebounds: "Ukupno skokova",
  averagePpg: "Prosječni PPG igrača"
};

function formatValue(value) {
  if (value === null || value === undefined) {
    return "—";
  }

  if (typeof value === "number") {
    return value.toLocaleString("hr-HR", {
      maximumFractionDigits: 1
    });
  }

  return String(value);
}

export function createTable({
  container,
  searchInput,
  previousButton,
  nextButton,
  pageStatus,
  pageSize = 15
}) {
  let rows = [];
  let page = 0;
  let title = "Rezultati analize";

  function render() {
    const query = searchInput.value
      .trim()
      .toLocaleLowerCase("hr");

    const matchingRows = filter(
      row => Object.values(row).some(
        value => String(value)
          .toLocaleLowerCase("hr")
          .includes(query)
      ),
      rows
    );

    const pageCount = Math.max(
      1,
      Math.ceil(matchingRows.length / pageSize)
    );

    page = Math.max(0, Math.min(page, pageCount - 1));

    const visibleRows = matchingRows.slice(
      page * pageSize,
      (page + 1) * pageSize
    );

    container.replaceChildren();

    if (visibleRows.length === 0) {
      const message = document.createElement("p");

      message.className =
        "p-8 text-center text-sm text-zinc-400";
      message.textContent = "Nema rezultata za prikaz.";

      container.append(message);
    } else {
      renderRows(visibleRows);
    }

    pageStatus.textContent =
      `${page + 1} / ${pageCount} · ${matchingRows.length} rezultata`;

    previousButton.disabled = page === 0;
    nextButton.disabled = page >= pageCount - 1;
  }

  function renderRows(visibleRows) {
    const columns = Object.keys(visibleRows[0]);
    const table = document.createElement("table");

    table.className =
      "w-full border-separate border-spacing-0 whitespace-nowrap text-sm";

    const caption = document.createElement("caption");
    caption.className = "sr-only";
    caption.textContent = title;
    table.append(caption);

    const headerRow = table.createTHead().insertRow();

    for (const key of columns) {
      const cell = document.createElement("th");

      cell.scope = "col";
      cell.className =
        "sticky top-0 z-10 border-b border-zinc-800 " +
        "bg-zinc-800 px-5 py-3 text-left text-xs text-zinc-400";
      cell.textContent = labels[key] ?? key;

      headerRow.append(cell);
    }

    const body = table.createTBody();

    for (const row of visibleRows) {
      const tr = body.insertRow();

      for (let i = 0; i < columns.length; i++) {
        const key = columns[i];
        const cell = document.createElement(i === 0 ? "th" : "td");

        if (i === 0) {
          cell.scope = "row";
        }

        cell.className =
          "border-b border-zinc-800 px-5 py-4 text-left font-normal";

        if (typeof row[key] === "number") {
          cell.className += " tabular-nums";
        }

        cell.textContent = formatValue(row[key]);
        tr.append(cell);
      }
    }

    container.append(table);
  }

  searchInput.addEventListener("input", () => {
    page = 0;
    render();
  });

  previousButton.addEventListener("click", () => {
    page--;
    render();
  });

  nextButton.addEventListener("click", () => {
    page++;
    render();
  });

  return {
    setRows(data, caption = "Rezultati analize") {
      rows = data;
      title = caption;
      page = 0;
      searchInput.value = "";
      render();
    }
  };
}