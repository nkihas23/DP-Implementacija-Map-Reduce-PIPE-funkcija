import { analyzePlayers } from "./analysis/playerAnalysis.js";
import { calculateDerivedStats } from "./analysis/playerTransformation.js";
import {
    classifyScorers,
    findHiddenTalents,
    findTopDefensivePlayers
} from "./analysis/playerPipelines.js";
import { map } from "./functional/map.js";
import {loadData} from "./utils/loadData.js";
import { validatePlayers } from "./utils/validatePlayers.js";

try{
    const players = validatePlayers(await loadData());
    // const report = analyzePlayers(players, 20);

    // console.log("SAZETAK ANALIZE");
    // console.table([report.summary]);

    // console.log("VODECI IGRACI");
    // for(const [statistics, player] of Object.entries(report.leaders)){
    //     console.log(`${statistics}: ${player ? player.name : "nema igraca"}`)
    // }

    // console.log("ANALIZA PO KLUBOVIMA");
    // for(const team of report.teams){
    //     console.log(
    //         `${team.team}: ${team.playerCount} igraca, ` +
    //         `vodeci strijelac: ${team.topScorer.name} ` +
    //         `(${team.topScorer.ppg} PPG)`
    //     );
    // }

    // console.log(calculateDerivedStats(players));

    const classification = classifyScorers(players);

    console.log("PRAGOVI KLASIFIKACIJE");
    console.table([classification.thresholds]);

    console.log("SAZETAK KATEGORIJA");
    console.table(classification.categories);

    console.log("KLASIFIKACIJA IGRACA");
    console.table(classification.players);

    console.log("IGRACI S MALOM MINUTAZOM I VISOKOM PRODUKCIJOM");
    console.table(findHiddenTalents(players));


    const defenders = findTopDefensivePlayers(players);

    console.log("TOP 10 PREMA UKRADENIM LOPTAMA I BLOKADAMA NA 36 MINUTA");

    console.table(
        map(
            player => ({
                name: player.name,
                team: player.team,
                spg: player.spg,
                bpg: player.bpg,
                stocksPer36: player.stocksPer36.toFixed(1),
                defensiveRating: player.defensiveRating,
                drebpg: player.drebpg,
                reboundPct: player.reboundPct
            }),
            defenders
        )
    );
} catch(error){
    console.error("Greška", error.message);
    process.exitCode = 1;
}