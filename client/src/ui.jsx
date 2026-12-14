import { useEffect, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { LayoutGrid, Trophy, CalendarDays, Users, Goal, History, ListOrdered, Info, X } from 'lucide-react'
import { useLeague } from './lib/data'
import rsLogo from './assets/redspinel-logo.png'
import ucLogo from './assets/ultimate-cup-logo.png'

export const Crest = ({ team, size = 40 }) => (
  <svg width={size} height={size * 1.12} viewBox="0 0 40 45" aria-hidden="true">
    <path d="M20 2 4 8v14c0 11 7 18 16 21 9-3 16-10 16-21V8z" fill={`${team.color}18`} stroke={team.color} strokeWidth="2.4" strokeLinejoin="round"/>
    <text x="20" y="27" textAnchor="middle" fontSize="12" fontWeight="700" fill={team.color} fontFamily="Plus Jakarta Sans">{team.short}</text>
  </svg>
)
export const Form = ({ f }) => <span className="form">{f.map((r, i) => <i key={i} className={r}>{r}</i>)}</span>

export function PageHead({ title, sub, noSeason }) {
  const { seasons, seasonId, setSeasonId } = useLeague()
  return (
    <div className="ph">
      <div><div className="eyebrow">ULTIMATE CUP · SOCCER</div><h1>{title}</h1><p>{sub}</p></div>
      <div className="r" style={{ display: 'flex', gap: 12 }}>
        {!noSeason && (
          <select aria-label="Season" value={seasonId ?? ''} onChange={(e) => setSeasonId(+e.target.value)}>
            {seasons.map((s) => <option key={s.id} value={s.id}>{s.year} season</option>)}
          </select>
        )}
        <Link className="btn" to="/admin">+ Manage cup</Link>
      </div>
    </div>
  )
}

export function Fixture({ f }) {
  const { teams, players, events } = useLeague()
  const [detailsOpen, setDetailsOpen] = useState(false)
  const cardRef = useRef(null), closeRef = useRef(null)
  const h = teams.find((t) => t.id === f.home_id), a = teams.find((t) => t.id === f.away_id)
  const d = new Date(f.kickoff), done = f.status === 'completed'
  const date = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  const score = done
    ? `${f.home_score} : ${f.away_score}${f.home_penalties != null && f.away_penalties != null ? ` (${f.home_penalties} : ${f.away_penalties} pens)` : ''}`
    : null
  const recordedEvents = events
    .filter((e) => e.fixture_id === f.id)
    .sort((a, b) => (a.minute ?? 999) - (b.minute ?? 999))
  const eventsFromNotes = (teamId, note) => (note || '').split(';').flatMap((entry, entryIndex) => {
    const match = entry.trim().match(/^(Goals?|Yellow cards?|Red cards?)\s*:\s*(.+)$/i)
    if (!match) return []
    const type = /^yellow/i.test(match[1]) ? 'yellow_card' : /^red/i.test(match[1]) ? 'red_card' : 'goal'
    return match[2].split(',').map((playerName, playerIndex) => ({
      id: `note-${f.id}-${teamId}-${entryIndex}-${playerIndex}`,
      fixture_id: f.id,
      team_id: teamId,
      player_id: null,
      player_name: playerName.trim(),
      event_type: type,
      card_count: 1,
      minute: null,
    })).filter((event) => event.player_name)
  })
  const noteEvents = [[h?.id, f.home_notes], [a?.id, f.away_notes]]
    .flatMap(([teamId, note]) => eventsFromNotes(teamId, note))
    .filter((noteEvent) => !recordedEvents.some((event) => event.team_id === noteEvent.team_id
      && (event.event_type || 'goal') === noteEvent.event_type))
  const matchEvents = [...recordedEvents, ...noteEvents]
    .sort((a, b) => (a.minute ?? 999) - (b.minute ?? 999))
  const groupedEvents = [...matchEvents.reduce((groups, event) => {
    const type = event.event_type || 'goal'
    const playerKey = event.player_id != null ? `id:${event.player_id}` : `name:${event.player_name?.toLowerCase()}`
    const key = type === 'red_card' ? `${type}:${event.id}` : `${type}:${event.team_id}:${playerKey}`
    if (!groups.has(key)) groups.set(key, { type, events: [] })
    groups.get(key).events.push(event)
    return groups
  }, new Map()).values()]
  const closeDetails = () => {
    setDetailsOpen(false)
    cardRef.current?.focus()
  }
  useEffect(() => {
    if (!detailsOpen) return
    closeRef.current?.focus()
    const closeOnEscape = (event) => { if (event.key === 'Escape') closeDetails() }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [detailsOpen])
  if (!h || !a) return null
  const playerKey = (event) => {
    const player = event.player_id != null ? players.find((p) => p.id === event.player_id) : null
    const name = player?.name || event.player_name
    return name ? `name:${name.trim().toLowerCase()}` : `id:${event.player_id}`
  }
  const renderEventGroup = ({ type, events: playerEvents }) => {
    const firstEvent = playerEvents[0]
    const player = firstEvent.player_id != null ? players.find((p) => p.id === firstEvent.player_id) : null
    const name = player?.name || firstEvent.player_name || 'Unknown player'
    const yellowCount = playerEvents.reduce((total, event) => total + (event.card_count || 1), 0)
    const minutes = playerEvents.filter((event) => event.minute != null).map((event) => `${event.minute}'`).join(', ')
    const label = type === 'yellow_card'
      ? (yellowCount > 1 ? 'Second yellow · Red card' : 'Yellow card')
      : type === 'red_card' ? 'Red card' : `${playerEvents.length} goal${playerEvents.length === 1 ? '' : 's'}`
    const icon = type === 'yellow_card'
      ? <span className="dismissal-cards" role="img" aria-label={yellowCount > 1 ? 'Two yellow cards and one red card' : 'Yellow card'}>
          {Array.from({ length: Math.min(yellowCount, 2) }).map((_, i) => <i className="yellow-card-icon" key={i} />)}
          {yellowCount > 1 && <i className="red-card-icon" />}
        </span>
      : type === 'red_card'
        ? <i className="red-card-icon" role="img" aria-label="Red card" />
        : <span className="goal-icons" role="img" aria-label={`${playerEvents.length} goal${playerEvents.length === 1 ? '' : 's'}`}>
            {playerEvents.map((event) => <span className="ball-icon" aria-hidden="true" key={event.id}>⚽</span>)}
          </span>
    return <li key={`${type}:${firstEvent.team_id}:${firstEvent.player_id ?? firstEvent.player_name}:${firstEvent.id}`}>
      {icon}<span><strong>{name}</strong><small>{label}{minutes ? ` · ${minutes}` : ''}</small></span>
    </li>
  }
  const renderTeamEvents = (teamId, side) => {
    const records = groupedEvents.filter(({ events: playerEvents }) => playerEvents[0].team_id === teamId)
      .filter((record) => {
        if (record.type !== 'red_card') return true
        const redCard = record.events[0]
        return !groupedEvents.some((candidate) => {
          if (candidate.type !== 'yellow_card' || candidate.events[0].team_id !== teamId
            || playerKey(candidate.events[0]) !== playerKey(redCard)) return false
          return candidate.events.reduce((count, event) => count + (event.card_count || 1), 0) > 1
        })
      })
    return records.length
      ? <ul className={`fixture-team-events ${side}`} aria-label="Goals and cards">{records.map(renderEventGroup)}</ul>
      : <p className={`fixture-team-no-events ${side}`}>No goal or card records</p>
  }
  return (
    <>
      <button ref={cardRef} type="button" className="m fixture-card" onClick={() => setDetailsOpen(true)}
        aria-label={`View match details: ${h.name} vs ${a.name}${done ? `, ${score}` : ''}`}>
        <div className="meta">
          <span>{date}</span>
          <span>{f.stage || (done ? 'FULL TIME' : d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))}</span>
        </div>
        <div className="row">
          <div><Crest team={h} />{h.name}</div>
          {done ? <span className="sc">{score}</span> : <span className="v">vs</span>}
          <div><Crest team={a} />{a.name}</div>
        </div>
        {f.venue && <div className="meta fixture-card-venue">{f.venue}</div>}
        <span className="fixture-open-hint">Click to view match details</span>
      </button>
      {detailsOpen && <div className="fixture-detail-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDetails() }}>
        <section className="fixture-detail" role="dialog" aria-modal="true" aria-labelledby={`fixture-title-${f.id}`} tabIndex={-1}>
          <header className="fixture-detail-header">
            <div><div className="eyebrow">{f.stage || 'Fixture details'}</div><h2 id={`fixture-title-${f.id}`}>{h.name} vs {a.name}</h2>
              <p>{date}{done ? ' · Full time' : ` · ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`}</p></div>
            <button ref={closeRef} type="button" className="fixture-detail-close" onClick={closeDetails} aria-label="Close match details"><X size={20} /></button>
          </header>
          <div className="fixture-detail-score">
            <div><Crest team={h} size={48} /><strong>{h.name}</strong></div>
            <span>{done ? score : 'vs'}</span>
            <div><Crest team={a} size={48} /><strong>{a.name}</strong></div>
          </div>
          <div className="fixture-team-records">
            <div>{renderTeamEvents(h.id, 'home')}</div><span aria-hidden="true">{done ? score : 'vs'}</span>
            <div>{renderTeamEvents(a.id, 'away')}</div>
          </div>
          <p className="fixture-detail-venue"><strong>Stadium</strong><span>{f.venue || 'Not provided'}</span></p>
        </section>
      </div>}
    </>
  )
}

const links = [
  ['/', 'Overview', LayoutGrid], ['/standings', 'Standings', Trophy], ['/fixtures', 'Fixtures & results', CalendarDays],
  ['/teams', 'Teams', Users], ['/scorers', 'Top scorers', Goal], ['/history', 'Season history', History],
  ['/total-ranking', 'Total ranking', ListOrdered], ['/about', 'About Red Spinel', Info],
]
export function Side() {
  return (
    <aside className="side">
      <img className="brand" src={rsLogo} alt="Redspinel" />
      <div className="lg"><img className="uc" src={ucLogo} alt="Ultimate Cup" /></div>
      <nav className="nav"><h6>WORKSPACE</h6>
        {links.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'on' : '')}><Icon size={20} strokeWidth={1.8} aria-hidden="true" />{label}</NavLink>)}
      </nav>
      <div className="note"><b>More than a game.</b><p>Every season builds a legacy. Make yours count.</p></div>
    </aside>
  )
}
