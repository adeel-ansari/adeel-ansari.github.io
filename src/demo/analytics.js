// Plain graph queries over the demo data. No AI model is involved here.

const sum = (values) => values.reduce((a, b) => a + b, 0);
const percent = (part, whole) => (whole ? Math.round((100 * part) / whole) : 0);
const pointsFor = (epics, quarter) => sum(epics.map((e) => e.points[quarter]));
const ids = (items) => items.map((i) => i.id);
const names = (items) => items.map((i) => i.label).join(', ');

// A department follows its strategy when at least this share of its work does.
const FOLLOWS_THRESHOLD = 50;

export function analyse({ nodes, departments, epics, links }) {
    const ofType = (type) => nodes.filter((n) => n.level === 'company' && n.type === type);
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

    // Each department is checked in both directions.
    const scorecard = departments.map((department) => {
        const own = epics.filter((e) => e.department === department.id);
        const supplies = capabilities.filter((c) => department.supplies.includes(c.id));
        const ruledOut = exclusions.filter((x) => (department.markets ?? []).includes(x.excludes));
        const undelivered = supplies.filter((c) => !own.some((e) => e.capability === c.id));
        const follows = percent(pointsFor(own.filter((e) => e.follows), last), pointsFor(own, last));

        const up = supplies.length > 0 && ruledOut.length === 0;
        const down = follows >= FOLLOWS_THRESHOLD && undelivered.length === 0;

        let reading = 'Aligned in both directions.';
        if (!up && down) reading = 'Delivering its own strategy well, but it is the wrong strategy for the company.';
        else if (!up) reading = 'Neither its strategy nor its work fits.';
        else if (undelivered.length) reading = `Right strategy, but no work behind: ${names(undelivered)}.`;
        else if (!down) reading = 'Right strategy, but most of its work is something else.';

        return { department, supplies, ruledOut, undelivered, follows, up, down, reading };
    });

    return { alignment, untraced, conflicts, noWork, noSystem, scorecard };
}

// Links nobody wrote down, worked out by comparing departments with exclusions.
export const inferredLinks = (graph) =>
    analyse(graph).scorecard.flatMap(({ department, ruledOut }) =>
        ruledOut.map((x) => ({ source: department.id, label: 'conflicts with', target: x.id })),
    );

// 'conflict' | 'weak' | 'ok': how a link should be drawn.
export function linkStatus(graph) {
    const { scorecard } = analyse(graph);
    const weak = new Set(scorecard.flatMap((s) => s.undelivered.map((c) => `${s.department.id}>${c.id}`)));
    const stray = new Set(graph.epics.filter((e) => !e.follows).map((e) => e.id));

    return ({ source, label, target }) => {
        if (label === 'conflicts with') return 'conflict';
        if (label === 'supplies' && weak.has(`${source}>${target}`)) return 'weak';
        if (label === 'owned by' && stray.has(source)) return 'weak';
        return 'ok';
    };
}

// Turns the analysis into cards. `highlight` lists the nodes to light up, and
// `lens` is the view of the graph that shows them best.
export function findings(graph) {
    const a = analyse(graph);
    const first = a.alignment[0];
    const now = a.alignment[a.alignment.length - 1];
    const aligned = a.scorecard.filter((s) => s.up && s.down);
    const misaligned = a.scorecard.filter((s) => !(s.up && s.down));

    return [
        {
            id: 'departments',
            lens: 'nested',
            title: 'Organizational alignment',
            headline: `${aligned.length} of ${a.scorecard.length} departments align both up and down`,
            detail: `Out of line: ${misaligned.map((s) => s.department.label).join(', ') || 'none'}.`,
            highlight: misaligned.flatMap((s) => [s.department.id, ...ids(s.ruledOut), ...ids(s.undelivered)]),
        },
        {
            id: 'alignment',
            lens: 'nested',
            title: 'Strategic alignment',
            headline: `${now}% of current work builds a company capability`,
            detail: `Not traceable: ${names(a.untraced) || 'nothing'}.`,
            highlight: ids(a.untraced),
        },
        {
            id: 'drift',
            lens: 'nested',
            title: 'Drift',
            headline: `Traceable work went from ${first}% to ${now}% over the year`,
            detail: a.conflicts.length
                ? `Contradicting “where not to play”: ${names(a.conflicts.map((c) => c.epic))}.`
                : 'No work contradicts “where not to play”.',
            highlight: a.conflicts.flatMap((c) => [c.epic.id, c.epic.department, c.exclusion.id]),
        },
        {
            id: 'gaps',
            lens: 'company',
            title: 'Gaps',
            headline: `${a.noWork.length} capability with no work, ${a.noSystem.length} with no management system`,
            detail: `No work: ${names(a.noWork) || 'none'}. No management system: ${names(a.noSystem) || 'none'}.`,
            highlight: ids([...a.noWork, ...a.noSystem]),
        },
    ];
}

export const STRATEGY_PROMPT_INTRO = [
    'You are analysing the strategy knowledge graph of a fictitious company.',
    'It has three nested levels: company strategy, department strategies, and epics (the work).',
    'Epic "points" are story points per quarter, Q1 to Q4 2026.',
];

export const buildPrompt = ({ nodes, links }, intro, question) =>
    [
        ...intro,
        'Answer using only this data, and name the nodes you relied on.',
        '',
        `Question: ${question}`,
        '',
        JSON.stringify({ nodes, links }),
    ].join('\n');
