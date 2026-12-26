// Checks the business model against the strategy with plain graph queries.
// No AI model is involved here.

const sum = (values) => values.reduce((a, b) => a + b, 0);
const ids = (items) => items.map((i) => i.id);
const names = (items) => items.map((i) => i.label).join(', ');
const plain = (label) => label.replace(/^Not: /, '');

export function analyseModel({ nodes, links }) {
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const ofType = (type) => nodes.filter((n) => n.type === type);
    const from = (id, label) => links.filter((l) => l.source === id && l.label === label).map((l) => l.target);
    const hasIncoming = (id, labels) => links.some((l) => l.target === id && labels.includes(l.label));

    // The ontology's rule: delivered through a channel + the channel reaches a
    // segment => the value proposition targets that segment.
    const inferredTargets = ofType('ValueProposition').flatMap((v) => {
        const stated = from(v.id, 'targets');
        const reached = from(v.id, 'delivered through').flatMap((c) => from(c, 'reaches'));
        return [...new Set(reached)]
            .filter((s) => !stated.includes(s))
            .map((s) => ({ source: v.id, label: 'targets (inferred)', target: s }));
    });

    const conflicts = ofType('CustomerSegment').flatMap((s) =>
        ofType('Exclusion')
            .filter((x) => s.market && x.excludes === s.market)
            .map((x) => ({ source: s.id, label: 'conflicts with', target: x.id })),
    );
    const excluded = new Set(conflicts.map((c) => c.source));

    // A block is off strategy when everything it serves is.
    const off = new Set(excluded);
    const spread = (type, targetsOf) =>
        ofType(type).forEach((n) => {
            const targets = targetsOf(n.id);
            if (targets.length > 0 && targets.every((t) => off.has(t))) off.add(n.id);
        });
    const targetsOf = (id) => [
        ...from(id, 'targets'),
        ...inferredTargets.filter((l) => l.source === id).map((l) => l.target),
    ];
    spread('ValueProposition', targetsOf);
    spread('Channel', (id) => from(id, 'reaches'));
    spread('CustomerRelationship', (id) => from(id, 'with segment'));
    spread('RevenueStream', (id) => from(id, 'paid by'));
    spread('KeyActivity', (id) => from(id, 'creates'));
    spread('Cost', (id) => from(id, 'comes from'));

    const totals = (type, only = () => true) => {
        const items = ofType(type).filter(only);
        return ofType(type)[0].amounts.map((_, q) => sum(items.map((i) => i.amounts[q])));
    };
    const isOff = (n) => off.has(n.id);
    const revenue = totals('RevenueStream');
    const offRevenue = totals('RevenueStream', isOff);
    const offCost = totals('Cost', isOff);
    const onStrategyShare = revenue.map((r, q) => Math.round((100 * (r - offRevenue[q])) / r));

    const unpromised = ofType('HowToWin').filter((h) => !hasIncoming(h.id, ['expresses']));
    const unsupported = ofType('CoreCapability').filter(
        (c) => !links.some((l) => l.target === c.id && l.label === 'builds' && byId[l.source].level === 'model'),
    );

    return { byId, inferredTargets, conflicts, off, revenue, offRevenue, offCost, onStrategyShare, unpromised, unsupported };
}

export function modelFindings(graph) {
    const a = analyseModel(graph);
    const last = a.revenue.length - 1;
    const offNodes = graph.nodes.filter((n) => a.off.has(n.id));
    const offOf = (type) => offNodes.filter((n) => n.type === type);
    const clash = a.conflicts[0];

    return [
        {
            id: 'customers',
            lens: 'customers',
            title: 'Where to play',
            headline: clash
                ? `The model serves a group the strategy ruled out: ${a.byId[clash.source].label}`
                : 'Every segment fits where the strategy chose to play',
            detail: `Nobody recorded who “${names(offOf('ValueProposition'))}” is for. The graph inferred it from the channel it’s sold through.`,
            highlight: [
                ...a.conflicts.flatMap((c) => [c.source, c.target]),
                ...ids([...offOf('ValueProposition'), ...offOf('Channel')]),
            ],
        },
        {
            id: 'revenue',
            lens: 'money',
            title: 'Revenue drift',
            headline: `On-strategy revenue went from ${a.onStrategyShare[0]}% to ${a.onStrategyShare[last]}% over the year`,
            detail: `The rest comes from: ${names(offOf('RevenueStream'))}.`,
            highlight: [...ids([...offOf('RevenueStream'), ...offOf('CustomerSegment')]), ...a.conflicts.map((c) => c.target)],
        },
        {
            id: 'margin',
            lens: 'money',
            title: 'Following the money',
            headline: `The off-strategy business earns $${a.offRevenue[last]}K and costs $${a.offCost[last]}K a quarter`,
            detail: `Traced from ${names(offOf('Cost')).toLowerCase()}, through the activity and value proposition, to the customer who pays.`,
            highlight: ids(offNodes),
        },
        {
            id: 'promise',
            lens: 'delivery',
            title: 'Gaps',
            headline: 'Parts of the strategy never reach the business model',
            detail: `No value proposition promises: ${names(a.unpromised) || 'none missing'}. Nothing builds: ${names(a.unsupported) || 'none missing'}.`,
            highlight: ids([...a.unpromised, ...a.unsupported]),
        },
    ];
}

export const conflictText = (a, id) =>
    a.conflicts.filter((c) => c.source === id).map((c) => plain(a.byId[c.target].label)).join(', ');

export const MODEL_PROMPT_INTRO = [
    'You are analysing the business model and strategy of a fictitious company, as one knowledge graph.',
    'The business model uses the nine blocks of the Business Model Canvas. "level" says which part a node belongs to.',
    '"amounts" are thousands of dollars per quarter, Q1 to Q4 2026.',
];
