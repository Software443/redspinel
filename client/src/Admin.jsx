import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { useLeague } from './lib/data'
import { assignTeamCodes } from './lib/teamCodes'
import { PageHead } from './ui'

export function Login() {
  const nav = useNavigate(); const [err, setErr] = useState('')
  const go = async (e) => {
    e.preventDefault(); const d = new FormData(e.target)
    const { error } = await supabase.auth.signInWithPassword({ email: d.get('email'), password: d.get('password') })
    error ? setErr(error.message) : nav('/admin')
  }
  return (<><PageHead noSeason title="Admin login" sub="Sign in with your administrator account." />
    <form className="card f" style={{ maxWidth: 420 }} onSubmit={go}>
      <input name="email" type="email" placeholder="Email" aria-label="Email" required />
      <input name="password" type="password" placeholder="Password" aria-label="Password" required />
      <button className="btn">Sign in</button>{err && <p className="err" style={{ padding: 0 }}>{err}</p>}</form></>)
}

// Add form. fields: [{n, label, type, opts?: [{v,l}], optional}]. submit returns an error string or nothing.
function AddForm({ title, fields, submit, cta }) {
  const [msg, setMsg] = useState('')
  const go = async (e) => {
    e.preventDefault(); const f = e.target
    const r = await submit(Object.fromEntries(new FormData(f))); setMsg(r || 'Saved.'); if (!r) f.reset()
  }
  return (
    <form className="card f" onSubmit={go}><h4>{title}</h4>
      <div className="r">{fields.map((x) => x.opts
        ? <select key={x.n} name={x.n} aria-label={x.label} required defaultValue=""><option value="" disabled>{x.label}</option>{x.opts.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}</select>
        : <input key={x.n} name={x.n} type={x.type || 'text'} step={x.step} placeholder={x.label} aria-label={x.label} required={!x.optional} />)}</div>
      <div><button className="btn">{cta}</button> <span className="msg">{msg}</span></div></form>
  )
}

// Editable records table. cols: [{k, label, edit?, type?, opts?, get?(row), show?(row)}]
function Records({ rows, cols, onSave, onDelete }) {
  const [ed, setEd] = useState(null); const [draft, setDraft] = useState({})
  if (!rows.length) return <p className="msg">Nothing here yet. Add the first record above.</p>
  const start = (r) => { setEd(r.key); setDraft(Object.fromEntries(cols.filter((c) => c.edit).map((c) => [c.k, c.get ? c.get(r) : r[c.k] ?? '']))) }
  const set = (k) => (e) => setDraft({ ...draft, [k]: e.target.value })
  const editable = cols.some((c) => c.edit)
  return (
    <div className="card tw"><table><thead><tr>{cols.map((c) => <th key={c.k} className="t">{c.label}</th>)}<th /></tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r.key}>{cols.map((c) => (
          <td key={c.k} className="t">{ed === r.key && c.edit
            ? (c.opts ? <select value={draft[c.k]} onChange={set(c.k)} aria-label={c.label}>{c.opts.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}</select>
              : <input type={c.type || 'text'} step={c.step} value={draft[c.k]} onChange={set(c.k)} aria-label={c.label} style={{ width: '100%', minWidth: 90 }} />)
            : c.show ? c.show(r) : r[c.k] ?? '—'}</td>))}
          <td className="t" style={{ whiteSpace: 'nowrap' }}>{ed === r.key
            ? <><button className="btn sm" onClick={async () => { if (!(await onSave(r, draft))) setEd(null) }}>Save</button> <button className="btn ghost sm" onClick={() => setEd(null)}>Cancel</button></>
            : <>{editable && <button className="btn ghost sm" onClick={() => start(r)}>Edit</button>} <button className="btn ghost sm" onClick={() => window.confirm('Delete this record? This cannot be undone.') && onDelete(r)}>Delete</button></>}</td></tr>))}
      </tbody></table></div>
  )
}

const TABS = [['clubs', 'Clubs'], ['players', 'Players'], ['seasons', 'Seasons'], ['fixtures', 'Fixtures & results'], ['goals', 'Match events']]
const localDT = (iso) => { const d = new Date(iso); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16) }

export default function Admin({ email, isAdmin, checkingAdmin, adminError }) {
  const L = useLeague(); const [tab, setTab] = useState('clubs'); const [note, setNote] = useState('')
  if (!email) return <Navigate to="/login" replace />
  if (checkingAdmin) return <><PageHead noSeason title="Manage cup" sub="Checking administrator access." /><div className="empty">Checking administrator access…</div></>
  if (!isAdmin) return (<>
    <PageHead noSeason title="Administrator access required" sub={`Signed in as ${email}.`} />
    <div className="card">
      <p className="msg">This account is not authorized to manage cup records. Sign in with an administrator account or ask the project owner to grant access.</p>
      {adminError && <p className="err" role="alert">Could not verify administrator access: {adminError}. Run the admin access setup SQL in Supabase.</p>}
      <button className="btn ghost" onClick={() => supabase.auth.signOut()}>Sign out</button>
    </div>
  </>)
  const fail = (m) => { setNote(m); return m }
  const run = async (q, ok) => {
    const { error } = await q
    if (error) return fail(error.code === '23503' ? 'Other records depend on this one. Remove or reassign them first.' : error.code === '23505' ? 'That record already exists.' : error.message)
    await L.reload(); setNote(ok); return null
  }
  const name = (id) => L.teams.find((t) => String(t.id) === String(id))?.name ?? '?'
  const short = (id) => L.teams.find((t) => String(t.id) === String(id))?.short ?? '?'
  const T = L.teams.map((t) => ({ v: t.id, l: t.name })), S = L.seasons.map((s) => ({ v: s.id, l: s.year }))
  const yr = (id) => L.seasons.find((s) => s.id === +id)?.year ?? '?'
  const fxLabel = (f) => `${short(f.home_id)} v ${short(f.away_id)} · ${yr(f.season_id)} · ${new Date(f.kickoff).toLocaleDateString('en-GB')}`
  const F = L.fixtures.map((f) => ({ v: f.id, l: fxLabel(f) })), P = L.players.map((p) => ({ v: p.id, l: `${p.name} (${short(p.team_id)})` }))
  const goals = (fid, team, skip) => L.events.filter((e) => e.fixture_id === fid && e.team_id === team && (e.event_type || 'goal') === 'goal' && e.id !== skip).length
  const del = (table, key = 'id') => (r) => run(supabase.from(table).delete().eq(key, r[key]), 'Deleted.')
  const persistTeamUpdates = async (updates, success) => {
    const results = await Promise.all(updates.map(({ id, values }) => supabase.from('teams').update(values).eq('id', id).select('id')))
    const bad = results.find((result) => result.error)
    if (bad) {
      await L.reload()
      return fail(`Team changes were not saved: ${bad.error.message}`)
    }
    if (results.some((result) => !result.data?.length)) {
      await L.reload()
      return fail('No matching team record was updated. Check that the team still exists and this account has admin write access in Supabase.')
    }
    await L.reload(); setNote(success); return null
  }
  const addTeam = async (v) => {
    const placeholderId = '__new_team__'
    const codedTeams = assignTeamCodes([...L.teams, { id: placeholderId, name: v.name }])
    const newTeam = codedTeams.find((team) => team.id === placeholderId)
    const { error } = await supabase.from('teams').insert({
      name: v.name, short: newTeam.short, color: v.color || '#E31E32', stadium: v.stadium || null,
    })
    if (error) return fail(error.code === '23505' ? 'That club already exists.' : error.message)
    const updates = codedTeams
      .filter((team) => team.id !== placeholderId)
      .filter((team) => L.teams.find((existing) => existing.id === team.id)?.short !== team.short)
      .map((team) => ({ id: team.id, values: { short: team.short } }))
    return persistTeamUpdates(updates, 'Club added.')
  }
  const saveTeam = (record, draft) => {
    const codedTeams = assignTeamCodes(L.teams.map((team) => team.id === record.id
      ? { ...team, name: draft.name }
      : team))
    const updates = codedTeams.flatMap((team) => {
      const current = L.teams.find((existing) => existing.id === team.id)
      const values = team.id === record.id
        ? { name: draft.name, short: team.short, color: draft.color, stadium: draft.stadium || null }
        : current.short !== team.short ? { short: team.short } : null
      return values ? [{ id: team.id, values }] : []
    })
    return persistTeamUpdates(updates, 'Club updated.')
  }

  const saveFixture = (r, d) => {
    const hs = d.home_score === '' ? null : +d.home_score, as = d.away_score === '' ? null : +d.away_score
    const hp = d.home_penalties === '' ? null : +d.home_penalties, ap = d.away_penalties === '' ? null : +d.away_penalties
    if (d.home_id === d.away_id) return fail('Home and away must be different clubs.')
    if ((hs === null) !== (as === null)) return fail('Enter both scores, or leave both empty.')
    if ((hp === null) !== (ap === null)) return fail('Enter both penalty scores, or leave both empty.')
    const teamsChanged = d.home_id !== String(r.home_id) || d.away_id !== String(r.away_id)
    if (teamsChanged && L.events.some((e) => e.fixture_id === r.id)) return fail('Remove this match\'s goals before changing the clubs.')
    if (hs !== null && (goals(r.id, r.home_id) > hs || goals(r.id, r.away_id) > as)) return fail('Score is lower than the goals already recorded for this match.')
    return run(supabase.from('fixtures').update({ season_id: +d.season_id, home_id: d.home_id, away_id: d.away_id, kickoff: new Date(d.kickoff).toISOString(), venue: d.venue || null, stage: d.stage || null, home_penalties: hp, away_penalties: ap, home_notes: d.home_notes || null, away_notes: d.away_notes || null, home_score: hs, away_score: as, status: hs === null ? 'scheduled' : 'completed' }).eq('id', r.id), 'Fixture updated.')
  }
  const checkGoal = (fid, playerId, skip) => {
    const f = L.fixtures.find((x) => x.id === +fid), p = L.players.find((x) => x.id === +playerId)
    if (!f || !p) return [null, 'Choose a valid fixture and player.']
    if (p.team_id !== f.home_id && p.team_id !== f.away_id) return [null, 'That player is not on either team in this match.']
    if (f.status === 'completed' && goals(f.id, p.team_id, skip) >= (p.team_id === f.home_id ? f.home_score : f.away_score)) return [null, 'This team already has all its goals recorded for the final score.']
    return [{ fixture_id: f.id, player_id: p.id, team_id: p.team_id }, null]
  }
  const eventWrite = (v, id) => {
    const eventType = v.event_type || 'goal'
    let base
    if (eventType === 'goal') {
      const [goalRow, goalError] = checkGoal(v.fixture_id, v.player_id, id)
      if (goalError) return fail(goalError)
      base = goalRow
    }
    if (!base) {
      const f = L.fixtures.find((x) => x.id === +v.fixture_id), p = L.players.find((x) => x.id === +v.player_id)
      if (!f || !p) return fail('Choose a valid fixture and player.')
      if (p.team_id !== f.home_id && p.team_id !== f.away_id) return fail('That player is not on either team in this match.')
      base = { fixture_id: f.id, player_id: p.id, team_id: p.team_id }
    }
    const cardCount = eventType === 'yellow_card' ? (+v.card_count || 1) : 1
    const record = { ...base, minute: v.minute ? +v.minute : null, event_type: eventType, card_count: cardCount }
    return run(id ? supabase.from('events').update(record).eq('id', id) : supabase.from('events').insert(record), id ? 'Match event updated.' : 'Match event added.')
  }

  return (<>
    <PageHead noSeason title="Manage cup" sub={`Signed in as ${email}. Every change saves straight to Supabase.`} />
    <div className="bar"><div className="tabs" role="tablist">{TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => { setTab(k); setNote('') }}>{l}</button>)}</div>
      <button className="btn ghost" onClick={() => supabase.auth.signOut()}>Sign out</button></div>
    {note && <p className="chip" role="status" style={{ marginBottom: 20 }}>{note}</p>}

    {tab === 'clubs' && <><AddForm title="Add club" cta="Add club" fields={[{ n: 'name', label: 'Club name' }, { n: 'color', label: 'Crest colour', type: 'color', optional: true }, { n: 'stadium', label: 'Stadium', optional: true }]}
      submit={addTeam} />
      <p className="msg">Club codes use the first three letters of the name; duplicate prefixes automatically get extra letters.</p>
      <Records rows={L.teams.map((t) => ({ ...t, key: t.id }))} cols={[{ k: 'name', label: 'Club', edit: 1 }, { k: 'short', label: 'Code' }, { k: 'color', label: 'Colour', edit: 1, type: 'color', show: (r) => <span style={{ background: r.color, width: 22, height: 22, borderRadius: 6, display: 'inline-block' }} /> }, { k: 'stadium', label: 'Stadium', edit: 1 }]}
        onSave={saveTeam} onDelete={del('teams')} /></>}

    {tab === 'players' && <><AddForm title="Add player" cta="Add player" fields={[{ n: 'team', label: 'Club', opts: T }, { n: 'name', label: 'Player name' }]} submit={(v) => run(supabase.from('players').insert({ team_id: v.team, name: v.name }), 'Player added.')} />
      <Records rows={L.players.map((p) => ({ ...p, key: p.id }))} cols={[{ k: 'name', label: 'Player', edit: 1 }, { k: 'team_id', label: 'Club', edit: 1, opts: T, show: (r) => name(r.team_id) }]}
        onSave={(r, d) => run(supabase.from('players').update({ name: d.name, team_id: d.team_id }).eq('id', r.id), 'Player updated.')} onDelete={del('players')} /></>}

    {tab === 'seasons' && <><AddForm title="Add season" cta="Add season" fields={[{ n: 'year', label: 'Year', type: 'number' }]} submit={(v) => run(supabase.from('seasons').insert({ year: +v.year }), 'Season added.')} />
      <Records rows={L.seasons.map((s) => ({ ...s, key: s.id }))} cols={[{ k: 'year', label: 'Season', edit: 1, type: 'number' }]} onSave={(r, d) => run(supabase.from('seasons').update({ year: +d.year }).eq('id', r.id), 'Season updated.')} onDelete={del('seasons')} />
      <div style={{ height: 24 }} /><AddForm title="Register a club and enter its yearly points" cta="Register" fields={[{ n: 'season', label: 'Season', opts: S }, { n: 'team', label: 'Club', opts: T }, { n: 'total_points', label: 'Total points', type: 'number', step: 'any' }]} submit={(v) => run(supabase.from('registrations').insert({ season_id: +v.season, team_id: v.team, total_points: Number(v.total_points) }), 'Registered.')} />
      <p className="msg">Yearly points appear on Total ranking only. They do not affect match standings.</p>
      <Records rows={L.registrations.map((r) => ({ ...r, key: `${r.season_id}-${r.team_id}` }))} cols={[{ k: 'season_id', label: 'Season', show: (r) => yr(r.season_id) }, { k: 'team_id', label: 'Club', show: (r) => name(r.team_id) }, { k: 'total_points', label: 'Yearly points', edit: 1, type: 'number', step: 'any' }]}
        onSave={(r, d) => run(supabase.from('registrations').update({ total_points: Number(d.total_points) }).match({ season_id: r.season_id, team_id: r.team_id }), 'Yearly points updated.')}
        onDelete={(r) => run(supabase.from('registrations').delete().match({ season_id: r.season_id, team_id: r.team_id }), 'Registration removed.')} /></>}

    {tab === 'fixtures' && <><AddForm title="Schedule fixture" cta="Schedule" fields={[{ n: 'season', label: 'Season', opts: S }, { n: 'home', label: 'Home', opts: T }, { n: 'away', label: 'Away', opts: T }, { n: 'kickoff', label: 'Kickoff', type: 'datetime-local' }, { n: 'venue', label: 'Venue', optional: true }]}
      submit={(v) => v.home === v.away ? fail('Home and away must be different clubs.') : run(supabase.from('fixtures').insert({ season_id: +v.season, home_id: v.home, away_id: v.away, kickoff: new Date(v.kickoff).toISOString(), venue: v.venue || null }), 'Fixture scheduled.')} />
      <p className="msg">To record a result, click Edit on a match. Historical fixtures also support stage, penalty scores, and team notes.</p>
      <Records rows={[...L.fixtures].sort((a, b) => b.kickoff.localeCompare(a.kickoff)).map((f) => ({ ...f, key: f.id }))}
        cols={[{ k: 'season_id', label: 'Season', edit: 1, opts: S, show: (r) => yr(r.season_id) }, { k: 'home_id', label: 'Home', edit: 1, opts: T, show: (r) => name(r.home_id) }, { k: 'away_id', label: 'Away', edit: 1, opts: T, show: (r) => name(r.away_id) },
          { k: 'kickoff', label: 'Kickoff', edit: 1, type: 'datetime-local', get: (r) => localDT(r.kickoff), show: (r) => new Date(r.kickoff).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) },
          { k: 'stage', label: 'Stage', edit: 1 }, { k: 'venue', label: 'Venue', edit: 1 }, { k: 'home_score', label: 'Home goals', edit: 1, type: 'number' }, { k: 'away_score', label: 'Away goals', edit: 1, type: 'number' },
          { k: 'home_penalties', label: 'Home pens', edit: 1, type: 'number' }, { k: 'away_penalties', label: 'Away pens', edit: 1, type: 'number' }, { k: 'home_notes', label: 'Home notes', edit: 1 }, { k: 'away_notes', label: 'Away notes', edit: 1 }]}
        onSave={saveFixture} onDelete={del('fixtures')} /></>}

    {tab === 'goals' && <><AddForm title="Add match event" cta="Add event" fields={[
        { n: 'fixture_id', label: 'Fixture', opts: F },
        { n: 'event_type', label: 'Event type', opts: [{ v: 'goal', l: 'Goal' }, { v: 'yellow_card', l: 'Yellow card' }, { v: 'red_card', l: 'Red card' }] },
        { n: 'player_id', label: 'Player', opts: P },
        { n: 'minute', label: 'Minute', type: 'number', optional: true },
        { n: 'card_count', label: 'Yellow cards (1 or 2)', type: 'number', optional: true }
      ]} submit={(v) => eventWrite(v)} />
      <Records rows={[...L.events].reverse().map((e) => ({ ...e, key: e.id }))}
        cols={[{ k: 'fixture_id', label: 'Fixture', edit: 1, opts: F, show: (r) => { const f = L.fixtures.find((x) => x.id === r.fixture_id); return f ? fxLabel(f) : '?' } },
          { k: 'event_type', label: 'Event', edit: 1, opts: [{ v: 'goal', l: 'Goal' }, { v: 'yellow_card', l: 'Yellow card' }, { v: 'red_card', l: 'Red card' }], show: (r) => ({ goal: 'Goal', yellow_card: 'Yellow card', red_card: 'Red card' })[r.event_type || 'goal'] },
          { k: 'player_id', label: 'Player', edit: 1, opts: P, show: (r) => L.players.find((p) => p.id === r.player_id)?.name },
          { k: 'minute', label: 'Minute', edit: 1, type: 'number' },
          { k: 'card_count', label: 'Yellow cards', edit: 1, type: 'number', show: (r) => r.event_type === 'yellow_card' ? (r.card_count || 1) : '—' }]}
        onSave={(r, d) => eventWrite(d, r.id)} onDelete={del('events')} /></>}
  </>)
}
