// The fictitious nonprofit that the chapters follow: its name, strategy and work.
// The same strategy is written out in public/examples/openward-strategy.md.
export const ORG = 'Openward';

const NODES = {
    'asp':           ['WinningAspiration', 'Answer questions together, keep your own data'],
    'm-answers':     ['Measure', 'Questions answered by three or more members'],
    'wtp-orgs':      ['WhereToPlay', 'Hospitals, clinics and research groups'],
    'wtp-groups':    ['WhereToPlay', 'Questions about groups, not individuals'],
    'not-hold':      ['Exclusion', 'Not: holding anyone’s health data'],
    'not-sell':      ['Exclusion', 'Not: selling data'],
    'not-records':   ['Exclusion', 'Not: replacing health record systems'],
    'htw-answers':   ['HowToWin', 'Share answers, not records'],
    'htw-open':      ['HowToWin', 'Open source that anyone can inspect and run'],
    'cap-meaning':   ['CoreCapability', 'Shared definitions'],
    'cap-privacy':   ['CoreCapability', 'Protecting privacy in answers'],
    'cap-access':    ['CoreCapability', 'Access rules each member controls'],
    'cap-rights':    ['CoreCapability', 'Respecting community rights over data'],
    'cap-adopt':     ['CoreCapability', 'Helping members set up'],
    'cap-community': ['CoreCapability', 'Looking after contributors'],
    'ms-council':    ['ManagementSystem', 'Council of members and patients'],
    'ms-reviews':    ['ManagementSystem', 'Privacy and security reviews'],
    'ms-checkin':    ['ManagementSystem', 'Yearly check-in with each member'],
    'ms-roadmap':    ['ManagementSystem', 'Public roadmap'],
    't-support':     ['FunctionalStrategy', 'Member support'],
    't-funding':     ['FunctionalStrategy', 'Funding'],
    'w-access':      ['Epic', 'Access rules editor'],
    'w-totals':      ['Epic', 'Holding back small totals'],
    'w-setup':       ['Epic', 'Setup guides and training', [8, 6, 4, 2]],
    'w-hosted':      ['Epic', 'Copies hosted for small clinics', [0, 3, 6, 10]],
    'w-dashboard':   ['Epic', 'Paid dashboard for one funder', [0, 1, 4, 7]],
};

const LINKS = [
    ['asp', 'measured by', 'm-answers'],
    ['wtp-orgs', 'serves', 'asp'], ['wtp-groups', 'serves', 'asp'],
    ['not-hold', 'bounds', 'asp'], ['not-sell', 'bounds', 'asp'], ['not-records', 'bounds', 'asp'],
    ['htw-answers', 'applies to', 'wtp-orgs'], ['htw-answers', 'applies to', 'wtp-groups'], ['htw-open', 'applies to', 'wtp-orgs'],
    ['cap-meaning', 'enables', 'htw-answers'], ['cap-privacy', 'enables', 'htw-answers'], ['cap-access', 'enables', 'htw-answers'],
    ['cap-rights', 'enables', 'htw-answers'], ['cap-adopt', 'enables', 'htw-open'], ['cap-community', 'enables', 'htw-open'],
    ['ms-council', 'supports', 'cap-meaning'], ['ms-reviews', 'supports', 'cap-privacy'], ['ms-reviews', 'supports', 'cap-access'],
    ['ms-checkin', 'supports', 'cap-adopt'], ['ms-roadmap', 'supports', 'cap-community'],
    ['t-support', 'does', 'w-setup'], ['t-support', 'does', 'w-hosted'], ['t-funding', 'does', 'w-dashboard'],
    ['w-access', 'builds', 'cap-access'], ['w-totals', 'builds', 'cap-privacy'], ['w-setup', 'builds', 'cap-adopt'],
    // Nobody at the nonprofit wrote these two down. The strategy check worked them out.
    ['w-hosted', 'conflicts with', 'not-hold'], ['w-dashboard', 'conflicts with', 'htw-open'],
];

/** Part of the graph. `places` gives each circle's position by id, and `without` leaves out one kind of link. */
export const excerpt = (places, { without } = {}) => ({
    nodes: Object.entries(places).map(([id, [x, y]]) => {
        const [type, label, points] = NODES[id];
        return { id, type, label, points, x, y };
    }),
    links: LINKS
        .filter(([source, label, target]) => places[source] && places[target] && label !== without)
        .map(([source, label, target]) => ({ source, label, target })),
});
