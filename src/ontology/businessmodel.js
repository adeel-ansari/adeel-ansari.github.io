import data from './businessmodel.json';

export const GROUP_COLORS = {
    'Business Model': '#5c3d1e',
    'Offer':          '#c07a3d',
    'Customers':      '#6b8c6e',
    'Infrastructure': '#7a8fa8',
    'Finances':       '#9c6b5e',
    'Strategy':       '#9e9087',
};

export const GROUP_ORDER = Object.keys(GROUP_COLORS);

// 'Strategy' holds the classes borrowed from other ontologies.
export const LAYOUT = {
    cascadeGroups: ['Business Model', 'Customers', 'Offer', 'Infrastructure', 'Finances'],
    supportingGroups: ['Strategy'],
};

export const classById = Object.fromEntries(data.classes.map((c) => [c.id, c]));

export const propertiesFor = (classId) => data.properties.filter((p) => p.domain === classId);

export const classesInGroup = (group) => data.classes.filter((c) => c.group === group);

export const labelFor = (id) => classById[id]?.label ?? id;

export const buildGraph = () => ({
    nodes: data.classes.map(({ id, label, group }) => ({ id, label, group })),
    links: [
        ...data.properties
            .filter((p) => p.kind === 'object')
            .map((p) => ({ source: p.domain, target: p.range, link_label: p.id.split('.')[1], kind: 'property' })),
        ...data.classes
            .filter((c) => c.subClassOf)
            .map((c) => ({ source: c.id, target: c.subClassOf, link_label: 'subClassOf', kind: 'subclass' })),
    ],
});

export default data;
