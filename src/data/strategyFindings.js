import { excerpt } from './platform.js';

// Chapter 3. What the skill reported in both of its test runs, shortened.
export const FINDINGS = [
    {
        type: 'Conflict',
        title: 'Hosting copies may mean holding data',
        detail: 'The strategy rules out holding anyone’s health data. Member support is running copies for clinics that can’t run their own.',
        nodes: ['t-support', 'w-hosted', 'not-hold'],
    },
    {
        type: 'Conflict',
        title: 'The paid dashboard doesn’t look open source',
        detail: 'Everything is meant to be open source, but the dashboard is licensed to one large funder.',
        nodes: ['t-funding', 'w-dashboard', 'htw-open'],
    },
    {
        type: 'Gap',
        title: 'Nobody looks after community rights',
        detail: 'The strategy says it must be good at this. No team, work or management system covers it.',
        nodes: ['cap-rights', 'htw-answers'],
    },
    {
        type: 'Gap',
        title: 'Nobody tracks the measure of success',
        detail: 'Winning is measured by questions that three or more members answer, but nothing tracks that number.',
        nodes: ['m-answers', 'asp'],
    },
];

export const EXCERPT = excerpt({
    'asp': [380, 48], 'm-answers': [620, 48],
    'wtp-orgs': [330, 142], 'not-hold': [770, 142],
    'htw-answers': [220, 240], 'htw-open': [560, 240],
    'cap-privacy': [80, 338], 'cap-rights': [230, 338], 'cap-adopt': [480, 338], 't-support': [640, 338], 't-funding': [870, 338],
    'w-totals': [80, 420], 'ms-reviews': [230, 420], 'w-setup': [520, 420], 'w-hosted': [700, 420], 'w-dashboard': [870, 420],
});
