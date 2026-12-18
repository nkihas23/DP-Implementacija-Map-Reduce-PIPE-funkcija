export function validatePlayers(players) {
  if (!Array.isArray(players)) {
    throw new TypeError("Podaci moraju biti niz igrača");
  }

  const ids = new Set();

  const nonNegativeFields = [
    "ppg",
    "rpg",
    "apg",
    "spg",
    "bpg",
    "mpg",
    "tovpg",
    "orebpg",
    "drebpg",
    "fgmPg",
    "fgaPg",
    "threePmPg",
    "threePaPg",
    "ftmPg",
    "ftaPg",
    "trueShootingPct",
    "effectiveFgPct",
    "offensiveRating",
    "defensiveRating",
  ];

  const percentageFields = [
    "fgPct",
    "threePtPct",
    "ftPct",
    "usagePct",
    "assistPct",
    "reboundPct",
  ];

  const signedFields = ["netRating", "plusMinusPg"];

  const integerFields = {
    age: 1,
    teamCount: 1,
    totalPoints: 0,
    totalRebounds: 0,
    totalAssists: 0,
    totalSteals: 0,
    totalBlocks: 0,
    totalTurnovers: 0,
    doubleDoubles: 0,
    tripleDoubles: 0,
  };

  for (let i = 0; i < players.length; i++) {
    const player = players[i];
    const label = `Igrač na indeksu ${i}`;

    if (
      player === null ||
      typeof player !== "object" ||
      Array.isArray(player)
    ) {
      throw new TypeError(`${label} mora biti objekat`);
    }

    if (!Number.isSafeInteger(player.id) || player.id <= 0) {
      throw new TypeError(`${label}: id mora biti pozitivan cijeli broj`);
    }

    if (ids.has(player.id)) {
      throw new TypeError(`${label}: id ${player.id} se ponavlja`);
    }

    ids.add(player.id);

    for (const field of ["name", "team"]) {
      if (typeof player[field] !== "string" || player[field].trim() === "") {
        throw new TypeError(`${label}: ${field} mora biti neprazan tekst`);
      }
    }

    if (!Number.isSafeInteger(player.gamesPlayed) || player.gamesPlayed <= 0) {
      throw new TypeError(
        `${label}: gamesPlayed mora biti pozitivan cijeli broj`,
      );
    }

    for (const field of nonNegativeFields) {
      if (!Number.isFinite(player[field]) || player[field] < 0) {
        throw new TypeError(
          `${label}: ${field} mora biti konačan, nenegativan broj`,
        );
      }
    }

    for (const field of percentageFields) {
      if (
        !Number.isFinite(player[field]) ||
        player[field] < 0 ||
        player[field] > 100
      ) {
        throw new TypeError(`${label}: ${field} mora biti broj od 0 do 100`);
      }
    }

    for (const field of signedFields) {
      if (!Number.isFinite(player[field])) {
        throw new TypeError(`${label}: ${field} mora biti konačan broj`);
      }
    }

    for (const [field, minimum] of Object.entries(integerFields)) {
      if (!Number.isSafeInteger(player[field]) || player[field] < minimum) {
        throw new TypeError(
          `${label}: ${field} mora biti cijeli broj >= ${minimum}`,
        );
      }
    }
  }

  return players;
}
