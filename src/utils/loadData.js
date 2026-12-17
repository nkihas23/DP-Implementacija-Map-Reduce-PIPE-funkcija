import { readFile } from "node:fs/promises";
import { assertArray } from "../functional/assertions.js";

export async function loadData(filePath = new URL("../../data/nba_players_2024_25.json", import.meta.url)){
    const content = await readFile(filePath, {enconding: "utf-8"});
    const data = JSON.parse(content);

    assertArray(data, "JSON datoteka mora sadrzavati niz igraca.");
    return data;
}

