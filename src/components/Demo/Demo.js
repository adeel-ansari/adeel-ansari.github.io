import React, { useEffect, useRef, useState } from 'react';
import { company, graph, QUARTERS } from '../../demo/tidewell';
import { analyse, findings, buildPrompt } from '../../demo/analytics';
import './Demo.css';

const TYPES = {
    WinningAspiration: ['Winning aspiration', '#c07a3d'],
    Measure:           ['Measure', '#8b7355'],
    WhereToPlay:       ['Where to play', '#6b8c6e'],
    Exclusion:         ['Where not to play', '#a0522d'],
    HowToWin:          ['How to win', '#7a8fa8'],
    ManagementSystem:  ['Management system', '#9e9087'],
    CoreCapability:    ['Capability', '#9c6b5e'],
    Epic:              ['Epic', '#8a9a5b'],
    Team:              ['Team', '#5c3d1e'],
};

const COLUMNS = [
    ['WinningAspiration', 'Measure'],
    ['WhereToPlay', 'Exclusion', 'HowToWin', 'ManagementSystem'],
    ['CoreCapability'],
    ['Epic'],
    ['Team'],
];

const W = 172;
const H = 42;
const MIN_GAP = 63;
const PAD = 36; // room for the links that loop out to the left of a column
const HEIGHT = 560;

// Fixed, column-by-column layout so the picture reads from intent to delivery.
// Wider screens spread the columns apart; boxes and text keep their size.
const layout = (gap) => {
    const positions = {};
    COLUMNS.forEach((types, col) => {
        const items = types.flatMap((t) => graph.nodes.filter((n) => n.type === t));
        const step = HEIGHT / items.length;
        items.forEach((n, i) => {
            positions[n.id] = { x: col * (W + gap), y: step * i + (step - H) / 2 };
        });
    });
    return positions;
};

const wrap = (text) =>
    text.split(' ').reduce((lines, word) => {
        const current = lines[lines.length - 1];
        if (current && `${current} ${word}`.length <= 27) lines[lines.length - 1] = `${current} ${word}`;
        else lines.push(word);
        return lines;
    }, []);

const edgePath = (positions, from, to) => {
    const a = positions[from];
    const b = positions[to];
    const leftward = b.x < a.x;
    const sameColumn = a.x === b.x;
    const x1 = a.x + (leftward || sameColumn ? 0 : W);
    const x2 = b.x + (leftward ? W : 0);
    const y1 = a.y + H / 2;
    const y2 = b.y + H / 2;
    const bend = sameColumn ? -MIN_GAP / 2 : (x2 - x1) / 2;
    return `M${x1},${y1} C${x1 + bend},${y1} ${sameColumn ? x2 + bend : x2 - bend},${y2} ${x2},${y2}`;
};

const cards = findings(graph);
const { alignment } = analyse(graph);

const Demo = () => {
    const [active, setActive] = useState(null); // { id, highlight }
    const [question, setQuestion] = useState('Where is this company drifting from its strategy, and what should it do?');
    const [copied, setCopied] = useState('');

    const frame = useRef(null);
    const [gap, setGap] = useState(MIN_GAP);

    useEffect(() => {
        if (typeof ResizeObserver === 'undefined') return undefined;
        const observer = new ResizeObserver(([entry]) => {
            const spare = entry.contentRect.width - PAD - 4 - COLUMNS.length * W;
            setGap(Math.max(MIN_GAP, spare / (COLUMNS.length - 1)));
        });
        observer.observe(frame.current);
        return () => observer.disconnect();
    }, []);

    const positions = layout(gap);
    const width = PAD + 4 + COLUMNS.length * W + (COLUMNS.length - 1) * gap;

    const lit = new Set(active ? active.highlight : []);

    const selectNode = (id) => {
        if (active && active.id === id) return setActive(null);
        const near = graph.links
            .filter((l) => l.source === id || l.target === id)
            .flatMap((l) => [l.source, l.target]);
        return setActive({ id, highlight: [id, ...near] });
    };

    const copyPrompt = () =>
        Promise.resolve()
            .then(() => navigator.clipboard.writeText(buildPrompt(graph, question)))
            .then(() => setCopied('Copied. Paste it into your AI assistant.'))
            .catch(() => setCopied('Your browser blocked copying.'));

    return (
        <div className="demo">
            <p className="demo-eyebrow">Demo &middot; fictitious company</p>
            <h1>{company.name}</h1>
            <p className="demo-intro">{company.summary}</p>

            <h2>What the graph shows</h2>
            <p className="demo-note">
                These findings are calculated from the graph by simple rules, not by an AI model.
                Select one to highlight it below.
            </p>
            <div className="demo-findings">
                {cards.map((card) => (
                    <button
                        key={card.id}
                        type="button"
                        className="demo-card"
                        aria-pressed={active?.id === card.id}
                        onClick={() => setActive(active?.id === card.id ? null : card)}
                    >
                        <span className="demo-card-title">{card.title}</span>
                        <strong>{card.headline}</strong>
                        <span>{card.detail}</span>
                    </button>
                ))}
            </div>
            <p className="demo-note">
                Traceable share of work: {QUARTERS.map((q, i) => `${q} ${alignment[i]}%`).join(' → ')}
            </p>

            <h2>Knowledge graph</h2>
            <ul className="demo-legend">
                {Object.values(TYPES).map(([label, color]) => (
                    <li key={label}><i style={{ background: color }} />{label}</li>
                ))}
            </ul>
            <div className="demo-graph" ref={frame}>
                <svg viewBox={`${-PAD} 0 ${width} ${HEIGHT}`} role="group" aria-label="Tidewell Health strategy knowledge graph">
                    {graph.links.map((l) => {
                        const on = lit.has(l.source) && lit.has(l.target);
                        return (
                            <path
                                key={`${l.source}-${l.target}`}
                                d={edgePath(positions, l.source, l.target)}
                                className={`demo-edge${on ? ' is-on' : ''}${active && !on ? ' is-off' : ''}`}
                            >
                                <title>{l.label}</title>
                            </path>
                        );
                    })}
                    {graph.nodes.map((n) => {
                        const { x, y } = positions[n.id];
                        const lines = wrap(n.label);
                        return (
                            <g
                                key={n.id}
                                transform={`translate(${x},${y})`}
                                className={`demo-node${active && !lit.has(n.id) ? ' is-off' : ''}`}
                                role="button"
                                tabIndex={0}
                                aria-label={`${TYPES[n.type][0]}: ${n.label}`}
                                onClick={() => selectNode(n.id)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        selectNode(n.id);
                                    }
                                }}
                            >
                                <rect width={W} height={H} rx="6" style={{ stroke: TYPES[n.type][1] }} />
                                <rect width="6" height={H} rx="3" fill={TYPES[n.type][1]} />
                                {lines.map((line, i) => (
                                    <text key={line} x="14" y={H / 2 + 4 + (i - (lines.length - 1) / 2) * 13}>{line}</text>
                                ))}
                            </g>
                        );
                    })}
                </svg>
            </div>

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
