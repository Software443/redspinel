import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { useLeague } from './lib/data'
import { standings, scorers } from './lib/compute'
import { supabase } from './lib/supabase'
import { Crest, Fixture, Form, PageHead, Side } from './ui'
import Admin, { Login } from './Admin'

function Table({ rows, full, q = '' }) {
  const list = rows.filter((r) => r.team.name.toLowerCase().includes(q.toLowerCase()))
  if (!list.length) return <div className="empty">No completed matches for this season yet.</div>
  return (
    <div className="tw"><table>
      <thead><tr><th>POS</th><th className="t">TEAM</th><th>P</th><th>W</th><th>D</th><th>L</th>
        {full && <><th>GF</th><th>GA</th></>}<th>GD</th><th>PTS ↓</th><th>FORM</th></tr></thead>
      <tbody>{list.map((r, i) => (
        <tr key={r.team.id} className={i === 0 ? 'top1' : ''}>
          <td><span className="pos">{rows.indexOf(r) + 1}</span></td>
          <td className="t"><div className="tm"><Crest team={r.team} size={30} />{r.team.name}</div></td>
          <td>{r.p}</td><td>{r.w}</td><td>{r.d}</td><td>{r.l}</td>
          {full && <><td>{r.gf}</td><td>{r.ga}</td></>}
          <td>{r.gd > 0 ? '+' : ''}{r.gd}</td>
          <td className="pts">{r.pts}</td><td><Form f={r.form} /></td>
        </tr>))}
      </tbody></table></div>
  )
}

function Pitch() {
  return (
    <svg viewBox="0 0 420 260" width="100%" aria-hidden="true">
      <g transform="rotate(-12 210 130)">
        <rect x="40" y="30" width="340" height="200" rx="14" fill="#FBE3E5" stroke="#F2A9B0" strokeWidth="6"/>
        <g fill="none" stroke="#F2A9B0" strokeWidth="2.5"><path d="M210 30v200"/><circle cx="210" cy="130" r="32"/><rect x="40" y="80" width="56" height="100"/><rect x="324" y="80" width="56" height="100"/></g>
        <g fill="#8F7FE0"><circle cx="150" cy="70" r="6"/><circle cx="300" cy="190" r="6"/><circle cx="250" cy="100" r="6"/></g>
      </g>
      <g className="pitch-ball">
        <g className="pitch-ball-spin">
          <circle cx="372" cy="214" r="22" fill="#fff" stroke="#5B4BC4" strokeWidth="2.5"/>
          <path d="m372 202 7 5-3 8h-8l-3-8z" fill="#1D1B2E"/>
          <path d="m368 198 4 4 4-4-1-4h-6zM383 205l5 3-2 6-5-2 1-5zM369 226l3-6 5 1 2 6-5 3zM357 208l5-3 3 5-3 5-5-2z" fill="#1D1B2E"/>
        </g>
      </g>
    </svg>
  )
}

function Overview() {
  const L = useLeague()
  const rows = useMemo(() => standings(L.teams, L.fixtures, L.registrations, L.seasonId), [L])
  const inS = L.fixtures.filter((f) => f.season_id === L.seasonId)
  const done = inS.filter((f) => f.status === 'completed')
  const next = inS.filter((f) => f.status !== 'completed').sort((a, b) => new Date(a.kickoff) - new Date(b.kickoff)).slice(0, 2)
  const goals = done.reduce((s, f) => s + f.home_score + f.away_score, 0)
  const pad = (n) => String(n).padStart(2, '0')
  const stats = [
    ['Participating teams', pad(rows.length), `${L.season?.year ?? '—'} season`],
    ['Matches played', pad(done.length), `${inS.length - done.length} upcoming`],
    ['Goals scored', pad(goals), `${done.length ? (goals / done.length).toFixed(1) : '0.0'} per match`],
  ]
  return (<>
    <PageHead title="Cup overview" sub="The matches, the moments, the teams making their mark." />
    <section className="hero">
      <div><div className="eyebrow">BUILT FOR THE BEAUTIFUL GAME</div>
        <h2>Every match matters.<br />Every season counts.</h2>
        <p>Follow the competition. Celebrate the commitment.</p><p>Your cup's story, all in one place.</p>
        <Link className="lnk" to="/standings">Explore all-time standings →</Link></div>
      <Pitch />
    </section>
    <section className="stats">{stats.map(([l, n, s]) => <div className="card stat" key={l}><div className="l">{l}</div><div className="n">{n}</div><small>{s}</small></div>)}</section>
    <div className="two">
      <div className="card"><div className="cap"><div><h3>Season standings</h3><p>The race for the top · {L.season?.year} season</p></div><Link className="lnk" to="/standings">Full standings →</Link></div>
        <Table rows={rows.slice(0, 6)} /><p className="msg" style={{ marginTop: 16 }}>3 points per win and 1 per draw. Ties are broken by goal difference, then goals scored.</p></div>
      <div className="card"><div className="cap"><div><h3>Next on the pitch</h3><p>The next chapter starts here</p></div></div>
        {next.length ? <div style={{ display: 'grid', gap: 16 }}>{next.map((f) => <Fixture key={f.id} f={f} />)}</div> : <div className="empty">No upcoming fixtures. Schedule one in Manage cup.</div>}
        <p style={{ textAlign: 'center' }}><Link className="lnk" to="/fixtures">View all fixtures →</Link></p></div>
    </div>
  </>)
}

function Standings() {
  const L = useLeague(); const [q, setQ] = useState(''); const [all, setAll] = useState(false)
  const rows = useMemo(() => standings(L.teams, L.fixtures, L.registrations, all ? null : L.seasonId), [L, all])
  const title = all ? 'All-time table' : `${L.season?.year ?? ''} table`
  const csv = () => {
    const head = 'Pos,Team,P,W,D,L,GF,GA,GD,Pts'
    const body = rows.map((r, i) => [i + 1, `"${r.team.name}"`, r.p, r.w, r.d, r.l, r.gf, r.ga, r.gd, r.pts].join(','))
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([[head, ...body].join('\n')], { type: 'text/csv' }))
    a.download = `standings-${all ? 'all-time' : L.season?.year}.csv`; a.click()
  }
  return (<>
    <PageHead title="Standings" sub="Follow the race. See where every team stands." />
    <div className="card"><div className="cap"><div><h3>{title}</h3><p>Ranked by total points, goal difference, then goals scored</p></div>
      <div style={{ display: 'flex', gap: 10 }}><div className="tabs"><button className={!all ? 'on' : ''} onClick={() => setAll(false)}>Season</button><button className={all ? 'on' : ''} onClick={() => setAll(true)}>All-time</button></div>
        <button className="btn ghost" onClick={csv}>Export CSV</button></div></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', margin: '0 0 18px', gap: 12, flexWrap: 'wrap' }}>
        <input placeholder="Search…" aria-label="Search teams" value={q} onChange={(e) => setQ(e.target.value)} /><span className="chip">3 win · 1 draw · GD · GF</span></div>
      <Table rows={rows} full q={q} /></div>
  </>)
}

function Fixtures() {
  const L = useLeague(); const [tab, setTab] = useState('all'); const [q, setQ] = useState('')
  const stageRank = (stage) => ({
    final: 4,
    'semi final': 3,
    'quarter final': 2,
    'round of 16': 1,
  })[stage?.toLowerCase().replace(/[-\s]+/g, ' ').replace(/s$/, '')] ?? 0
  const list = L.fixtures.filter((f) => f.season_id === L.seasonId)
    .filter((f) => tab === 'all' || (tab === 'up') === (f.status !== 'completed'))
    .filter((f) => [f.home_id, f.away_id].some((id) => L.teams.find((t) => t.id === id)?.name.toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => tab === 'res'
      ? stageRank(b.stage) - stageRank(a.stage) || b.kickoff.localeCompare(a.kickoff)
      : a.kickoff.localeCompare(b.kickoff))
  const rounds = [...list.reduce((groups, fixture) => {
    const round = fixture.stage?.trim() || 'Other fixtures'
    if (!groups.has(round)) groups.set(round, [])
    groups.get(round).push(fixture)
    return groups
  }, new Map())]
  const done = L.fixtures.filter((f) => f.season_id === L.seasonId && f.status === 'completed').length
  return (<>
    <PageHead title="Fixtures & results" sub="Every kickoff. Every final whistle. All in one place." />
    <div className="card"><div className="cap"><div><h3>Match centre</h3><p>{done} completed · {L.fixtures.filter((f) => f.season_id === L.seasonId).length - done} upcoming · {L.season?.year} season</p></div></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18, gap: 12, flexWrap: 'wrap' }}>
        <div className="tabs">{[['all', 'All matches'], ['up', 'Upcoming'], ['res', 'Results']].map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
        <input placeholder="Search…" aria-label="Search matches" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      {list.length ? <div className="fixture-rounds">{rounds.map(([round, fixtures]) => <section className="fixture-round" key={round}>
        <h3 className="fixture-round-heading">{round}</h3>
        <div className="fx">{fixtures.map((f) => <Fixture key={f.id} f={f} />)}</div>
      </section>)}</div> : <div className="empty">No matches here yet.</div>}</div>
  </>)
}

function Teams() {
  const L = useLeague(); const [q, setQ] = useState('')
  const rows = standings(L.teams, L.fixtures, L.registrations, null)
  const list = L.teams.filter((t) => t.name.toLowerCase().includes(q.toLowerCase()))
  return (<>
    <PageHead noSeason title="Teams" sub="Every club in the cup, with its all-time record." />
    <input placeholder="Search clubs…" aria-label="Search clubs" value={q} onChange={(e) => setQ(e.target.value)} style={{ marginBottom: 20 }} />
    {list.length ? <div className="grid3">{list.map((t) => { const r = rows.find((x) => x.team.id === t.id)
      return <div className="card" key={t.id}><Crest team={t} size={52} /><h3 style={{ margin: '14px 0 4px' }}>{t.name}</h3>
        <p className="msg">{t.stadium || 'Venue to be announced'}</p>
        <p className="msg">{r ? `${r.pts} pts · ${r.w}W ${r.d}D ${r.l}L` : 'No matches played yet'}</p></div> })}</div> : <div className="empty">No clubs yet. Add one in Manage cup.</div>}
  </>)
}

function Scorers() {
  const L = useLeague(); const [all, setAll] = useState(false)
  const rows = scorers(L.events, L.players, L.teams, L.fixtures, all ? null : L.seasonId)
  return (<>
    <PageHead title="Top scorers" sub="The players putting the ball in the net." />
    <div className="card"><div className="cap"><div><h3>Golden boot race</h3><p>{all ? 'All seasons' : `${L.season?.year} season`}</p></div>
      <div className="tabs"><button className={!all ? 'on' : ''} onClick={() => setAll(false)}>Season</button><button className={all ? 'on' : ''} onClick={() => setAll(true)}>All-time</button></div></div>
      {rows.length ? <div className="tw"><table><thead><tr><th>POS</th><th className="t">PLAYER</th><th className="t">TEAM</th><th>GOALS</th></tr></thead>
        <tbody>{rows.slice(0, 20).map((r, i) => <tr key={r.player.id}><td><span className="pos">{i + 1}</span></td><td className="t"><b>{r.player.name}</b></td>
          <td className="t"><div className="tm"><Crest team={r.team} size={24} />{r.team.name}</div></td><td className="pts">{r.goals}</td></tr>)}</tbody></table></div>
        : <div className="empty">No goals recorded yet.</div>}</div>
  </>)
}

function TotalRanking() {
  const L = useLeague()
  return (<>
    <PageHead noSeason title="Total ranking" sub="Yearly points entered by officials for each participating team." />
    {L.seasons.length ? <div className="grid3">{L.seasons.map((season) => {
      const rows = L.registrations
        .filter((r) => r.season_id === season.id)
        .map((r) => ({ registration: r, team: L.teams.find((t) => t.id === r.team_id) }))
        .filter((r) => r.team)
        .sort((a, b) => b.registration.total_points - a.registration.total_points || a.team.name.localeCompare(b.team.name))
      return <section className="card" key={season.id}>
        <div className="cap"><div><h3>{season.year}</h3><p>Participating teams · officials' points</p></div></div>
        {rows.length ? <div className="tw"><table><thead><tr><th>POS</th><th className="t">TEAM</th><th>POINTS</th></tr></thead>
          <tbody>{rows.map(({ registration, team }, i) => <tr key={team.id}>
            <td><span className="pos">{i + 1}</span></td>
            <td className="t"><div className="tm"><Crest team={team} size={30} />{team.name}</div></td>
            <td className="pts">{registration.total_points}</td>
          </tr>)}</tbody></table></div> : <p className="msg">No participating teams registered for this year.</p>}
      </section>
    })}</div> : <div className="empty">No seasons have been added yet.</div>}
  </>)
}

function About() {
  return (<>
    <PageHead noSeason title="About Red Spinel" sub="Discovering hidden gems through competition." />
    <div className="card about">
      <p className="about-lead">At Red Spinel, we believe every community holds untapped talent: young minds and athletes waiting for the right platform to shine. We create opportunities for schools and local clubs to engage in sports and academic competitions that inspire growth, confidence, and excellence.</p>
      <section><h2>Our mission</h2><p>To use sports as a powerful tool for mental, physical, and academic development—helping young people grow stronger, smarter, and more confident.</p></section>
      <section><h2>Our vision</h2><p>To build a unique system that empowers young athletes to unlock their full potential, become self-reliant, and rise to represent their state and country in national and international events.</p></section>
      <section><h2>Our philosophy</h2><p>We stand for freedom and equality. Every talent deserves a fair chance to compete and grow. Red Spinel is committed to creating inclusive platforms where everyone can perform at their best and be recognized for their abilities.</p></section>
      <section><h2>Why Red Spinel?</h2><p>Because we don't just run events; we build futures. Our programs are designed to challenge, inspire, and elevate young talents, helping them discover their true value.</p></section>
      <section><h2>About the Ultimate Cup</h2><p>The Ultimate Cup is a grassroots football tournament by Red Spinel, created to engage amateur clubs in Lafia, Nasarawa State. It promotes community development and youth empowerment by offering a platform for local teams to compete and grow. It's more than a game; it's a celebration of opportunity, unity, and excellence through sport.</p></section>
    </div>
  </>)
}

function History() {
  const L = useLeague()
  return (<>
    <PageHead noSeason title="Season history" sub="Every champion, season by season." />
    <div className="grid3">{L.seasons.map((s) => { const top = standings(L.teams, L.fixtures, L.registrations, s.id)[0]
      return <div className="card" key={s.id}><div className="eyebrow">{s.year} SEASON</div>
        {top ? <><div style={{ margin: '16px 0' }}><Crest team={top.team} size={48} /></div><h3 style={{ margin: 0 }}>{top.team.name}</h3><p className="msg">{top.pts} points · {top.w} wins</p></> : <p className="msg">No results yet.</p>}</div> })}</div>
  </>)
}

export default function App() {
  const L = useLeague(); const { pathname } = useLocation(); const [user, setUser] = useState(null)
  const [adminState, setAdminState] = useState({ loading: true, isAdmin: false, error: null })
  const [theme, setTheme] = useState(() => localStorage.getItem('redspinel-theme') === 'dark' ? 'dark' : 'light')
  useEffect(() => {
    let active = true
    const checkAdmin = (currentUser) => {
      if (!currentUser) {
        setAdminState({ loading: false, isAdmin: false, error: null })
        return
      }
      setAdminState({ loading: true, isAdmin: false, error: null })
      supabase.from('admins').select('user_id').eq('user_id', currentUser.id).maybeSingle()
        .then(({ data, error }) => {
          if (!active) return
          setAdminState({ loading: false, isAdmin: !error && Boolean(data), error: error?.message ?? null })
        })
        .catch((error) => {
          if (!active) return
          setAdminState({ loading: false, isAdmin: false, error: error instanceof Error ? error.message : String(error) })
        })
    }
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null
      setUser(currentUser)
      checkAdmin(currentUser)
    })
    supabase.auth.getSession().then(({ data: sessionData, error }) => {
      if (!active) return
      if (error) {
        setUser(null)
        setAdminState({ loading: false, isAdmin: false, error: error.message })
        return
      }
      const currentUser = sessionData.session?.user ?? null
      setUser(currentUser)
      checkAdmin(currentUser)
    }).catch((error) => {
      if (!active) return
      setAdminState({ loading: false, isAdmin: false, error: error instanceof Error ? error.message : String(error) })
    })
    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])
  useEffect(() => { localStorage.setItem('redspinel-theme', theme) }, [theme])
  const crumb = { '/': 'Overview', '/standings': 'Standings', '/fixtures': 'Fixtures & results', '/teams': 'Teams', '/scorers': 'Top scorers', '/history': 'Season history', '/total-ranking': 'Total ranking', '/about': 'About Red Spinel', '/admin': 'Manage cup', '/login': 'Admin login' }[pathname]
  return (
    <div className="shell" data-theme={theme}><Side />
      <div><header className="top"><span>Workspace</span><span>›</span><b>{crumb}</b><span className="sp" />
        <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} aria-pressed={theme === 'dark'}>
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}{theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <span className="pub">{adminState.isAdmin ? 'Admin' : 'Public view'}</span><span className="av">{(user?.email || 'RL').slice(0, 2).toUpperCase()}</span></header>
        <main>
          {L.loading ? <div className="empty">Loading cup…</div> : L.error ? <div className="err">Couldn't load data: {L.error}. Check your .env values and that schema.sql has been run.</div> : (
            <Routes><Route path="/" element={<Overview />} /><Route path="/standings" element={<Standings />} /><Route path="/fixtures" element={<Fixtures />} />
              <Route path="/teams" element={<Teams />} /><Route path="/scorers" element={<Scorers />} /><Route path="/history" element={<History />} /><Route path="/total-ranking" element={<TotalRanking />} /><Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} /><Route path="/admin" element={<Admin email={user?.email ?? null} isAdmin={adminState.isAdmin} checkingAdmin={adminState.loading} adminError={adminState.error} />} /></Routes>)}
        </main></div></div>
  )
}
