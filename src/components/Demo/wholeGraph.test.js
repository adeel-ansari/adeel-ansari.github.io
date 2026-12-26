import { buildGraph, LAYOUT } from './wholeGraph';

test('every node has its own place', () => {
    const { nodes } = buildGraph();
    const spots = nodes.map((n) => String(LAYOUT.places[n.id]));
    expect(spots).not.toContain('undefined');
    expect(new Set(spots).size).toBe(nodes.length);
});
