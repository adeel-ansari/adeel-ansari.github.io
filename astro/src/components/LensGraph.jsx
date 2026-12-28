import { useEffect, useRef, useState } from 'react';
import { TYPES } from '../data/types';
import { onDark } from '../data/colors';
import { pressable, wrap } from '../lib/wrap';

const W = 188;
const H = 42;
const ROW = 50;
const HEAD = 30;
const MIN_GAP = 63;
const PAD = 36; // room for the links that loop out to the left of a column

// Fixed, column-by-column layout. Wider screens spread the columns apart;
// boxes and text keep their size.
const layout = (columns, gap, height) => {
    const positions = {};
    columns.forEach(({ nodes }, col) => {
        const step = (height - HEAD) / nodes.length;
        nodes.forEach((n, i) => {
            positions[n.id] = { x: col * (W + gap), y: HEAD + step * i + (step - H) / 2 };
        });
    });
    return positions;
};

// `dip` bows a link downwards, so one that skips a column passes under its boxes.
const edgePath = (a, b, dip = 0) => {
    const leftward = b.x < a.x;
    const sameColumn = a.x === b.x;
    const x1 = a.x + (leftward || sameColumn ? 0 : W);
    const x2 = b.x + (leftward ? W : 0);
    const y1 = a.y + H / 2;
    const y2 = b.y + H / 2;
    const bend = sameColumn ? -MIN_GAP / 2 : (x2 - x1) / 2;
    return `M${x1},${y1} C${x1 + bend},${y1 + dip} ${sameColumn ? x2 + bend : x2 - bend},${y2 + dip} ${x2},${y2}`;
};

/** The graph as columns of boxes, for reading one question from left to right. */
export default function LensGraph({ columns, links, status, active, onSelect }) {
    const frame = useRef(null);
    const [available, setAvailable] = useState(0);

    useEffect(() => {
        if (typeof ResizeObserver === 'undefined') return undefined;
        const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
        observer.observe(frame.current);
        return () => observer.disconnect();
    }, []);

    const spare = available - PAD - 4 - columns.length * W;
    const gap = Math.max(MIN_GAP, spare / (columns.length - 1));
    const width = PAD + 4 + columns.length * W + (columns.length - 1) * gap;
    const height = HEAD + ROW * Math.max(9, ...columns.map((c) => c.nodes.length));

    const positions = layout(columns, gap, height);
    // When the graph is wider than its frame, bring the lit part into view.
    useEffect(() => {
        const { scrollWidth, clientWidth } = frame.current;
        const xs = (active?.highlight ?? []).filter((id) => positions[id]).map((id) => positions[id].x + PAD + W / 2);
        if (!xs.length || scrollWidth <= clientWidth) return;
        const middle = (Math.min(...xs) + Math.max(...xs)) / 2 / width;
        frame.current.scrollTo({ left: middle * scrollWidth - clientWidth / 2 });
    }, [active]);

    const lit = new Set(active ? active.highlight : []);

    return (
        <div className="lens" ref={frame}>
            <svg
                viewBox={`${-PAD} 0 ${width} ${height}`}
                style={{ minWidth: 0.8 * (PAD + 4 + columns.length * W + (columns.length - 1) * MIN_GAP) }}
                role="group"
                aria-label="Strategy knowledge graph"
            >
                {columns.map((c, i) => (
                    <text key={c.title} x={i * (W + gap)} y="16" className="lens-column">{c.title}</text>
                ))}
                {links.map((l) => {
                    const on = lit.has(l.source) && lit.has(l.target);
                    return (
                        <path
                            key={`${l.source}-${l.label}-${l.target}`}
                            d={edgePath(positions[l.source], positions[l.target], status(l) === 'inferred' ? 55 : 0)}
                            className={`lens-edge lens-edge--${status(l)}${on ? ' is-on' : ''}${active && !on ? ' is-off' : ''}`}
                        >
                            <title>{l.label}</title>
                        </path>
                    );
                })}
                {columns.flatMap((c) => c.nodes).map((n) => {
                    const { x, y } = positions[n.id];
                    const [typeLabel, color] = TYPES[n.type];
                    const lines = wrap(n.label, 26);
                    return (
                        <g
                            key={n.id}
                            transform={`translate(${x},${y})`}
                            className={`lens-node${active ? (lit.has(n.id) ? ' is-on' : ' is-off') : ''}`}
                            style={{ '--c': onDark(color) }}
                            aria-label={`${typeLabel}: ${n.label}`}
                            {...pressable(() => onSelect(n.id))}
                        >
                            <rect width={W} height={H} rx="10" />
                            <circle className="lens-halo" cx="16" cy={H / 2} r="9" />
                            <circle cx="16" cy={H / 2} r="5" />
                            {lines.map((line, i) => (
                                <text key={line} x="29" y={H / 2 + 4 + (i - (lines.length - 1) / 2) * 13}>{line}</text>
                            ))}
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}
