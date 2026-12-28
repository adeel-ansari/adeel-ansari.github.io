// Turns an ontology module (see src/ontology in the main folder) into plain
// data that a page can hand to OntologyGraph.
import { onDark } from '../data/colors';

export function graphData({ buildGraph, GROUP_COLORS, LAYOUT, classById, propertiesFor, labelFor }) {
    const { nodes, links } = buildGraph();

    // Several properties can join the same two classes: draw one line with all their names.
    const joined = new Map();
    links.forEach(({ source, target, link_label: label, kind }) => {
        const key = `${source}>${target}>${kind}`;
        const line = joined.get(key) ?? { source, target, kind, labels: [] };
        if (label) line.labels.push(label);
        joined.set(key, line);
    });

    return {
        nodes: nodes.map(({ id, label, group }) => {
            const [x, y] = LAYOUT.places?.[id] ?? [0, 0];
            return { id, label, group, x, y };
        }),
        links: [...joined.values()],
        groups: Object.entries(GROUP_COLORS).map(([name, color]) => ({ name, color: onDark(color) })),
        subclasses: LAYOUT.hasSubclasses !== false,
        details: Object.fromEntries(nodes.map(({ id }) => {
            const { label, description, subClassOf } = classById[id];
            return [id, {
                label, description,
                parent: subClassOf && labelFor(subClassOf),
                properties: propertiesFor(id).map((p) => ({ name: p.id.split('.')[1] ?? p.id, range: labelFor(p.range), data: p.kind !== 'object' })),
            }];
        })),
    };
}
