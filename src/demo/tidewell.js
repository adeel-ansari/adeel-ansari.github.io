// Tidewell Health is a fictitious company. All names and figures are invented.
//
// Node types reuse the Strategy and Agile ontologies. Exclusion ("where not to
// play") is a node here, rather than text, so work can be checked against it.
// Three levels nest: company strategy > department strategies > epics.

export const company = {
    name: 'Tidewell Health',
    summary:
        'A Canadian virtual-care startup helping people in rural and remote communities ' +
        'manage type 2 diabetes and high blood pressure, sold through provincial health ' +
        'programs and employer benefit plans.',
};

export const QUARTERS = ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026'];

const node = (id, type, label, extra = {}) => ({ id, type, level: 'company', label, ...extra });

const companyNodes = [
    node('strategy', 'Strategy', 'Tidewell company strategy'),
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
];

// Each department makes its own five choices. `supplies` and `supports` are the
// links up to the company strategy; `markets` is compared with its exclusions.
export const departments = [
    {
        id: 'd-clinical',
        label: 'Clinical Care',
        choices: {
            WinningAspiration: 'Safest virtual chronic care in rural Canada',
            WhereToPlay: 'Patients in provincial & employer programs',
            HowToWin: 'One nurse team follows each patient',
            CoreCapability: 'Virtual nursing skills',
            ManagementSystem: 'Monthly case review',
        },
        supports: ['htw-nurse'],
        supplies: ['cap-nurse'],
        runs: ['ms-quality'],
    },
    {
        id: 'd-tech',
        label: 'Technology',
        choices: {
            WinningAspiration: 'The care platform nurses can rely on',
            WhereToPlay: 'Internal customers: nurses & partner clinics',
            HowToWin: 'Works on weak connections, private by design',
            CoreCapability: 'Device & medical-record engineering',
            ManagementSystem: 'Monthly reliability review',
        },
        supports: ['htw-nurse', 'htw-trust'],
        supplies: ['cap-monitor', 'cap-emr', 'cap-privacy'],
    },
    {
        id: 'd-partner',
        label: 'Partnerships',
        choices: {
            WinningAspiration: 'First call for rural clinics & communities',
            WhereToPlay: 'Clinics, provinces & Indigenous health groups',
            HowToWin: 'Design programs with communities',
            CoreCapability: 'Long-term relationship building',
            ManagementSystem: 'Partner feedback council',
        },
        supports: ['htw-nurse'],
        supplies: ['cap-emr', 'cap-community'],
    },
    {
        id: 'd-people',
        label: 'People',
        choices: {
            WinningAspiration: 'Best place for rural nurses to work',
            WhereToPlay: 'Nurses living in rural Ontario & Manitoba',
            HowToWin: 'Flexible remote roles with local ties',
            CoreCapability: 'Rural recruiting & retention',
            ManagementSystem: 'Quarterly workforce plan',
        },
        supports: ['htw-nurse'],
        supplies: ['cap-nurse'],
    },
    {
        id: 'd-growth',
        label: 'Growth',
        choices: {
            WinningAspiration: 'Canada’s most downloaded wellness app',
            WhereToPlay: 'City consumers who pay themselves, then the US',
            HowToWin: 'Low-price subscriptions & viral marketing',
            CoreCapability: 'Performance marketing',
            ManagementSystem: 'Weekly sign-up targets',
        },
        supports: [],
        supplies: [],
        markets: ['direct-to-consumer', 'outside-canada'],
    },
];

const departmentNodes = departments.map(({ id, label }) => ({
    id, type: 'FunctionalStrategy', level: 'department', label,
}));

export const choiceId = (department, type) => `${department}-${type}`;

const choiceNodes = departments.flatMap((d) =>
    Object.entries(d.choices).map(([type, label]) => ({
        id: choiceId(d.id, type), type, level: 'department', department: d.id, label,
    })),
);

// `follows`: does the epic follow its own department's strategy?
// `capability`: the company capability it builds, if any.
// `points`: story points spent in each quarter.
const epic = (id, label, department, follows, capability, points, market) =>
    ({ id, type: 'Epic', level: 'work', label, department, follows, capability, points, market });

export const epics = [
    epic('e-caseload', 'Nurse scheduling & caseloads', 'd-clinical', true, 'cap-nurse', [18, 18, 16, 16]),
    epic('e-protocols', 'Care plan protocols', 'd-clinical', true, 'cap-nurse', [12, 12, 12, 12]),
    epic('e-devices', 'Home glucose & BP device sync', 'd-tech', true, 'cap-monitor', [30, 28, 22, 18]),
    epic('e-alerts', 'Nurse escalation alerts', 'd-tech', true, 'cap-monitor', [20, 18, 16, 12]),
    epic('e-emr', 'EMR integration with clinics', 'd-tech', true, 'cap-emr', [22, 16, 10, 6]),
    epic('e-consent', 'Data residency & consent', 'd-tech', true, 'cap-privacy', [14, 12, 10, 8]),
    epic('e-onboard', 'Provincial program onboarding', 'd-partner', true, 'cap-emr', [10, 10, 8, 8]),
    epic('e-recruit', 'Rural nurse recruitment', 'd-people', true, 'cap-nurse', [8, 6, 4, 2]),
    epic('e-office', 'Toronto head-office expansion', 'd-people', false, null, [2, 4, 8, 12]),
    epic('e-wellness', 'Consumer wellness subscription app', 'd-growth', true, null, [6, 16, 30, 40], 'direct-to-consumer'),
    epic('e-coaching', 'Weight-loss coaching marketplace', 'd-growth', true, null, [0, 6, 18, 28], 'direct-to-consumer'),
    epic('e-usa', 'US market pilot', 'd-growth', true, null, [0, 0, 6, 12], 'outside-canada'),
    epic('e-website', 'Website refresh', 'd-growth', false, null, [6, 4, 4, 4]),
];

const link = (source, label, target) => ({ source, label, target });

export const links = [
    link('strategy', 'aims for', 'asp'),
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

    ...departments.flatMap((d) => [
        link(d.id, 'nests under', 'strategy'),
        ...d.supplies.map((c) => link(d.id, 'supplies', c)),
        ...(d.runs ?? []).map((m) => link(d.id, 'runs', m)),
        ...d.supports.map((h) => link(choiceId(d.id, 'WinningAspiration'), 'supports', h)),
        ...Object.keys(d.choices).map((type) => link(d.id, 'chooses', choiceId(d.id, type))),
    ]),

    ...epics.map((e) => link(e.id, 'owned by', e.department)),
    ...epics.filter((e) => e.follows).map((e) => link(e.id, 'follows', choiceId(e.department, 'HowToWin'))),
    ...epics.filter((e) => e.capability).map((e) => link(e.id, 'builds', e.capability)),
];

export const graph = {
    nodes: [...companyNodes, ...departmentNodes, ...choiceNodes, ...epics],
    departments,
    epics,
    links,
};
