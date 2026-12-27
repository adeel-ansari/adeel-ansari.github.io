import React from 'react';

const GREEN = '#2f5d46', LEAF = '#4a7350', BLUE = '#4f6b82', TEAL = '#3d7566';
const RUST = '#9a5522', CLAY = '#8f4f42', GOLD = '#7d6526', PLUM = '#6b5b80';

// Hand-placed: [x, y, radius, colour, label]. Nodes without a label are only
// there to suggest that the graph carries on.
const NODES = {
    sharing:    [200, 172, 25, GREEN, 'Data sharing'],
    context:    [208, 66, 18, RUST, 'Context'],
    semantics:  [112, 108, 17, PLUM, 'Semantics'],
    ontologies: [58, 38, 16, LEAF, 'Ontologies'],
    catalogs:   [334, 42, 16, BLUE, 'Catalogs'],
    metadata:   [292, 122, 13, GOLD, 'Metadata'],
    formats:    [346, 192, 16, TEAL, 'Table formats'],
    federation: [286, 250, 17, BLUE, 'Federation'],
    lineage:    [356, 304, 12, PLUM, 'Lineage'],
    contracts:  [212, 312, 14, RUST, 'Data contracts'],
    access:     [112, 284, 14, GOLD, 'Access control'],
    deid:       [62, 200, 17, CLAY, 'De-identification'],
    a: [146, 24, 7, RUST],  b: [268, 18, 6, GOLD],  c: [18, 104, 7, PLUM],
    d: [386, 112, 7, TEAL], e: [390, 250, 6, BLUE], f: [22, 266, 7, CLAY],
    g: [48, 326, 6, GOLD],  h: [290, 330, 6, LEAF], i: [152, 226, 6, TEAL],
    j: [244, 116, 5, CLAY], k: [142, 332, 5, BLUE],
};

const LINKS = [
    ['sharing', 'context'], ['sharing', 'semantics'], ['sharing', 'metadata'], ['sharing', 'formats'],
    ['sharing', 'federation'], ['sharing', 'contracts'], ['sharing', 'access'], ['sharing', 'deid'],
    ['context', 'semantics'], ['semantics', 'ontologies'], ['context', 'metadata'], ['metadata', 'catalogs'],
    ['metadata', 'formats'], ['federation', 'formats'], ['federation', 'lineage'], ['access', 'deid'],
    ['access', 'contracts'], ['context', 'catalogs'],
    ['a', 'ontologies'], ['a', 'context'], ['b', 'context'], ['b', 'catalogs'], ['c', 'ontologies'],
    ['c', 'semantics'], ['c', 'deid'], ['d', 'catalogs'], ['d', 'formats'], ['e', 'formats'],
    ['e', 'lineage'], ['f', 'deid'], ['f', 'access'], ['g', 'access'], ['g', 'f'], ['h', 'contracts'],
    ['h', 'lineage'], ['i', 'sharing'], ['i', 'access'], ['j', 'context'], ['j', 'sharing'],
    ['k', 'access'], ['k', 'contracts'],
];

const nodes = Object.entries(NODES);
const labels = nodes.filter(([, node]) => node[4]);

const SharingGraph = () => (
    <svg
        className="sharing-graph"
        viewBox="0 0 400 346"
        role="img"
        aria-label={`A knowledge graph of ideas connected to data sharing: ${
            labels.slice(1).map(([, node]) => node[4].toLowerCase()).join(', ')}.`}
    >
        {LINKS.map(([a, b]) => (
            <line
                key={`${a}-${b}`}
                x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]}
                className="home-link"
            />
        ))}
        {nodes.map(([id, [x, y, r, color]]) => <circle key={id} cx={x} cy={y} r={r} fill={color} />)}
        {labels.map(([id, [x, y, r, , label]]) => <text key={id} x={x} y={y + r + 14}>{label}</text>)}
    </svg>
);

export default SharingGraph;
