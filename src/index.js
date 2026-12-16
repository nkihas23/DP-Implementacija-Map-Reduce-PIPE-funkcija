import {loadData} from "./utils/loadData.js";
import { validatePlayers } from "./utils/validatePlayers.js";

try{
    const players = validatePlayers(await loadData());

    console.log("Broj ispraving igrača:", players.length);
} catch(error){
    console.error("Greška prilikom učitavanja podataka:", error.message);
    process.exitCode = 1;
}