// Pieces shared by the two demos.
import { useId, useState } from 'react';
import { buildPrompt } from '../../../src/demo/analytics.js';
import { TYPES } from '../data/types';
import { onDark } from '../data/colors';
import './FindingsGraph.css';

export const Findings = ({ cards, active, onSelect }) => (
    <div className="fg-list">
        {cards.map((card) => (
            <button key={card.id} type="button" aria-pressed={active?.id === card.id} onClick={() => onSelect(card)}>
                <span className="fg-type">{card.title}</span>
                <b>{card.headline}</b>
                <span className="fg-detail">{card.detail}</span>
            </button>
        ))}
    </div>
);

/** `lenses` is a list of [id, label, question]. */
export const Lenses = ({ lenses, current, onSelect, children }) => (
    <div className="lenses">
        <div role="group" aria-label="Lens">
            {lenses.map(([id, label]) => (
                <button key={id} type="button" aria-pressed={current === id} onClick={() => onSelect(id)}>{label}</button>
            ))}
            {children}
        </div>
        <p>{lenses.find(([id]) => id === current)[2]}</p>
    </div>
);

// `keys` explains the special link styles; only those in use are listed.
export const Legend = ({ nodes, keys, statuses }) => (
    <ul className="legend">
        {Object.entries(TYPES).filter(([type]) => nodes.some((n) => n.type === type)).map(([type, [label, color]]) => (
            <li key={type}><i style={{ '--c': onDark(color) }} />{label}</li>
        ))}
        {Object.entries(keys).filter(([key]) => statuses.includes(key)).map(([key, label]) => (
            <li key={key}><b className={`legend-line lens-key--${key}`} />{label}</li>
        ))}
    </ul>
);

export const AskAI = ({ graph, intro, suggestion }) => {
    const id = useId();
    const [question, setQuestion] = useState(suggestion);
    const [copied, setCopied] = useState('');

    const copyPrompt = async () => {
        try {
            await navigator.clipboard.writeText(buildPrompt(graph, intro, question));
            setCopied('Copied. Paste it into your AI assistant.');
        } catch {
            setCopied('Your browser blocked copying.');
        }
    };

    return (
        <>
            <h2>Ask an AI about this graph</h2>
            <p className="prose">
                This site has no server, so it doesn’t call an AI itself. Write a question, copy it
                together with the graph data, and paste it into the AI assistant you use.
            </p>
            <label className="ask-label" htmlFor={id}>Your question</label>
            <textarea id={id} rows="2" value={question} onChange={(e) => { setQuestion(e.target.value); setCopied(''); }} />
            <button type="button" className="button" onClick={copyPrompt}>Copy question and graph</button>
            <span className="small ask-status" role="status">{copied}</span>
        </>
    );
};
