import { map } from "../functional/map.js";
import { reduce } from "../functional/reduce.js";
import { pipe } from "../functional/pipe.js";
import { filter } from "../functional/filter.js";
import { groupBy } from "../functional/groupBy.js";

import {
  classifyScorers,
  findHiddenTalents,
  findTopDefensivePlayers,
} from "../analysis/playerPipelines.js";

const topPer36 = pipe(
  (data) =>
    filter((player) => player.gamesPlayed >= 20 && player.mpg >= 15, data),
  (data) =>
    map(
      (player) => ({
        name: player.name,
        team: player.team,
        pointsPer36: (player.ppg / player.mpg) * 36,
      }),
      data,
    ),
  (data) =>
    [...data].sort((a, b) => b.pointsPer36 - a.pointsPer36).slice(0, 10),
);

export const analyses = {
  map: {
    title: "Map",
    description: "Preračunavanje poena igrača na 36 minuta.",
    run: (data) =>
      map(
        (player) => ({
          name: player.name,
          team: player.team,
          mpg: player.mpg,
          ppg: player.ppg,
          pointsPer36: player.mpg > 0 ? (player.ppg / player.mpg) * 36 : null,
        }),
        data,
      ),
    code: map.toString(),
    steps: [
      "Učitaj validirane NBA podatke.",
      "Primijeni transformaciju na svakog igrača.",
      "Vrati novi niz s poenima na 36 minuta.",
    ],
  },

  reduce: {
    title: "Reduce",
    description: "Zbrajanje sezonskih poena, asistencija i skokova.",
    run: (data) => [
      reduce(
        (acc, player) => ({
          playerCount: acc.playerCount + 1,
          totalPoints: acc.totalPoints + player.totalPoints,
          totalAssists: acc.totalAssists + player.totalAssists,
          totalRebounds: acc.totalRebounds + player.totalRebounds,
        }),
        {
          playerCount: 0,
          totalPoints: 0,
          totalAssists: 0,
          totalRebounds: 0,
        },
        data,
      ),
    ],
    code: reduce.toString(),
    steps: [
      "Postavi početne zbrojeve na nulu.",
      "Prođi kroz igrače i ažuriraj akumulator.",
      "Vrati objekt sa sezonskim zbrojevima.",
    ],
  },

  pipe: {
    title: "Pipe",
    description: "Top 10 igrača prema poenima na 36 minuta.",
    run: topPer36,
    code: pipe.toString(),
    steps: [
      "Odaberi igrače s najmanje 20 utakmica i 15 MPG.",
      "Izračunaj poene na 36 minuta.",
      "Sortiraj rezultate silazno.",
      "Izdvoji prvih deset igrača.",
    ],
  },

  filter: {
    title: "Filter",
    description: "Igrači s najmanje 30 utakmica i 20 PPG.",
    run: (data) =>
      map(
        (player) => ({
          name: player.name,
          team: player.team,
          gamesPlayed: player.gamesPlayed,
          ppg: player.ppg,
        }),
        filter((player) => player.gamesPlayed >= 30 && player.ppg >= 20, data),
      ),
    code: filter.toString(),
    steps: [
      "Provjeri broj utakmica i PPG svakog igrača.",
      "Zadrži igrače koji zadovoljavaju oba uvjeta.",
      "Izdvoji podatke za prikaz.",
    ],
  },

  groupBy: {
    title: "GroupBy",
    description: "Grupiranje prema posljednjem klubu u sezoni.",
    run: (data) =>
      map(
        ([team, members]) => ({
          team,
          playerCount: members.length,
          averagePpg:
            reduce((total, player) => total + player.ppg, 0, members) /
            members.length,
        }),
        Object.entries(groupBy((player) => player.team, data)),
      ),
    code: groupBy.toString(),
    steps: [
      "Odredi ključ grupe iz polja team.",
      "Smjesti igrače u odgovarajuće grupe.",
      "Izračunaj broj igrača i prosjek njihovih PPG vrijednosti.",
    ],
  },

  classification: {
    title: "Klasifikacija strijelaca",
    description: "Kategorije prema PPG-u i TS%. Najmanje 30 utakmica i 15 MPG.",
    run: (data) => classifyScorers(data).players,
    code: classifyScorers.toString(),
    steps: [
      "Filtriraj igrače prema utakmicama i minutaži.",
      "Izračunaj prosječni PPG i TS%.",
      "Dodijeli kategoriju svakom igraču.",
      "Grupiraj igrače i izračunaj sažetke kategorija.",
    ],
  },

  hidden: {
    title: "Skriveni talenti",
    description:
      "Najmanje 30 utakmica, 10 do 20 MPG i najmanje 20 poena na 36 minuta.",
    run: findHiddenTalents,
    code: findHiddenTalents.toString(),
    steps: [
      "Odaberi igrače s manjom minutažom.",
      "Preračunaj statistike na 36 minuta.",
      "Zadrži igrače s najmanje 20 poena na 36 minuta.",
      "Prikaži do deset najbolje rangiranih igrača.",
    ],
  },

  defense: {
    title: "Obrambene statistike",
    description:
      "Top 10 prema ukradenim loptama i blokadama na 36 minuta. " +
      "Najmanje 40 utakmica i 15 MPG. Pokazatelj ne opisuje svu obrambenu kvalitetu.",
    run: findTopDefensivePlayers,
    code: findTopDefensivePlayers.toString(),
    steps: [
      "Odaberi igrače s dovoljnom minutažom.",
      "Izračunaj (SPG + BPG) / MPG x 36.",
      "Sortiraj rezultate silazno.",
      "Prikaži prvih deset igrača.",
    ],
  },
};
