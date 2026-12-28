import { graph } from '../demo/tidewell.js';

// The path from one piece of work up to the aspiration.
const TRACE = ['e-recruit', 'cap-nurse', 'htw-nurse', 'wtp-rural', 'asp'];

// Each step adds nodes to the graph; the last one follows a path through it.
export const STEPS = [
    {
        name: 'Aspiration', question: 'What does winning look like?', adds: ['asp'],
        text: 'Everything else hangs from this. For Tidewell, winning is continuous care, wherever Canadians live.',
    },
    {
        name: 'Where to play', question: 'Where will we play, and where won’t we?', adds: ['wtp-rural', 'not-dtc'],
        text: 'Tidewell picks rural and remote adults. It also rules something out, and that gets its own circle, so that work can be checked against it later.',
    },
    {
        name: 'How to win', question: 'How will we win there?', adds: ['htw-nurse'],
        text: 'Nurse-led care, working with local clinics. It links to where they play, because a way of winning only makes sense in a particular place.',
    },
    {
        name: 'Capabilities', question: 'What must we be good at?', adds: ['cap-nurse', 'cap-monitor'],
        text: 'Two of the capabilities that make nurse-led care possible: running nurse care teams, and monitoring patients from a distance.',
    },
    {
        name: 'Management systems', question: 'What keeps those capabilities strong?', adds: ['ms-quality'],
        text: 'A clinical quality and safety committee supports both. This is the choice I find easiest to forget.',
    },
    {
        name: 'The work', question: 'What are people doing day to day?', adds: ['e-recruit', 'e-alerts', 'e-office'],
        text: 'Work isn’t one of the five choices, but this is where a strategy happens. Two of these pieces of work build a capability. The third isn’t linked to anything.',
    },
    {
        name: 'Follow a line', question: 'Why are we doing this?', adds: [], trace: TRACE,
        text: 'Recruiting rural nurses builds a capability, which enables the way they win, where they chose to play, for the aspiration. Nobody can draw that line for the Toronto office.',
    },
];

const PLACES = {
    'asp': [430, 45], 'wtp-rural': [430, 145], 'not-dtc': [680, 145], 'htw-nurse': [430, 245],
    'cap-nurse': [270, 345], 'cap-monitor': [590, 345], 'ms-quality': [430, 405],
    'e-recruit': [190, 480], 'e-alerts': [670, 480], 'e-office': [840, 480],
};

export const CASCADE = {
    nodes: graph.nodes.filter((n) => PLACES[n.id]).map(({ id, type, label }) => ({
        id, type, label, x: PLACES[id][0], y: PLACES[id][1],
    })),
    links: graph.links.filter((l) => PLACES[l.source] && PLACES[l.target]),
};
