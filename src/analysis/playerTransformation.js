import {map} from "../functional/map.js";
import { roundToOne } from "../utils/helper.js";

export function extractPlayerNames(players){
    return map(player => player.name, players);
}

export function extractBasicStats(players){
    return map(player =>({
        name: player.name,
        ppg: player.ppg,
        rpg: player.rpg,
        apg: player.apg
    }), players);
}

export function calculateDerivedStats(players){
    return map(player => ({
        id: player.id,
        name: player.name,
        team: player.team,

        estimatedTotalMinutes: player.mpg * player.gamesPlayed,
        pointsPer36: player.mpg > 0 ? roundToOne(player.ppg / player.mpg * 36) : null,
        reboundsPer36: player.mpg > 0 ? roundToOne(player.rpg / player.mpg * 36) : null,
        assistsPer36: player.mpg > 0 ? roundToOne(player.apg / player.mpg * 36) : null,
        threePointAttemptPct: player.fgaPg > 0 ? roundToOne(player.threePaPg / player.fgaPg * 100) : null,
        stealsAndBlocksPerGame: roundToOne(player.spg + player.bpg)
    }), players)
}