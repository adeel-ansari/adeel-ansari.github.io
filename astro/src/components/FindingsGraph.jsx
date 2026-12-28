import { useEffect, useRef, useState } from 'react';
import { TYPES } from '../../../src/components/Demo/types';
import './FindingsGraph.css';

const wrap = (text) => text.split(' ').reduce((lines, word) => {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= 21) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
}, []);

/** Findings on one side, the strategy graph on the other: picking a finding lights up its part of the graph. */
export default function FindingsGraph({ findings, nodes, links }) {
    const [picked, setPicked] = useState({ finding: 0 });
    const scroller = useRef(null);
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

    const node = byId[picked.node];
    const connected = node ? links.filter((l) => l.source === node.id || l.target === node.id) : [];
    const lit = new Set(node
        ? [node.id, ...connected.flatMap((l) => [l.source, l.target])]
        : findings[picked.finding].nodes);
    const isLit = (l) => (node ? connected.includes(l) : lit.has(l.source) && lit.has(l.target));

    // On a small screen the graph is wider than its frame, so bring the lit part into view.
    useEffect(() => {
        const frame = scroller.current;
        if (picked.node || frame.scrollWidth <= frame.clientWidth) return;
        const xs = findings[picked.finding].nodes.map((id) => byId[id].x);
        const middle = (Math.min(...xs) + Math.max(...xs)) / 2 / 950;
        frame.scrollTo({ left: middle * frame.scrollWidth - frame.clientWidth / 2 });
    }, [picked]);

    return (
        <div className="fg">
            <div className="fg-list">
                {findings.map(({ type, title, detail }, i) => {
                    const on = !node && picked.finding === i;
                    return (
                        <button key={title} type="button" aria-pressed={on} onClick={() => setPicked({ finding: i })}>
                            <span className={`fg-type fg-type--${type.toLowerCase()}`}>{type}</span>
                            <b>{title}</b>
                            <span className="fg-detail">{detail}</span>
                        </button>
                    );
                })}
            </div>
            <div className="fg-scroll" ref={scroller}>
                <svg viewBox="0 0 950 480" role="group" aria-label="Part of Tidewell’s strategy graph">
                    {links.map((l) => {
                        const a = byId[l.source], b = byId[l.target];
                        return (
                            <line
                                key={`${l.source}-${l.label}-${l.target}`}
                                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                                className={`fg-link${l.label === 'conflicts with' ? ' fg-link--conflict' : ''}${isLit(l) ? ' is-on' : ''}`}
                            />
                        );
                    })}
                    {nodes.map((n) => {
                        const lines = wrap(n.label);
                        const on = lit.has(n.id);
                        const pick = () => setPicked({ ...picked, node: n.id === picked.node ? undefined : n.id });
                        return (
                            <g
                                key={n.id}
                                className={`fg-node fg-node--${n.type}${on ? ' is-on' : ''}`}
                                role="button" tabIndex={0} aria-pressed={n.id === picked.node}
                                aria-label={`${TYPES[n.type][0]}: ${n.label}`}
                                onClick={pick}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
                                }}
                            >
                                <circle className="fg-halo" cx={n.x} cy={n.y} r="17" />
                                <circle cx={n.x} cy={n.y} r="9" />
                                {lines.map((line, i) => <text key={line} x={n.x} y={n.y + 26 + i * 13}>{line}</text>)}
                                {n.points && on && (
                                    <text className="fg-points" x={n.x} y={n.y + 26 + lines.length * 13}>
                                        {n.points[0]} → {n.points[n.points.length - 1]} points
                                    </text>
                                )}
                            </g>
                        );
                    })}
                </svg>
            </div>
            <p className="fg-caption" aria-live="polite">
                {node ? (
                    <>
                        <b>{node.label}</b> ({TYPES[node.type][0].toLowerCase()}).{' '}
                        {connected.map((l) => `${byId[l.source].label} ${l.label} ${byId[l.target].label}`).join('. ')}.
                    </>
                ) : 'An excerpt of the graph. Points are the work done in the first and last quarter of the year.'}
            </p>
        </div>
    );
}
