// Tidewell Health is a fictitious company. All names and figures are invented.
// Node types reuse the Strategy and Agile ontologies where they can; Team and
// Exclusion ("where not to play") are additions for this demo.

export const company = {
    name: 'Tidewell Health',
    summary:
        'A Canadian virtual-care startup helping people in rural and remote communities ' +
        'manage type 2 diabetes and high blood pressure, sold through provincial health ' +
        'programs and employer benefit plans.',
};

export const QUARTERS = ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026'];

const node = (id, type, label, extra = {}) => ({ id, type, label, ...extra });

export const nodes = [
    node('asp', 'WinningAspiration', 'Continuous care, wherever Canadians live'),

    node('wtp-rural', 'WhereToPlay', 'Rural & remote adults in Ontario and Manitoba'),
    node('wtp-payers', 'WhereToPlay', 'Provincial programs & employer plans'),
    node('not-dtc', 'Exclusion', 'Not: direct-to-consumer wellness', { excludes: 'direct-to-consumer' }),
    node('not-abroad', 'Exclusion', 'Not: outside Canada before 2029', { excludes: 'outside-canada' }),

    node('htw-nurse', 'HowToWin', 'Nurse-led virtual care with local primary care'),
    node('htw-trust', 'HowToWin', 'Trusted Canadian health-data stewardship'),

    node('cap-monitor', 'CoreCapability', 'Remote monitoring & early escalation'),
    node('cap-nurse', 'CoreCapability', 'Nurse care-team operations'),
    node('cap-emr', 'CoreCapability', 'Primary care & EMR integration'),
    node('cap-privacy', 'CoreCapability', 'Privacy & data stewardship'),
    node('cap-community', 'CoreCapability', 'Community & Indigenous partnership'),

    node('ms-review', 'ManagementSystem', 'Quarterly strategy review'),
    node('ms-quality', 'ManagementSystem', 'Clinical quality & safety committee'),
    node('ms-budget', 'ManagementSystem', 'Annual resource allocation'),

    node('m-enrolled', 'Measure', 'Patients enrolled'),
    node('m-outcomes', 'Measure', 'Blood sugar & pressure improvement'),
    node('m-retention', 'Measure', '12-month retention'),

    node('t-clinical', 'Team', 'Clinical Care'),
    node('t-platform', 'Team', 'Platform Engineering'),
    node('t-partner', 'Team', 'Partnerships'),
    node('t-growth', 'Team', 'Growth'),
];

// Epics carry the story points spent in each quarter, and optionally the market
// they are aimed at, which is what gets compared with the exclusions.
const epic = (id, label, capability, team, points, market) =>
    ({ id, type: 'Epic', label, capability, team, points, market });

export const epics = [
    epic('e-devices', 'Home glucose & BP device sync', 'cap-monitor', 't-platform', [30, 28, 22, 18]),
    epic('e-alerts', 'Nurse escalation alerts', 'cap-monitor', 't-platform', [20, 18, 16, 12]),
    epic('e-caseload', 'Nurse scheduling & caseloads', 'cap-nurse', 't-clinical', [18, 18, 16, 16]),
    epic('e-protocols', 'Care plan protocols', 'cap-nurse', 't-clinical', [12, 12, 12, 12]),
    epic('e-emr', 'EMR integration with clinics', 'cap-emr', 't-platform', [22, 16, 10, 6]),
    epic('e-onboard', 'Provincial program onboarding', 'cap-emr', 't-partner', [10, 10, 8, 8]),
    epic('e-consent', 'Data residency & consent', 'cap-privacy', 't-platform', [14, 12, 10, 8]),
    epic('e-wellness', 'Consumer wellness subscription app', null, 't-growth', [6, 16, 30, 40], 'direct-to-consumer'),
    epic('e-coaching', 'Weight-loss coaching marketplace', null, 't-growth', [0, 6, 18, 28], 'direct-to-consumer'),
    epic('e-usa', 'US market pilot', null, 't-growth', [0, 0, 6, 12], 'outside-canada'),
    epic('e-website', 'Website refresh', null, 't-growth', [6, 4, 4, 4]),
];

const link = (source, label, target) => ({ source, label, target });

export const links = [
    link('wtp-rural', 'serves', 'asp'),
    link('wtp-payers', 'serves', 'asp'),
    link('not-dtc', 'bounds', 'asp'),
    link('not-abroad', 'bounds', 'asp'),
    link('htw-nurse', 'applies to', 'wtp-rural'),
    link('htw-trust', 'applies to', 'wtp-payers'),
    link('cap-monitor', 'enables', 'htw-nurse'),
    link('cap-nurse', 'enables', 'htw-nurse'),
    link('cap-emr', 'enables', 'htw-nurse'),
    link('cap-privacy', 'enables', 'htw-trust'),
    link('cap-community', 'enables', 'htw-nurse'),
    link('ms-review', 'supports', 'cap-emr'),
    link('ms-quality', 'supports', 'cap-monitor'),
    link('ms-quality', 'supports', 'cap-nurse'),
    link('ms-budget', 'supports', 'cap-monitor'),
    link('asp', 'measured by', 'm-enrolled'),
    link('ms-quality', 'tracks', 'm-outcomes'),
    link('ms-review', 'tracks', 'm-retention'),
    ...epics.filter((e) => e.capability).map((e) => link(e.id, 'builds', e.capability)),
    ...epics.map((e) => link(e.team, 'delivers', e.id)),
];

export const graph = { nodes: [...nodes, ...epics], epics, links };
