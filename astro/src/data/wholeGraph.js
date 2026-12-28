// Presents the demo data in the shape graphData.js expects, so the "Whole
// graph" lens is the same explorable, top-to-bottom graph as the ontology pages.
import { graph } from '../../../src/demo/tidewell.js';
import { inferredLinks } from '../../../src/demo/analytics.js';

export const GROUP_COLORS = {
    'Company choices':      '#1f3a2d',
    'Company capabilities': '#8f4f42',
    'Departments':          '#9a5522',
    'Department choices':   '#4f6b82',
    'Work':                 '#4a7350',
};

export const GROUP_ORDER = Object.keys(GROUP_COLORS);

const groupOf = (n) => {
    if (n.type === 'Epic') return 'Work';
    if (n.type === 'FunctionalStrategy') return 'Departments';
    if (n.level === 'department') return 'Department choices';
    return ['CoreCapability', 'ManagementSystem', 'Measure'].includes(n.type)
        ? 'Company capabilities'
        : 'Company choices';
};

// The company's rows sit on top. Each department has a block beneath them, with
// its choices and then its work, two to a row.
const BLOCK = 310;
const CELL = 140;
const CENTRE = (BLOCK * (graph.departments.length - 1)) / 2;
const places = {};

const placeRow = (items, centre, y) =>
    items.forEach((n, i) => { places[n.id] = [centre + (i - (items.length - 1) / 2) * CELL, y]; });

const placePairs = (items, centre, y) => {
    for (let i = 0; i < items.length; i += 2) placeRow(items.slice(i, i + 2), centre, y + i * 41);
};

const companyRow = (...types) => graph.nodes.filter((n) => n.level === 'company' && types.includes(n.type));

placeRow(companyRow('Strategy', 'WinningAspiration'), CENTRE, 0);
placeRow(companyRow('WhereToPlay', 'Exclusion', 'HowToWin'), CENTRE, 100);
placeRow(companyRow('CoreCapability', 'ManagementSystem', 'Measure'), CENTRE, 200);
graph.departments.forEach((d, i) => {
    const centre = i * BLOCK;
    placeRow([d], centre, 350);
    placePairs(graph.nodes.filter((n) => n.department === d.id && n.type !== 'Epic'), centre, 440);
    placePairs(graph.epics.filter((e) => e.department === d.id), centre, 710);
});

export const LAYOUT = { cascadeGroups: GROUP_ORDER, supportingGroups: [], hasSubclasses: false, places };

const links = [...graph.links, ...inferredLinks(graph)];
const nodes = graph.nodes.map((n) => ({ ...n, group: groupOf(n), description: '' }));

export const classById = Object.fromEntries(nodes.map((n) => [n.id, n]));
export const labelFor = (id) => classById[id]?.label ?? id;
export const propertiesFor = (id) =>
    links
        .filter((l) => l.source === id)
        .map((l) => ({ id: `${l.source}.${l.label}.${l.target}`, kind: 'object', range: l.target }));

// Long labels don't fit in an ellipse; the side panel shows them in full.
const shorten = (text) => (text.length <= 34 ? text : `${text.slice(0, text.lastIndexOf(' ', 33))}…`);

// Links are unlabelled here to keep the full picture readable; selecting a node
// lists its links by name.
export const buildGraph = () => ({
    nodes: nodes.map(({ id, label, group }) => ({ id, label: shorten(label), group })),
    links: links.map((l) => ({ source: l.source, target: l.target, kind: 'property' })),
});
