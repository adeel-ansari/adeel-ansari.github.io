import data from './businessmodel.json';

export const GROUP_COLORS = {
    'Business Model': '#1f3a2d',
    'Offer':          '#9a5522',
    'Customers':      '#4a7350',
    'Infrastructure': '#4f6b82',
    'Finances':       '#8f4f42',
    'Strategy':       '#6f6a58',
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
