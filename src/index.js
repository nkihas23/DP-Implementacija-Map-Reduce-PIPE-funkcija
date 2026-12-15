import {loadData} from "./utils/loadData.js";

try{
    const players = await loadData();

    console.log("Broj učitanih igrača:", players.length);
    console.log("Prvi igrač:", players[0]);
} catch(error){
    console.error("Greška prilikom učitavanja podataka:", error.message);
    process.exitCode = 1;
}