import { ORG, excerpt } from './platform.js';

// Chapter 2. The choices that shaped the others, with what each one costs.
export const DECISIONS = [
    {
        type: 'Where not to play',
        title: 'Never hold anyone’s data',
        detail: 'Sharing is easier to agree to when nobody hands their records over. The cost is speed, because each member has to answer for itself.',
        nodes: ['asp', 'not-hold', 'wtp-groups', 'htw-answers', 'cap-access'],
    },
    {
        type: 'How to win',
        title: 'Make it open source',
        detail: `Members can inspect it, change it, and keep running it if ${ORG} closes. The cost is giving away what others would sell.`,
        nodes: ['htw-open', 'wtp-orgs', 'cap-community', 'ms-roadmap'],
    },
    {
        type: 'Capability',
        title: 'Agree on what words mean',
        detail: 'If two hospitals count “diabetes” differently, the total is wrong and nobody can tell. The cost is slow, careful discussion.',
        nodes: ['htw-answers', 'cap-meaning', 'ms-council'],
    },
    {
        type: 'Capability',
        title: 'Help members get started',
        detail: 'A network is worth little until several organizations join. The cost is time spent on setup instead of new features.',
        nodes: ['htw-open', 'wtp-orgs', 'cap-adopt', 'ms-checkin'],
    },
];

export const STRATEGY = excerpt({
    'asp': [400, 48], 'm-answers': [650, 48],
    'wtp-orgs': [170, 142], 'wtp-groups': [400, 142], 'not-hold': [600, 142], 'not-sell': [735, 142], 'not-records': [865, 142],
    'htw-answers': [290, 240], 'htw-open': [720, 240],
    'cap-meaning': [75, 338], 'cap-privacy': [215, 338], 'cap-access': [360, 338], 'cap-rights': [505, 338], 'cap-adopt': [665, 338], 'cap-community': [825, 338],
    'ms-council': [75, 425], 'ms-reviews': [287, 425], 'ms-checkin': [665, 425], 'ms-roadmap': [825, 425],
});
