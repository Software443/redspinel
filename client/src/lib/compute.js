export const WIN = 3, DRAW = 1

export function standings(teams, fixtures, registrations, seasonId = null) {
  const rows = new Map()
  const row = (id) => {
    if (!rows.has(id)) rows.set(id, { team: teams.find((t) => t.id === id), p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] })
    return rows.get(id)
  }
  const inScope = (x) => seasonId == null || x.season_id === seasonId
  registrations.filter(inScope).forEach((registration) => row(registration.team_id))
  fixtures.filter((f) => f.status === 'completed' && inScope(f))
    .sort((a, b) => new Date(a.kickoff) - new Date(b.kickoff))
    .forEach((f) => {
      const play = (id, gf, ga) => {
        const r = row(id); r.p++; r.gf += gf; r.ga += ga
        const res = gf > ga ? 'W' : gf < ga ? 'L' : 'D'
        r[res.toLowerCase()]++; r.form.push(res)
        r.pts += res === 'W' ? WIN : res === 'D' ? DRAW : 0
      }
      play(f.home_id, f.home_score, f.away_score); play(f.away_id, f.away_score, f.home_score)
    })
  return [...rows.values()].filter((r) => r.team).map((r) => ({
    ...r, gd: r.gf - r.ga, form: r.form.slice(-5),
  })).sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf)
}

export function scorers(events, players, teams, fixtures, seasonId = null) {
  const ok = new Set(fixtures.filter((f) => seasonId == null || f.season_id === seasonId).map((f) => f.id))
  const n = {}
  events.filter((e) => ok.has(e.fixture_id) && (e.event_type || 'goal') === 'goal').forEach((e) => (n[e.player_id] = (n[e.player_id] || 0) + 1))
  return Object.entries(n).map(([id, goals]) => {
    const p = players.find((x) => x.id === +id)
    return p && { player: p, team: teams.find((t) => t.id === p.team_id), goals }
  }).filter(Boolean).sort((a, b) => b.goals - a.goals)
}
