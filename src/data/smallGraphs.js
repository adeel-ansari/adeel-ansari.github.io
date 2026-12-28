// Hand-placed pictures: [x, y, radius, colour, label]. Nodes without a label
// only suggest that the graph carries on.
const GREEN = '#eef0e2', LEAF = '#a5d6a0', BLUE = '#9dc3e0', TEAL = '#8fd3bf';
const RUST = '#e6b07c', CLAY = '#dba793', GOLD = '#dcc472', PLUM = '#bfaedb', RED = '#f59a87';

const SHARING = {
    sharing:    [200, 172, 17, GREEN, 'Data sharing'],
    context:    [208, 66, 12, RUST, 'Context'],
    semantics:  [112, 108, 11, PLUM, 'Semantics'],
    ontologies: [58, 38, 10, LEAF, 'Ontologies'],
    catalogs:   [334, 42, 10, BLUE, 'Catalogs'],
    metadata:   [292, 122, 9, GOLD, 'Metadata'],
    formats:    [346, 192, 10, TEAL, 'Table formats'],
    federation: [286, 250, 11, BLUE, 'Federation'],
    lineage:    [356, 304, 8, PLUM, 'Lineage'],
    contracts:  [212, 306, 9, RUST, 'Data contracts'],
    access:     [112, 284, 9, GOLD, 'Access control'],
    deid:       [62, 200, 11, CLAY, 'De-identification'],
    a: [146, 24, 5, RUST],  b: [268, 18, 4, GOLD],  c: [18, 104, 5, PLUM],
    d: [386, 112, 5, TEAL], e: [390, 250, 4, BLUE], f: [22, 266, 5, CLAY],
    g: [48, 326, 4, GOLD],  h: [290, 330, 4, LEAF], i: [152, 226, 4, TEAL],
    j: [244, 116, 4, CLAY], k: [142, 332, 4, BLUE],
};
const names = Object.entries(SHARING).filter(([id, n]) => n[4] && id !== 'sharing').map(([, n]) => n[4].toLowerCase());

export const sharingGraph = {
    nodes: SHARING,
    label: `A knowledge graph of ideas connected to data sharing: ${names.join(', ')}.`,
    links: [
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
    ],
};

// A small excerpt of the Tidewell demo: strategy at the top, work at the
// bottom, and one piece of work that has drifted away.
export const driftGraph = {
    nodes: {
        aspiration: [200, 34, 13, RUST, 'Care wherever you live'],
        win:        [110, 124, 11, BLUE, 'Nurse-led care'],
        play:       [290, 124, 11, LEAF, 'Rural communities'],
        team:       [55, 214, 10, CLAY, 'Care teams'],
        monitor:    [165, 214, 10, CLAY, 'Monitoring'],
        schedule:   [55, 300, 9, GREEN, 'Nurse scheduling'],
        alerts:     [180, 300, 9, GREEN, 'Early alerts'],
        app:        [320, 300, 9, RED, 'City wellness app'],
    },
    label: 'A small strategy graph. Most work connects up to the company’s aspiration; a city wellness app has drifted from its choice to serve rural communities.',
    links: [
        ['aspiration', 'win'], ['aspiration', 'play'], ['win', 'play'],
        ['win', 'team'], ['win', 'monitor'], ['team', 'monitor'],
        ['team', 'schedule'], ['monitor', 'alerts'], ['monitor', 'schedule'],
        ['play', 'app', 'drift'],
    ],
};
