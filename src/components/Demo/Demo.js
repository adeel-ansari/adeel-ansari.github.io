import React, { useEffect, useRef, useState } from 'react';
import { company, graph, departments, choiceId, QUARTERS } from '../../demo/tidewell';
import { analyse, findings, inferredLinks, linkStatus, buildPrompt } from '../../demo/analytics';
import OntologyGraph from '../OntologyDetail/OntologyGraph';
import LensGraph from './LensGraph';
import * as wholeGraph from './wholeGraph';
import { TYPES } from './types';
import './Demo.css';

const cards = findings(graph);
const { alignment, scorecard } = analyse(graph);
const status = linkStatus(graph);
const links = [...graph.links, ...inferredLinks(graph)];
const nodeById = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));

const companyNodes = (...types) =>
    types.flatMap((t) => graph.nodes.filter((n) => n.level === 'company' && n.type === t));
const departmentNodes = graph.nodes.filter((n) => n.type === 'FunctionalStrategy');

const CASCADE = ['WinningAspiration', 'WhereToPlay', 'HowToWin', 'CoreCapability', 'ManagementSystem'];

const LENSES = [
    ['nested', 'Nested cascades', 'Do departments connect the company strategy to the work?'],
    ['company', 'Company strategy', 'Do the company’s own choices support each other?'],
    ['department', 'One department', 'How does one department’s cascade fit between the company and its work?'],
    ['whole', 'Whole graph', 'Every node and link, from company strategy at the top to work at the bottom. Drag, zoom and explore.'],
];

// Links each lens leaves out, because they jump past a column that already
// explains them.
const linksFor = (lens) => {
    const hidden = {
        nested: ['builds'],
        company: ['conflicts with', 'runs'],
        department: ['builds'],
    }[lens] ?? [];
    return links.filter((l) =>
        !hidden.includes(l.label) &&
        // work that follows a choice is already joined to the department through it
        !(lens === 'department' && l.label === 'owned by' && status(l) === 'ok'));
};

const columnsFor = (lens, departmentId) => {
    if (lens === 'nested') {
        return [
            { title: 'How the company wins', nodes: companyNodes('HowToWin') },
            { title: 'Company needs, and rules out', nodes: companyNodes('CoreCapability', 'Exclusion') },
            { title: 'Department strategies', nodes: departmentNodes },
            { title: 'Current work', nodes: graph.epics },
        ];
    }
    if (lens === 'company') {
        return [
            { title: 'Aspiration & measures', nodes: companyNodes('WinningAspiration', 'Measure') },
            { title: 'Choices & systems', nodes: companyNodes('WhereToPlay', 'Exclusion', 'HowToWin', 'ManagementSystem') },
            { title: 'Capabilities', nodes: companyNodes('CoreCapability') },
            { title: 'Supplied by', nodes: departmentNodes },
        ];
    }
    const own = new Set([departmentId, ...CASCADE.map((t) => choiceId(departmentId, t))]);
    const linked = new Set(links.filter((l) => own.has(l.source)).map((l) => l.target));
    return [
        {
            title: 'Company strategy',
            nodes: companyNodes('HowToWin', 'CoreCapability', 'ManagementSystem', 'Exclusion').filter((n) => linked.has(n.id)),
        },
        { title: 'Department', nodes: [nodeById[departmentId]] },
        { title: 'Its five choices', nodes: CASCADE.map((t) => nodeById[choiceId(departmentId, t)]) },
        { title: 'Its work', nodes: graph.epics.filter((e) => e.department === departmentId) },
    ];
};

const Verdict = ({ ok, children }) => (
    <td>
        <span className={`demo-verdict demo-verdict--${ok ? 'ok' : 'off'}`}>{ok ? '✓ Aligned' : '✗ Not aligned'}</span>
        <span className="demo-why">{children}</span>
    </td>
);

const labels = (items) => items.map((i) => i.label.replace(/^Not: /, '')).join(', ');

const Demo = () => {
    const [lens, setLens] = useState('nested');
    const [departmentId, setDepartmentId] = useState('d-growth');
    const [active, setActive] = useState(null); // { id, highlight }
    const [question, setQuestion] = useState('Which departments are out of line with the company strategy, and what should change?');
    const [copied, setCopied] = useState('');

    const frame = useRef(null);
    const [available, setAvailable] = useState(0);

    useEffect(() => {
        if (typeof ResizeObserver === 'undefined') return undefined;
        // 18px is the graph's own padding and border
        const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width - 18));
        observer.observe(frame.current);
        return () => observer.disconnect();
    }, []);

    const showGraph = () => frame.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });

    const selectLens = (id) => {
        setLens(id);
        setActive(null);
    };

    const selectCard = (card) => {
        if (active?.id === card.id) return setActive(null);
        setLens(card.lens);
        return setActive(card);
    };

    const openDepartment = (id) => {
        setDepartmentId(id);
        selectLens('department');
        showGraph();
    };

    const selectNode = (id) => {
        if (active?.id === id) return setActive(null);
        const near = links
            .filter((l) => l.source === id || l.target === id)
            .flatMap((l) => [l.source, l.target]);
        return setActive({ id, highlight: [id, ...near] });
    };

    const copyPrompt = () =>
        Promise.resolve()
            .then(() => navigator.clipboard.writeText(buildPrompt(graph, question)))
            .then(() => setCopied('Copied. Paste it into your AI assistant.'))
            .catch(() => setCopied('Your browser blocked copying.'));

    const department = departments.find((d) => d.id === departmentId);
    const columns = lens === 'whole' ? [] : columnsFor(lens, departmentId);
    const shownNodes = columns.flatMap((c) => c.nodes);
    const shownIds = new Set(shownNodes.map((n) => n.id));
    const shownTypes = new Set(shownNodes.map((n) => n.type));
    const shownLinks = linksFor(lens).filter((l) => shownIds.has(l.source) && shownIds.has(l.target));
    const shownStatuses = new Set(shownLinks.map(status));

    return (
        <div className="demo">
            <p className="demo-eyebrow">Demo &middot; fictitious company</p>
            <h1>{company.name}</h1>
            <p className="demo-intro">{company.summary}</p>

            <h2>What the graph shows</h2>
            <p className="demo-note">
                These findings are calculated from the graph by simple rules, not by an AI model.
                Select one to highlight it in the graph.
            </p>
            <div className="demo-findings">
                {cards.map((card) => (
                    <button
                        key={card.id}
                        type="button"
                        className="demo-card"
                        aria-pressed={active?.id === card.id}
                        onClick={() => selectCard(card)}
                    >
                        <span className="demo-card-title">{card.title}</span>
                        <strong>{card.headline}</strong>
                        <span>{card.detail}</span>
                    </button>
                ))}
            </div>
            <p className="demo-note">
                Work that builds a company capability: {QUARTERS.map((q, i) => `${q} ${alignment[i]}%`).join(' → ')}
            </p>

            <h2>Department alignment</h2>
            <p className="demo-note">
                Each department makes its own five strategic choices. They should fit the company
                strategy above, and the department’s work should follow them below.
            </p>
            <div className="demo-table-wrap">
                <table className="demo-table">
                    <thead>
                        <tr>
                            <th scope="col">Department</th>
                            <th scope="col">Up: fits the company strategy?</th>
                            <th scope="col">Down: does its work follow?</th>
                            <th scope="col">Reading</th>
                        </tr>
                    </thead>
                    <tbody>
                        {scorecard.map((s) => (
                            <tr key={s.department.id}>
                                <th scope="row">
                                    <button type="button" className="demo-link" onClick={() => openDepartment(s.department.id)}>
                                        {s.department.label}
                                    </button>
                                </th>
                                <Verdict ok={s.up}>
                                    {s.ruledOut.length > 0
                                        ? `Targets what the company ruled out: ${labels(s.ruledOut)}`
                                        : `Supplies: ${labels(s.supplies) || 'no company capability'}`}
                                </Verdict>
                                <Verdict ok={s.down}>
                                    {s.follows}% of current work follows its strategy
                                    {s.undelivered.length > 0 && `; nothing builds ${labels(s.undelivered)}`}
                                </Verdict>
                                <td>{s.reading}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <h2>Knowledge graph</h2>
            <p className="demo-note">It’s one graph. Each lens shows the part that answers one question.</p>
            <div className="demo-lenses" role="group" aria-label="Lens">
                {LENSES.map(([id, label]) => (
                    <button key={id} type="button" aria-pressed={lens === id} onClick={() => selectLens(id)}>{label}</button>
                ))}
                {lens === 'department' && (
                    <select
                        aria-label="Department"
                        value={departmentId}
                        onChange={(e) => openDepartment(e.target.value)}
                    >
                        {departments.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
                    </select>
                )}
            </div>
            <p className="demo-question">{LENSES.find(([id]) => id === lens)[2]}</p>

            {lens !== 'whole' && (
                <ul className="demo-legend">
                    {Object.entries(TYPES).filter(([type]) => shownTypes.has(type)).map(([type, [label, color]]) => (
                        <li key={type}><i style={{ background: color }} />{label}</li>
                    ))}
                    {shownStatuses.has('weak') && <li><b className="demo-key demo-key--weak" />Promised but no work, or work outside the strategy</li>}
                    {shownStatuses.has('conflict') && <li><b className="demo-key demo-key--conflict" />Conflict, inferred from the data</li>}
                </ul>
            )}

            <div ref={frame}>
                {lens === 'whole' ? (
                    <OntologyGraph ontologyModule={wholeGraph} />
                ) : (
                    <LensGraph
                        columns={columns}
                        links={shownLinks}
                        status={status}
                        active={active}
                        onSelect={selectNode}
                        available={available}
                    />
                )}
            </div>

            {lens === 'department' && (
                <div className="demo-table-wrap demo-compare">
                    <table className="demo-table">
                        <thead>
                            <tr>
                                <th scope="col">Choice</th>
                                <th scope="col">Company</th>
                                <th scope="col">{department.label}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {CASCADE.map((type) => (
                                <tr key={type}>
                                    <th scope="row">{TYPES[type][0]}</th>
                                    <td>
                                        {companyNodes(type).map((n) => <div key={n.id}>{n.label}</div>)}
                                        {type === 'WhereToPlay' && companyNodes('Exclusion').map((n) => <div key={n.id}>{n.label}</div>)}
                                    </td>
                                    <td>{department.choices[type]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <h2>Ask an AI about this graph</h2>
            <p className="demo-note">
                This site has no server, so it doesn’t call an AI itself. Write a question, copy it
                together with the graph data, and paste it into the AI assistant you use.
            </p>
            <label className="demo-label" htmlFor="demo-question">Your question</label>
            <textarea id="demo-question" rows="2" value={question} onChange={(e) => { setQuestion(e.target.value); setCopied(''); }} />
            <button type="button" className="demo-copy" onClick={copyPrompt}>Copy question and graph</button>
            <span className="demo-note" role="status">{copied}</span>
        </div>
    );
};

export default Demo;
