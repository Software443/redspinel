export function assignTeamCodes(teams) {
  const bases = teams.map((team) => team.name.toUpperCase().replace(/[^A-Z0-9]/g, '') || 'TEAM')
  const countByPrefix = (length) => bases.reduce((counts, base) => {
    const prefix = base.slice(0, length)
    counts.set(prefix, (counts.get(prefix) || 0) + 1)
    return counts
  }, new Map())
  const prefix3Counts = countByPrefix(3)
  const prefix4Groups = new Map()

  bases.forEach((base, index) => {
    const prefix = base.slice(0, 4)
    if (!prefix4Groups.has(prefix)) prefix4Groups.set(prefix, [])
    prefix4Groups.get(prefix).push(index)
  })

  return teams.map((team, index) => {
    const prefix3 = bases[index].slice(0, 3)
    if (prefix3Counts.get(prefix3) === 1) return { ...team, short: prefix3 }

    const prefix4 = bases[index].slice(0, 4)
    const group = prefix4Groups.get(prefix4)
    if (group.length === 1) return { ...team, short: prefix4 }

    const duplicateIndex = [...group]
      .sort((a, b) => teams[a].name.localeCompare(teams[b].name) || String(teams[a].id).localeCompare(String(teams[b].id)))
      .indexOf(index)
    return { ...team, short: `${prefix4}-${duplicateIndex + 1}` }
  })
}
