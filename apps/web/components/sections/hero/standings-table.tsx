import type { StandingsTableProps } from "./standings-table.types"
import { rankTeams } from "./standings-table.utils"

export function StandingsTable({ standings }: StandingsTableProps) {
  return (
    <figure>
      <div className="rounded-sm border bg-surface-container px-gutter-md pt-5 pb-gutter-sm sm:px-gutter-lg">
        <div className="flex items-baseline justify-between gap-gutter-md">
          <p className="font-display text-title-md">{standings.title}</p>
          <p className="font-mono text-mono-sm text-on-surface-muted">
            {standings.progress}
          </p>
        </div>
        <table className="mt-gutter-md w-full text-right text-label-md font-normal tabular-nums">
          <caption className="sr-only">{standings.caption}</caption>
          <thead className="text-on-surface-muted">
            <tr>
              <th scope="col" className="w-8 pb-3 text-left font-normal">
                <span aria-hidden>#</span>
                <span className="sr-only">Rank</span>
              </th>
              <th scope="col" className="pb-3 text-left font-normal">
                Team
              </th>
              <th
                scope="col"
                className="hidden pb-3 pl-3 font-normal sm:table-cell lg:hidden xl:table-cell"
              >
                Wins
              </th>
              <th scope="col" className="pb-3 pl-3 font-normal">
                Place
                <span className="hidden sm:inline lg:hidden xl:inline">
                  ment
                </span>
              </th>
              <th scope="col" className="pb-3 pl-3 font-normal">
                Finishes
              </th>
              <th scope="col" className="pb-3 pl-3 font-normal">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {rankTeams(standings.teams).map((team) => (
              <tr
                key={team.name}
                data-first={team.rank === 1 ? "" : undefined}
                className="border-t text-on-surface-muted data-first:border-t-2 data-first:border-t-vermilion data-first:text-on-surface"
              >
                <td className="py-2.5 text-left">{team.rank}</td>
                <th
                  scope="row"
                  className="py-2.5 text-left font-normal whitespace-nowrap text-on-surface"
                >
                  {team.name}
                </th>
                <td className="hidden py-2.5 pl-3 sm:table-cell lg:hidden xl:table-cell">
                  {team.wins}
                </td>
                <td className="py-2.5 pl-3">{team.placement}</td>
                <td className="py-2.5 pl-3">{team.finishes}</td>
                <td className="py-2.5 pl-3 font-semibold text-on-surface">
                  {team.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption
        aria-hidden
        className="mt-3 text-body-md text-on-surface-muted"
      >
        {standings.caption}
      </figcaption>
    </figure>
  )
}
