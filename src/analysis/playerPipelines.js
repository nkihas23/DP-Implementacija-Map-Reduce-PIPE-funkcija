import { map } from "../functional/map.js";
import { reduce } from "../functional/reduce.js";
import { pipe } from "../functional/pipe.js";
import { filter } from "../functional/filter.js";
import { groupBy } from "../functional/groupBy.js";
import { roundToOne } from "../utils/helper.js";

function calculateScoringAverages(players){
    const totals = reduce(
        (acc, player) => ({
            ppg: acc.ppg + player.ppg,
            ts: acc.ts + player.trueShootingPct
        }),
        {ppg: 0, ts: 0},
        players
    );

    return {
        playerCount: players.length,
        averagePpg: players.length > 0 ? roundToOne(totals.ppg / players.length) : null,
        averageTsPct: players.length > 0 ? roundToOne(totals.ts / players.length) : null
    }
}

export function classifyScorers(players){
    const analyze = pipe(
        data => filter(
            player => player.gamesPlayed >= 30 &&
                player.mpg >= 15 &&
                Number.isFinite(player.ppg) &&
                Number.isFinite(player.trueShootingPct),
            data
        ),

        data => ({
            averages: calculateScoringAverages(data),
            players: data
        }),

        context => ({
            averages: context.averages,

            players: map(player => {
                const highProduction = player.ppg >= context.averages.averagePpg;
                const highEfficiency = player.trueShootingPct >= context.averages.averageTsPct;
                let category;

                if(highProduction && highEfficiency) category = "Visoka produktivnost i učinkovisnot";
                else if (highProduction) category = "Visoka produktivnost, niska učinkovitost";
                else if (highEfficiency) category = "Niska produktivnost, visoka učinkovisnot";
                else category = "Niska produktivnost i niska učinkovitost";

                return {
                    name: player.name,
                    team: player.team,
                    ppg: player.ppg,
                    trueShootingPct: player.trueShootingPct,
                    category
                };
            }, context.players)
        }),

        context => {
            const groups = groupBy(
                player => player.category,
                context.players
            )

            return{
                thresholds: context.averages,
                players: context.players,

                categories: map(
                    ([category, members]) => ({
                        category,
                        ...calculateScoringAverages(members)
                    }),
                    Object.entries(groups)
                )
            }
        }
    );

    return analyze(players);
}

export function findHiddenTalents(players){
    const analyze = pipe(
        data => filter(
            player => player.gamesPlayed >= 30 &&
                player.mpg >= 10 &&
                player.mpg <= 20,
            data
        ),

        data => map(
            player => ({
                name: player.name,
                team: player.team,
                gamesPlayed: player.gamesPlayed,
                mpg: player.mpg,
                ppg: player.ppg,
                pointsPer36: roundToOne(player.ppg / player.mpg * 36),
                reboundsPer36: roundToOne(player.rpg / player.mpg * 36),
                assistsPer36: roundToOne(player.apg / player.mpg * 36),
            }),
            data
        ),

        data => filter(
            player => player.pointsPer36 >= 20,
            data
        ),

        data => [...data].sort((a,b) => b.pointsPer36 - a.pointsPer36).slice(0, 10)
    );

    return analyze(players);
}

export function findTopDefensivePlayers(players){
    const analyze = pipe(
        data => filter(
            player => player.gamesPlayed >= 40 && 
                player.mpg >= 15,
            data
        ),

        data => map(
            player => ({
                name: player.name,
                team: player.team,
                gamesPlayed: player.gamesPlayed,
                mpg: player.mpg,
                spg: player.spg,
                bpg: player.bpg,
                stocksPer36: (player.spg + player.bpg) / player.mpg * 36,
                defensiveRating: player.defensiveRating,
                drebpg: player.drebpg,
                reboundPct: player.reboundPct
            }),
            data
        ),

        data => [...data].sort((a,b) => b.stocksPer36 - a.stocksPer36).slice(0, 10)
    );

    return analyze(players);
}