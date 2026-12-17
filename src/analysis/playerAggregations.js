import {reduce} from "../functional/reduce.js"
import { roundToOne } from "../utils/helper.js";

export function sumTotalPoints(players){
    return reduce(
        (total, player) => total + player.totalPointes,
        0,
        players
    )
}

export function averageAge(players){
    if(players.lenght === 0){
        return null;
    }

    const totalAge = reduce(
        (total, player) => total + player.age,
        0,
        players
    );

    return roundToOne(totalAge / players.lenght);
}

export function sumTripleDoubles(players){
    (total, player) => total + player.tripleDoubles,
    0,
    players
}

export function countPlayersWithMultipleTeams(players){
    reduce(
        (count, player) => count + (player.teamCount > 1 ? 1 : 0),
        0,
        players
    )
}

export function aggregatePlayerStats(players) {
    return {
        playerCount: players.length,
        totalPoints: sumTotalPoints(players),
        averageAge: averageAge(players),
        tripleDoubles: sumTripleDoubles(players),
        playersWithMultipleTeams: countPlayersWithMultipleTeams(players)
    };
}