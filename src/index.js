import { analyzePlayers } from "./analysis/playerAnalysis.js";
import { calculateDerivedStats } from "./analysis/playerTransformation.js";
import {loadData} from "./utils/loadData.js";
import { validatePlayers } from "./utils/validatePlayers.js";

try{
    const players = validatePlayers(await loadData());
    const report = analyzePlayers(players, 20);

    console.log("SAZETAK ANALIZE");
    console.table([report.summary]);

    console.log("VODECI IGRACI");
    for(const [statistics, player] of Object.entries(report.leaders)){
        console.log(`${statistics}: ${player ? player.name : "nema igraca"}`)
    }

    console.log("ANALIZA PO KLUBOVIMA");
    for(const team of report.teams){
        console.log(
            `${team.team}: ${team.playerCount} igraca, ` +
            `vodeci strijelac: ${team.topScorer.name} ` +
            `(${team.topScorer.ppg} PPG)`
        );
    }

    console.log(calculateDerivedStats(players));
} catch(error){
    console.error("Greška", error.message);
    process.exitCode = 1;
}