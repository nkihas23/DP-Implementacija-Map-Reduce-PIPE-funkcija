import { map } from "../functional/map.js";
import { reduce } from "../functional/reduce.js";
import { pipe } from "../functional/pipe.js";
import { filter } from "../functional/filter.js";
import { groupBy } from "../functional/groupBy.js";

export function selectPlayers(players, minGames = 20){
    return filter(player => player.gamesPlayed >= minGames, players);
}

export function createPlayerProfiles(players){
    return map(
        player => ({
            id: player.id,
            name: player.name,
            team: player.team,
            gamesPlayed: player.gamesPlayed,
            ppg: player.ppg,
            rpg: player.rpg,
            apg: player.apg,
            spg: player.spg,
            bpg: player.bpg,
            trueShootingPct: player.trueShootingPct,
            offensiveRating: player.offensiveRating,
            defensiveRating: player.defensiveRating,
            netRating: player.netRating,
            plusMinusPg: player.plusMinusPg,
            totalPoints: player.totalPoints  
        }),
        players
    );
}

export function findLeader(players, field, direction = "max"){
    return reduce(
        (leader, player) => {
            if(leader === null){
                return player;
            }

            if(direction == "min"){
                return player[field] < leader[field] ? player : leader;
            }

            return player[field] > leader[field] ? player : leader;
        },
        null,
        players
    )
}

export function calculateSummary(players){
    const totals = reduce(
        (acc, player) => ({
            ppgSum: acc.ppgSum + player.ppg,
            rpgSum: acc.rpgSum + player.rpg,
            apgSum: acc.apgSum + player.apg,
            totalPoints: acc.totalPoints + player.totalPoints
        }),
        {
            ppgSum: 0,
            rpgSum: 0,
            apgSum: 0,
            totalPoints: 0
        },
        players
    );

    const count = players.length;

    return{
        playerCount: count,
        totalPoints: totals.totalPoints,
        averagePlayerPpg: count > 0 ? totals.ppgSum / count : null,
        averagePlayerRpg: count > 0 ? totals.rpgSum / count : null,
        averagePlayerApg: count > 0 ? totals.apgSum / count : null
    }
}

export function calculateLeaders(players){
    return{
        points: findLeader(players, "ppg"),
        rebounds: findLeader(players, "rpg"),
        assists: findLeader(players, "apg"),
        steals: findLeader(players, "spg"),
        blocks: findLeader(players, "bpg"),
        trueShooting: findLeader(players, "trueShootingPct"),
        offensiveRating: findLeader(players, "offensiveRating"),
        defensiveRating: findLeader(players, "defensiveRating", "min"),
        netRating: findLeader(players, "netRating"),
        plusMinus: findLeader(players, "plusMinusPg")
    }
}

export function analyzeByTeam(players){
    const groups = groupBy(player => player.team, players);

    return map(
        ([team, teamPlayers]) => ({
            team,
            ...calculateSummary(teamPlayers),
            topScorer: findLeader(teamPlayers, "ppg")
        }),
        Object.entries(groups)
    );
}

export function createReport(players){
    return{
        summary: calculateSummary(players),
        leaders: calculateLeaders(players),
        teams: analyzeByTeam(players),
        players
    }
}

export function analyzePlayers(players, minGames = 20){
    if(!Number.isSafeInteger(minGames) || minGames < 0){
        throw new TypeError("minGames mora biti nenegativan cijeli broj");
    }

    const analyze = pipe(
        data => selectPlayers(data, minGames),
        createPlayerProfiles,
        createReport
    );

    return analyze(players);
}