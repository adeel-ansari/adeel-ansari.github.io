import { expect, test } from 'vitest';
import { graph } from './tidewell';
import { analyse, findings, inferredLinks, linkStatus, buildPrompt, STRATEGY_PROMPT_INTRO } from './analytics';

const score = (id) => analyse(graph).scorecard.find((s) => s.department.id === id);

test('ids are unique and every link joins two existing nodes', () => {
    const ids = new Set(graph.nodes.map((n) => n.id));
    expect(ids.size).toBe(graph.nodes.length);
    [...graph.links, ...inferredLinks(graph)].forEach((l) => {
        expect(ids).toContain(l.source);
        expect(ids).toContain(l.target);
    });
});

test('finds the company-level problems', () => {
    const a = analyse(graph);
    expect(a.alignment[0]).toBeGreaterThan(a.alignment[3]);
    expect(a.conflicts.map((c) => c.epic.id)).toEqual(['e-wellness', 'e-coaching', 'e-usa']);
    expect(a.noWork.map((c) => c.id)).toEqual(['cap-community']);
    expect(a.noSystem.map((c) => c.id)).toEqual(['cap-privacy', 'cap-community']);
});

test('checks departments upward and downward', () => {
    expect(score('d-clinical')).toMatchObject({ up: true, down: true });
    expect(score('d-tech')).toMatchObject({ up: true, down: true });
    // promises a capability that none of its work builds
    expect(score('d-partner')).toMatchObject({ up: true, down: false, follows: 100 });
    // right strategy, but the work is something else
    expect(score('d-people')).toMatchObject({ up: true, down: false, undelivered: [] });
    // faithfully delivers a strategy the company ruled out
    expect(score('d-growth')).toMatchObject({ up: false, down: true });
});

test('marks conflicting and undelivered links', () => {
    const status = linkStatus(graph);
    expect(inferredLinks(graph).map(status)).toEqual(['conflict', 'conflict']);
    expect(status({ source: 'd-partner', label: 'supplies', target: 'cap-community' })).toBe('weak');
    expect(status({ source: 'd-partner', label: 'supplies', target: 'cap-emr' })).toBe('ok');
});

test('findings highlight real nodes, and the prompt carries the data', () => {
    const ids = new Set(graph.nodes.map((n) => n.id));
    findings(graph).forEach((f) => f.highlight.forEach((id) => expect(ids).toContain(id)));
    const prompt = buildPrompt(graph, STRATEGY_PROMPT_INTRO, 'Where are we drifting?');
    expect(prompt).toContain('Where are we drifting?');
    expect(prompt).toContain('d-growth');
});
