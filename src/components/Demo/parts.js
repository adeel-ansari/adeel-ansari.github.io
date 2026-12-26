// Pieces shared by the demo pages.
import React, { useId, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { company } from '../../demo/tidewell';
import { buildPrompt } from '../../demo/analytics';
import { TYPES } from './types';

export const DemoHeader = () => (
    <>
        <p className="demo-eyebrow">Demo &middot; fictitious company</p>
        <h1>{company.name}</h1>
        <p className="demo-intro">{company.summary}</p>
        <nav className="demo-pages" aria-label="Demo pages">
            <NavLink to="/demo" end>Strategy &amp; departments</NavLink>
            <NavLink to="/demo/business-model">Business model</NavLink>
        </nav>
    </>
);

export const Findings = ({ cards, active, onSelect }) => (
    <>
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
                    onClick={() => onSelect(card)}
                >
                    <span className="demo-card-title">{card.title}</span>
                    <strong>{card.headline}</strong>
                    <span>{card.detail}</span>
                </button>
            ))}
        </div>
    </>
);

// `keys` explains the special link styles; only those in use are listed.
export const Legend = ({ nodes, keys, statuses }) => (
    <ul className="demo-legend">
        {Object.entries(TYPES).filter(([type]) => nodes.some((n) => n.type === type)).map(([type, [label, color]]) => (
            <li key={type}><i style={{ background: color }} />{label}</li>
        ))}
        {Object.entries(keys).filter(([key]) => statuses.includes(key)).map(([key, label]) => (
            <li key={key}><b className={`demo-key demo-key--${key}`} />{label}</li>
        ))}
    </ul>
);

export const AskAI = ({ graph, intro, suggestion }) => {
    const id = useId();
    const [question, setQuestion] = useState(suggestion);
    const [copied, setCopied] = useState('');

    const copyPrompt = () =>
        Promise.resolve()
            .then(() => navigator.clipboard.writeText(buildPrompt(graph, intro, question)))
            .then(() => setCopied('Copied. Paste it into your AI assistant.'))
            .catch(() => setCopied('Your browser blocked copying.'));

    return (
        <>
            <h2>Ask an AI about this graph</h2>
            <p className="demo-note">
                This site has no server, so it doesn’t call an AI itself. Write a question, copy it
                together with the graph data, and paste it into the AI assistant you use.
            </p>
            <label className="demo-label" htmlFor={id}>Your question</label>
            <textarea id={id} rows="2" value={question} onChange={(e) => { setQuestion(e.target.value); setCopied(''); }} />
            <button type="button" className="demo-copy" onClick={copyPrompt}>Copy question and graph</button>
            <span className="demo-note" role="status">{copied}</span>
        </>
    );
};
