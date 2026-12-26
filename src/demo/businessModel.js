// Tidewell Health's business model, using the Business Model ontology. The
// company is fictitious and all figures are invented (thousands of dollars).
// Adapted from the Business Model Canvas, Strategyzer.com: CC BY-SA 4.0.
//
// It joins the strategy graph in tidewell.js: segments, value propositions and
// building blocks link to the strategic choices they put into practice.
import { graph as strategyGraph } from './tidewell';

const node = (id, type, label, extra = {}) => ({ id, type, level: 'model', label, ...extra });

export const modelNodes = [
    node('s-patients', 'CustomerSegment', 'Rural adults with diabetes or high blood pressure'),
    node('s-province', 'CustomerSegment', 'Provincial health programs'),
    node('s-employer', 'CustomerSegment', 'Employer benefit plans'),
    node('s-city', 'CustomerSegment', 'City wellness consumers', { market: 'direct-to-consumer' }),

    node('v-care', 'ValueProposition', 'A nurse who knows you, wherever you live'),
    node('v-outcomes', 'ValueProposition', 'Fewer hospital visits for program members'),
    node('v-employer', 'ValueProposition', 'Healthier staff and fewer sick days'),
    node('v-wellness', 'ValueProposition', 'Low-cost wellness coaching app'),

    node('ch-clinic', 'Channel', 'Local primary care clinics'),
    node('ch-program', 'Channel', 'Provincial program contracts'),
    node('ch-benefits', 'Channel', 'Employer benefits portal'),
    node('ch-stores', 'Channel', 'App stores & social media ads'),

    node('r-nurse', 'CustomerRelationship', 'Same nurse team over time'),
    node('r-account', 'CustomerRelationship', 'Regular account reviews'),
    node('r-auto', 'CustomerRelationship', 'Automated, in the app'),

    node('rev-province', 'RevenueStream', 'Per-patient program fee', { amounts: [620, 600, 560, 520] }),
    node('rev-employer', 'RevenueStream', 'Per-employee subscription', { amounts: [210, 205, 190, 180] }),
    node('rev-app', 'RevenueStream', 'Monthly app subscription', { amounts: [0, 40, 110, 190] }),

    node('a-care', 'KeyActivity', 'Nurse monitoring & follow-up'),
    node('a-platform', 'KeyActivity', 'Running the care platform'),
    node('a-marketing', 'KeyActivity', 'App marketing'),

    node('res-nurses', 'KeyResource', 'Rural nurse workforce'),
    node('res-devices', 'KeyResource', 'Connected glucose & BP devices'),
    node('res-data', 'KeyResource', 'Health data hosted in Canada'),

    node('p-clinics', 'KeyPartnership', 'Rural primary care clinics'),
    node('p-devices', 'KeyPartnership', 'Medical device supplier'),

    node('c-nurses', 'Cost', 'Nurse salaries', { amounts: [300, 300, 300, 300] }),
    node('c-platform', 'Cost', 'Hosting & engineering', { amounts: [220, 215, 210, 210] }),
    node('c-devices', 'Cost', 'Home devices', { amounts: [90, 85, 80, 75] }),
    node('c-ads', 'Cost', 'App advertising', { amounts: [10, 70, 180, 310] }),
];

const link = (source, label, target) => ({ source, label, target });

export const modelLinks = [
    // v-wellness has no stated target. That is deliberate: it has to be inferred.
    link('v-care', 'targets', 's-patients'),
    link('v-outcomes', 'targets', 's-province'),
    link('v-employer', 'targets', 's-employer'),

    link('v-care', 'delivered through', 'ch-clinic'),
    link('v-outcomes', 'delivered through', 'ch-program'),
    link('v-employer', 'delivered through', 'ch-benefits'),
    link('v-wellness', 'delivered through', 'ch-stores'),
    link('ch-clinic', 'reaches', 's-patients'),
    link('ch-program', 'reaches', 's-province'),
    link('ch-benefits', 'reaches', 's-employer'),
    link('ch-stores', 'reaches', 's-city'),

    link('r-nurse', 'with segment', 's-patients'),
    link('r-account', 'with segment', 's-province'),
    link('r-account', 'with segment', 's-employer'),
    link('r-auto', 'with segment', 's-city'),

    link('rev-province', 'paid by', 's-province'),
    link('rev-employer', 'paid by', 's-employer'),
    link('rev-app', 'paid by', 's-city'),
    link('rev-province', 'earned from', 'v-outcomes'),
    link('rev-employer', 'earned from', 'v-employer'),
    link('rev-app', 'earned from', 'v-wellness'),

    link('a-care', 'creates', 'v-care'),
    link('a-care', 'creates', 'v-outcomes'),
    link('a-care', 'creates', 'v-employer'),
    link('a-platform', 'creates', 'v-care'),
    link('a-marketing', 'creates', 'v-wellness'),
    link('res-nurses', 'supports', 'v-care'),
    link('res-devices', 'supports', 'v-care'),
    link('res-data', 'supports', 'v-care'),
    link('a-care', 'uses', 'res-nurses'),
    link('a-platform', 'uses', 'res-data'),
    link('p-devices', 'provides', 'res-devices'),
    link('p-clinics', 'performs', 'a-care'),

    link('c-nurses', 'comes from', 'a-care'),
    link('c-platform', 'comes from', 'a-platform'),
    link('c-devices', 'comes from', 'res-devices'),
    link('c-ads', 'comes from', 'a-marketing'),

    // up to the strategy
    link('s-patients', 'fits', 'wtp-rural'),
    link('s-province', 'fits', 'wtp-payers'),
    link('s-employer', 'fits', 'wtp-payers'),
    link('v-care', 'expresses', 'htw-nurse'),
    link('v-outcomes', 'expresses', 'htw-nurse'),
    link('v-employer', 'expresses', 'htw-nurse'),
    link('a-care', 'builds', 'cap-nurse'),
    link('res-nurses', 'builds', 'cap-nurse'),
    link('res-devices', 'builds', 'cap-monitor'),
    link('a-platform', 'builds', 'cap-monitor'),
    link('res-data', 'builds', 'cap-privacy'),
    link('p-clinics', 'builds', 'cap-emr'),
];

const strategyNodes = strategyGraph.nodes.filter((n) => n.level === 'company');
const strategyIds = new Set(strategyNodes.map((n) => n.id));

export const modelGraph = {
    nodes: [...strategyNodes, ...modelNodes],
    links: [
        ...strategyGraph.links.filter((l) => strategyIds.has(l.source) && strategyIds.has(l.target)),
        ...modelLinks,
    ],
};
