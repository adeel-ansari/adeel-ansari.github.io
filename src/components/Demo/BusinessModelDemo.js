import React, { useState } from 'react';
import { QUARTERS } from '../../demo/tidewell';
import { modelGraph } from '../../demo/businessModel';
import { analyseModel, modelFindings, conflictText, MODEL_PROMPT_INTRO } from '../../demo/businessModelAnalytics';
import businessModel, { classById, GROUP_COLORS } from '../../ontology/businessmodel';
import LensGraph from './LensGraph';
import { AskAI, DemoHeader, Findings, Legend } from './parts';
import '../OntologyDetail/CanvasView.css';
import './Demo.css';

const analysis = analyseModel(modelGraph);
const cards = modelFindings(modelGraph);
const links = [...modelGraph.links, ...analysis.inferredTargets, ...analysis.conflicts];
const last = QUARTERS.length - 1;

const of = (...types) => types.flatMap((t) => modelGraph.nodes.filter((n) => n.type === t));

// Each lens keeps only the links that join neighbouring columns, plus any inferred ones.
const LENSES = {
    customers: {
        label: 'Customers',
        question: 'Who does each value proposition reach, and did the strategy choose them?',
        columns: [
            { title: 'Value propositions', nodes: of('ValueProposition') },
            { title: 'Channels', nodes: of('Channel') },
            { title: 'Customer segments', nodes: of('CustomerSegment') },
            { title: 'Strategy: where to play', nodes: of('WhereToPlay', 'Exclusion') },
        ],
        links: ['delivered through', 'reaches', 'fits', 'conflicts with', 'targets (inferred)'],
    },
    money: {
        label: 'Money',
        question: 'Which customers does the money come from, and what does it cost to serve them?',
        columns: [
            { title: 'Strategy: where to play', nodes: of('WhereToPlay', 'Exclusion') },
            { title: 'Customer segments', nodes: of('CustomerSegment') },
            { title: 'Revenue streams', nodes: of('RevenueStream') },
            { title: 'Value propositions', nodes: of('ValueProposition') },
            { title: 'Activities & resources', nodes: of('KeyActivity', 'KeyResource') },
            { title: 'Costs', nodes: of('Cost') },
        ],
        links: ['fits', 'conflicts with', 'paid by', 'earned from', 'creates', 'supports', 'comes from'],
    },
    delivery: {
        label: 'Delivery',
        question: 'Does the business model carry out the strategy, from promise to capability?',
        columns: [
            { title: 'Value propositions', nodes: of('ValueProposition') },
            { title: 'Strategy: how to win', nodes: of('HowToWin') },
            { title: 'Strategy: capabilities', nodes: of('CoreCapability') },
            { title: 'How it’s delivered', nodes: of('KeyPartnership', 'KeyActivity', 'KeyResource') },
        ],
        links: ['expresses', 'enables', 'builds'],
    },
};

const status = (l) => ({ 'conflicts with': 'conflict', 'targets (inferred)': 'inferred' }[l.label] ?? 'ok');

const BLOCK_TYPE = { CostStructure: 'Cost' }; // the canvas block holds individual costs

const BusinessModelDemo = () => {
    const [lensId, setLensId] = useState('customers');
    const [active, setActive] = useState(null); // { id, highlight }

    const lens = LENSES[lensId];
    const shown = lens.columns.flatMap((c) => c.nodes);
    const shownIds = new Set(shown.map((n) => n.id));
    const shownLinks = links.filter((l) => lens.links.includes(l.label) && shownIds.has(l.source) && shownIds.has(l.target));

    const selectCard = (card) => {
        if (active?.id === card.id) return setActive(null);
        setLensId(card.lens);
        return setActive(card);
    };

    const selectNode = (id) => {
        if (active?.id === id) return setActive(null);
        const near = links
            .filter((l) => l.source === id || l.target === id)
            .flatMap((l) => [l.source, l.target]);
        return setActive({ id, highlight: [id, ...near] });
    };

    const itemState = (id) => {
        if (!active) return '';
        return active.highlight.includes(id) ? ' is-on' : ' is-off';
    };

    return (
        <div className="demo">
            <DemoHeader />

            <Findings cards={cards} active={active} onSelect={selectCard} />
            <p className="demo-note">
                Revenue from customers the strategy chose:{' '}
                {QUARTERS.map((q, i) => `${q} ${analysis.onStrategyShare[i]}%`).join(' → ')}
            </p>

            <h2>Business model canvas</h2>
            <p className="demo-note">
                Select an item to see what it connects to. Money is in thousands of dollars for {QUARTERS[last]}.
            </p>
            <div className="canvas demo-canvas">
                {businessModel.canvas.map((block) => (
                    <section
                        key={block.classId}
                        className="canvas-block"
                        style={{ gridArea: block.area, borderTopColor: GROUP_COLORS[classById[block.classId].group] }}
                    >
                        <h3>{block.title}</h3>
                        <ul>
                            {of(BLOCK_TYPE[block.classId] ?? block.classId).map((n) => {
                                const flagged = analysis.off.has(n.id);
                                const ruledOut = conflictText(analysis, n.id);
                                return (
                                    <li key={n.id}>
                                        <button
                                            type="button"
                                            className={`demo-item${flagged ? ' is-flagged' : ''}${itemState(n.id)}`}
                                            aria-pressed={active?.id === n.id}
                                            onClick={() => selectNode(n.id)}
                                        >
                                            {n.label}
                                            {n.amounts && <small>${n.amounts[last]}K</small>}
                                            {flagged && (
                                                <small className="demo-flag">
                                                    {ruledOut ? `Ruled out: ${ruledOut}` : 'Off strategy'}
                                                </small>
                                            )}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                ))}
            </div>
            <p className="canvas-credit">
                Adapted from the Business Model Canvas, <a href="https://www.strategyzer.com">Strategyzer.com</a>.
                This business model demo is available under{' '}
                <a href={businessModel.license.url}>{businessModel.license.name}</a>.
            </p>

            <h2>Knowledge graph</h2>
            <p className="demo-note">
                The business model and the company strategy are one graph. Each lens shows the part that answers one question.
            </p>
            <div className="demo-lenses" role="group" aria-label="Lens">
                {Object.entries(LENSES).map(([id, { label }]) => (
                    <button
                        key={id}
                        type="button"
                        aria-pressed={lensId === id}
                        onClick={() => { setLensId(id); setActive(null); }}
                    >
                        {label}
                    </button>
                ))}
            </div>
            <p className="demo-question">{lens.question}</p>
            <Legend
                nodes={shown}
                keys={{ inferred: 'Target worked out by the ontology’s rule', conflict: 'Conflict, inferred from the data' }}
                statuses={shownLinks.map(status)}
            />
            <LensGraph columns={lens.columns} links={shownLinks} status={status} active={active} onSelect={selectNode} />

            <AskAI
                graph={modelGraph}
                intro={MODEL_PROMPT_INTRO}
                suggestion="Does this business model deliver the company’s strategy, and what should change?"
            />
        </div>
    );
};

export default BusinessModelDemo;
