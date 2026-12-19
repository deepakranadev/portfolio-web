import type { Standings, StandingsTeam } from "@/content/site.types"

export interface StandingsTableProps {
  standings: Standings
}

export interface RankedTeam extends StandingsTeam {
  rank: number
  total: number
}
