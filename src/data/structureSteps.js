import { ORG, excerpt } from './platform.js';

// Chapter 1. Each step adds circles to the graph; the last one follows a path through it.
export const STEPS = [
    {
        name: 'Aspiration', question: 'What does winning look like?', adds: ['asp'],
        text: `Everything else hangs from this. For ${ORG}, winning means that health organizations can answer questions together without giving up their data.`,
    },
    {
        name: 'Where to play', question: 'Where will we play, and where won’t we?', adds: ['wtp-orgs', 'not-hold'],
        text: `${ORG} picks organizations that need to learn from each other’s data. It also rules something out, and that gets its own circle, so that work can be checked against it later.`,
    },
    {
        name: 'How to win', question: 'How will we win there?', adds: ['htw-answers'],
        text: 'By sharing answers instead of records. It links to where they play, because a way of winning only makes sense in a particular place.',
    },
    {
        name: 'Capabilities', question: 'What must we be good at?', adds: ['cap-privacy', 'cap-access'],
        text: 'Two of the capabilities that make sharing answers possible: protecting privacy, and letting each member control who can ask what.',
    },
    {
        name: 'Management systems', question: 'What keeps those capabilities strong?', adds: ['ms-reviews'],
        text: 'Regular privacy and security reviews support both. Without something like them, a capability can fade and nobody notices.',
    },
    {
        name: 'The work', question: 'What are people doing day to day?', adds: ['w-totals', 'w-access', 'w-hosted'],
        text: 'Work isn’t one of the five choices, but this is where a strategy happens. Two of these pieces of work build a capability. The third isn’t linked to anything.',
    },
    {
        name: 'Follow a line', question: 'Why are we doing this?', adds: [], trace: ['w-totals', 'cap-privacy', 'htw-answers', 'wtp-orgs', 'asp'],
        text: 'Holding back small totals protects privacy, which enables the way they win, where they chose to play, for the aspiration. Nobody has drawn that line for the hosted copies.',
    },
];

export const CASCADE = excerpt({
    'asp': [430, 45], 'wtp-orgs': [430, 145], 'not-hold': [680, 145], 'htw-answers': [430, 245],
    'cap-privacy': [270, 345], 'cap-access': [590, 345], 'ms-reviews': [430, 405],
    'w-totals': [190, 480], 'w-access': [670, 480], 'w-hosted': [840, 480],
}, { without: 'conflicts with' });
