import { useEffect, useRef } from 'react';
import { TYPES } from '../data/types';
import { onDark } from '../data/colors';
import { pressable, wrap } from '../lib/wrap';
import './FindingsGraph.css';

const WIDTH = 950;

/**
 * Draws nodes that already have a place. `lit` is a set of ids to light up, and
 * `later` a set to show only as faint outlines. Without `onPick` it's a picture.
 */
export default function PlacedGraph({ nodes, links, lit, isLit, later = new Set(), picked, onPick, height, label }) {
    const scroller = useRef(null);
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

    // On a small screen the graph is wider than its frame, so bring the lit part into view.
    useEffect(() => {
        const frame = scroller.current;
        const xs = [...lit].map((id) => byId[id].x);
        if (picked || !xs.length || frame.scrollWidth <= frame.clientWidth) return;
        const middle = (Math.min(...xs) + Math.max(...xs)) / 2 / WIDTH;
        frame.scrollTo({ left: middle * frame.scrollWidth - frame.clientWidth / 2 });
    }, [[...lit].join()]);

    return (
        <div className="fg-scroll" ref={scroller}>
            <svg viewBox={`0 0 ${WIDTH} ${height}`} role={onPick ? 'group' : 'img'} aria-label={label}>
                {links.filter((l) => !later.has(l.source) && !later.has(l.target)).map((l) => {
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
                    const on = lit.has(n.id);
                    if (later.has(n.id)) {
                        return (
                            <g key={n.id} className="fg-later">
                                <circle cx={n.x} cy={n.y} r="9" />
                                <text x={n.x} y={n.y + 26}>{n.type === 'Epic' ? 'Work' : TYPES[n.type][0]}</text>
                            </g>
                        );
                    }
                    const lines = wrap(n.label);
                    return (
                        <g
                            key={n.id}
                            className={`fg-node${on ? ' is-on' : ''}${onPick ? ' fg-node--pick' : ''}`}
                            style={{ '--c': onDark(TYPES[n.type][1]) }}
                            aria-label={`${TYPES[n.type][0]}: ${n.label}`}
                            {...(onPick && { 'aria-pressed': n.id === picked, ...pressable(() => onPick(n.id)) })}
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
    );
}
