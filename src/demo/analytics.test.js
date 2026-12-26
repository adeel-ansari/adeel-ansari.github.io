import { graph } from './tidewell';
import { analyse, findings, buildPrompt } from './analytics';

test('every link joins two existing nodes', () => {
    const ids = new Set(graph.nodes.map((n) => n.id));
    graph.links.forEach((l) => {
        expect(ids).toContain(l.source);
        expect(ids).toContain(l.target);
    });
});

test('finds the planted problems', () => {
    const a = analyse(graph);
    expect(a.alignment[0]).toBeGreaterThan(a.alignment[3]);
    expect(a.conflicts.map((c) => c.epic.id)).toEqual(['e-wellness', 'e-coaching', 'e-usa']);
    expect(a.noWork.map((c) => c.id)).toEqual(['cap-community']);
    expect(a.noSystem.map((c) => c.id)).toEqual(['cap-privacy', 'cap-community']);
    expect(findings(graph)).toHaveLength(4);
});

test('prompt carries the question and the data', () => {
    const prompt = buildPrompt(graph, 'Where are we drifting?');
    expect(prompt).toContain('Where are we drifting?');
    expect(prompt).toContain('cap-community');
});
