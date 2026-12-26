// Plain graph queries over the demo data. No AI model is involved here.

const sum = (values) => values.reduce((a, b) => a + b, 0);
const percent = (part, whole) => (whole ? Math.round((100 * part) / whole) : 0);

const pointsFor = (epics, quarter) => sum(epics.map((e) => e.points[quarter]));

export function analyse({ nodes, epics, links }) {
    const ofType = (type) => nodes.filter((n) => n.type === type);
    const last = epics[0].points.length - 1;

    const traced = epics.filter((e) => e.capability);
    const untraced = epics.filter((e) => !e.capability);
    const alignment = epics[0].points.map((_, q) => percent(pointsFor(traced, q), pointsFor(epics, q)));

    const exclusions = ofType('Exclusion');
    const conflicts = epics
        .map((e) => ({ epic: e, exclusion: exclusions.find((x) => e.market && x.excludes === e.market) }))
        .filter((c) => c.exclusion);

    const has = (capability, label) => links.some((l) => l.target === capability && l.label === label);
    const capabilities = ofType('CoreCapability');
    const noWork = capabilities.filter((c) => !has(c.id, 'builds'));
    const noSystem = capabilities.filter((c) => !has(c.id, 'supports'));

    const teams = ofType('Team').map((team) => {
        const own = epics.filter((e) => e.team === team.id);
        return {
            team,
            aligned: percent(pointsFor(own.filter((e) => e.capability), last), pointsFor(own, last)),
        };
    });

    return { alignment, untraced, conflicts, noWork, noSystem, teams };
}

// Turns the analysis into cards. `highlight` lists the nodes to light up.
export function findings(graph) {
    const a = analyse(graph);
    const ids = (items) => items.map((i) => i.id);
    const names = (items) => items.map((i) => i.label).join(', ');
    const first = a.alignment[0];
    const now = a.alignment[a.alignment.length - 1];

    return [
        {
            id: 'alignment',
            title: 'Strategic alignment',
            headline: `${now}% of current work traces to a capability`,
            detail: `Not traceable: ${names(a.untraced) || 'nothing'}.`,
            highlight: ids(a.untraced),
        },
        {
            id: 'drift',
            title: 'Drift',
            headline: `Traceable work went from ${first}% to ${now}% over the year`,
            detail: a.conflicts.length
                ? `Contradicting “where not to play”: ${names(a.conflicts.map((c) => c.epic))}.`
                : 'No work contradicts “where not to play”.',
            highlight: a.conflicts.flatMap((c) => [c.epic.id, c.exclusion.id]),
        },
        {
            id: 'gaps',
            title: 'Gaps',
            headline: `${a.noWork.length} capability with no work, ${a.noSystem.length} with no management system`,
            detail: `No work: ${names(a.noWork) || 'none'}. No management system: ${names(a.noSystem) || 'none'}.`,
            highlight: ids([...a.noWork, ...a.noSystem]),
        },
        {
            id: 'teams',
            title: 'Organizational alignment',
            headline: 'Share of each team’s current work that is traceable',
            detail: a.teams.map((t) => `${t.team.label} ${t.aligned}%`).join(' · '),
            highlight: a.teams.filter((t) => t.aligned < 50).map((t) => t.team.id),
        },
    ];
}

export const buildPrompt = ({ nodes, links }, question) =>
    [
        'You are analysing the strategy knowledge graph of a fictitious company.',
        'Answer using only this data, and name the nodes you relied on.',
        'Epic "points" are story points per quarter, Q1 to Q4 2026.',
        '',
        `Question: ${question}`,
        '',
        JSON.stringify({ nodes, links }),
    ].join('\n');
