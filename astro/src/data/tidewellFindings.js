import { epics, graph } from '../../../src/demo/tidewell.js';
import { inferredLinks } from '../../../src/demo/analytics.js';

// `nodes` are ids in the Tidewell data; the graph lights them up.
export const FINDINGS = [
    {
        type: 'Conflict',
        title: 'Growth’s strategy goes where the company said it wouldn’t',
        detail: 'The company ruled out direct-to-consumer wellness, and working outside Canada before 2029. Growth is aiming for “Canada’s most downloaded wellness app”, then the US.',
        nodes: ['d-growth', 'not-dtc', 'not-abroad', 'e-wellness', 'e-usa'],
    },
    {
        type: 'Drift',
        title: 'Toronto office work grows while rural nurse hiring shrinks',
        detail: 'Over the year, hiring work falls from 8 points a quarter to 2. The Toronto office rises from 2 to 12.',
        nodes: ['d-people', 'e-recruit', 'e-office', 'cap-nurse'],
    },
    {
        type: 'Gap',
        title: 'Two capabilities have no company management system',
        detail: 'Nothing at company level covers privacy, or community and Indigenous partnership.',
        nodes: ['cap-privacy', 'cap-community'],
    },
    {
        type: 'Gap',
        title: 'Nobody tracks the main measure of success',
        detail: 'Winning is measured by patients enrolled, but no management system tracks it.',
        nodes: ['m-enrolled', 'asp'],
    },
];

// An excerpt of the Tidewell graph, placed by hand: company choices at the top,
// departments and their work at the bottom.
const PLACES = {
    'asp': [470, 48], 'm-enrolled': [690, 48],
    'htw-trust': [90, 142], 'htw-nurse': [345, 142], 'wtp-rural': [530, 142], 'not-dtc': [710, 142], 'not-abroad': [865, 142],
    'cap-privacy': [90, 240], 'cap-community': [220, 240], 'cap-nurse': [350, 240], 'ms-quality': [485, 240], 'cap-monitor': [620, 240],
    'd-people': [420, 338], 'd-growth': [785, 338],
    'e-recruit': [270, 420], 'e-office': [540, 420], 'e-wellness': [700, 420], 'e-usa': [865, 420],
};

const points = Object.fromEntries(epics.map((e) => [e.id, e.points]));

export const EXCERPT = {
    nodes: graph.nodes.filter((n) => PLACES[n.id]).map(({ id, type, label }) => ({
        id, type, label, x: PLACES[id][0], y: PLACES[id][1], points: points[id],
    })),
    links: [...graph.links, ...inferredLinks(graph)].filter((l) => PLACES[l.source] && PLACES[l.target]),
};
