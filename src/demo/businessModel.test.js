import { expect, test } from 'vitest';
import { modelGraph, modelNodes, modelLinks } from './businessModel';
import { analyseModel, modelFindings } from './businessModelAnalytics';
import ontology from '../ontology/businessmodel.json';

const a = analyseModel(modelGraph);

test('ids are unique, links resolve, and types come from the ontology', () => {
    const ids = modelGraph.nodes.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
    [...modelLinks, ...a.inferredTargets, ...a.conflicts].forEach((l) => {
        expect(ids).toContain(l.source);
        expect(ids).toContain(l.target);
    });
    const classes = ontology.classes.map((c) => c.id);
    modelNodes.forEach((n) => expect(classes).toContain(n.type));
});

test('infers the unrecorded target, and finds that the strategy ruled it out', () => {
    expect(a.inferredTargets).toEqual([{ source: 'v-wellness', label: 'targets (inferred)', target: 's-city' }]);
    expect(a.conflicts.map((c) => [c.source, c.target])).toEqual([['s-city', 'not-dtc']]);
});

test('traces everything that only serves the ruled-out segment', () => {
    expect([...a.off].sort()).toEqual(
        ['a-marketing', 'c-ads', 'ch-stores', 'r-auto', 'rev-app', 's-city', 'v-wellness'],
    );
});

test('adds up the money', () => {
    expect(a.revenue[3]).toBe(890);
    expect(a.onStrategyShare).toEqual([100, 95, 87, 79]);
    expect([a.offRevenue[3], a.offCost[3]]).toEqual([190, 310]);
});

test('finds what the business model leaves out', () => {
    expect(a.unpromised.map((n) => n.id)).toEqual(['htw-trust']);
    expect(a.unsupported.map((n) => n.id)).toEqual(['cap-community']);
    const ids = modelGraph.nodes.map((n) => n.id);
    modelFindings(modelGraph).forEach((f) => f.highlight.forEach((id) => expect(ids).toContain(id)));
});
