import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase'
import { assignTeamCodes } from './teamCodes'
const Ctx = createContext(null)
export const useLeague = () => useContext(Ctx)

export function LeagueProvider({ children }) {
  const [d, setD] = useState({ loading: true, teams: [], players: [], seasons: [], registrations: [], fixtures: [], events: [] })
  const [seasonId, setSeasonId] = useState(null)
  const load = useCallback(async () => {
    const names = ['teams', 'players', 'seasons', 'registrations', 'fixtures', 'events']
    const res = await Promise.all(names.map((n) => supabase.from(n).select('*')))
    const bad = res.find((r) => r.error)
    if (bad) return setD((o) => ({ ...o, loading: false, error: bad.error.message }))
    const next = Object.fromEntries(names.map((n, i) => [n, res[i].data]))
    next.teams = assignTeamCodes(next.teams)
    next.fixtures = next.fixtures.map((f) => ({
      ...f,
      home_id: f.home_id ?? f.home_team_id,
      away_id: f.away_id ?? f.away_team_id,
      kickoff: f.kickoff ?? (f.date ? `${f.date}T15:00:00` : null),
    }))
    next.seasons.sort((a, b) => b.year - a.year)
    setD({ loading: false, ...next })
    setSeasonId((cur) => cur ?? next.seasons[0]?.id ?? null)
  }, [])
  useEffect(() => { load() }, [load])
  const season = d.seasons.find((s) => s.id === seasonId)
  return <Ctx.Provider value={{ ...d, seasonId, setSeasonId, season, reload: load }}>{children}</Ctx.Provider>
}
