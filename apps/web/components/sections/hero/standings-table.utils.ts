import type { StandingsTeam } from "@/content/site.types"

import type { RankedTeam } from "./standings-table.types"

type ScoredTeam = Omit<RankedTeam, "rank">

/** OpenLoby's BGMI preset: total, then wins, placement points and finishes. */
function compareTeams(a: ScoredTeam, b: ScoredTeam) {
  return (
    b.total - a.total ||
    b.wins - a.wins ||
    b.placement - a.placement ||
    b.finishes - a.finishes
  )
}

/** One point per finish. Teams still level after every tiebreaker share a rank. */
export function rankTeams(teams: StandingsTeam[]): RankedTeam[] {
  const sorted = teams
    .map((team) => ({ ...team, total: team.placement + team.finishes }))
    .sort(compareTeams)

  return sorted.map((team) => ({
    ...team,
    rank: sorted.findIndex((other) => compareTeams(other, team) === 0) + 1,
  }))
}
