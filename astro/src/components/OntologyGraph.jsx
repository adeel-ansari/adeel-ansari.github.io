import { useEffect, useRef, useState } from 'react';
import { pointer, select } from 'd3-selection';
import { zoom as d3zoom, zoomIdentity } from 'd3-zoom';
import { pressable, wrap } from '../lib/wrap';
import './OntologyGraph.css';

const R = 10;

function Details({ id, details, color, onClose }) {
    const { label, description, parent, properties } = details[id];
    return (
        <aside className="og-panel" aria-live="polite">
            <button type="button" className="og-close" onClick={onClose} aria-label="Close">×</button>
            <h3><i style={{ background: color }} />{label}</h3>
            {parent && <p>A kind of {parent}</p>}
            {description && <p>{description}</p>}
            {properties.length > 0 && (
                <ul>
                    {properties.map(({ name, range, data }) => (
                        <li key={`${name}-${range}`}><code>{name}</code> {data ? range : `→ ${range}`}</li>
                    ))}
                </ul>
            )}
        </aside>
    );
}

/** A graph to explore: select, drag, zoom. The data comes from lib/graphData.js. */
export default function OntologyGraph({ nodes, links, groups, details, subclasses, bare }) {
    const svg = useRef(null);
    const world = useRef(null);
    const zoom = useRef(null);
    const drag = useRef(null);
    const [places, setPlaces] = useState(() => Object.fromEntries(nodes.map((n) => [n.id, [n.x, n.y]])));
    const [view, setView] = useState('');
    const [selected, setSelected] = useState(null);

    const xs = nodes.map((n) => n.x), ys = nodes.map((n) => n.y);
    const [left, top] = [Math.min(...xs) - 80, Math.min(...ys) - 35];
    const [width, height] = [Math.max(...xs) + 80 - left, Math.max(...ys) + 65 - top];
    const color = Object.fromEntries(groups.map((g) => [g.name, g.color]));

    useEffect(() => {
        const element = select(svg.current);
        zoom.current = d3zoom()
            .scaleExtent([0.5, 6])
            // One finger scrolls the page, two move the graph.
            .filter((e) => (e.type.startsWith('touch') ? e.touches.length > 1 : !e.button && !(e.type === 'mousedown' && e.target.closest('.og-node'))))
            .on('zoom', (e) => setView(e.transform.toString()));
        element.call(zoom.current).on('dblclick.zoom', null);

        // On a small screen, start close enough to read the labels.
        const shown = svg.current.getBoundingClientRect();
        const pixels = Math.min(shown.width / width, shown.height / height);
        if (pixels < 0.6) {
            const scale = 0.8 / pixels;
            const middle = [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
            const frameTop = top + height / 2 - shown.height / pixels / 2;
            element.call(zoom.current.transform, zoomIdentity
                .translate(left + width / 2 - scale * middle, frameTop - scale * top).scale(scale));
        }
    }, []);

    const near = links.filter((l) => l.source === selected || l.target === selected);
    const lit = new Set([selected, ...near.flatMap((l) => [l.source, l.target])]);
    const state = (on) => (!selected ? '' : on ? ' is-on' : ' is-off');

    const startDrag = (e, id) => {
        if (e.pointerType === 'touch' || e.button) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { id, from: [e.clientX, e.clientY], moved: false };
    };
    const moveDrag = (e) => {
        const d = drag.current;
        if (!d || !e.buttons) return;
        d.moved ||= Math.hypot(e.clientX - d.from[0], e.clientY - d.from[1]) > 4;
        if (d.moved) setPlaces({ ...places, [d.id]: pointer(e, world.current) });
    };
    const pick = (id) => {
        const moved = drag.current?.moved;
        drag.current = null;
        if (!moved) setSelected(id === selected ? null : id);
    };

    return (
        <div className={bare ? 'og' : 'og og--framed'}>
            <div className="og-stage">
                <svg ref={svg} viewBox={`${left} ${top} ${width} ${height}`} role="group" aria-label="Graph" onClick={(e) => { if (e.target === svg.current) setSelected(null); }}>
                    <defs>
                        {['', '-on'].map((suffix) => (
                            <marker key={suffix} id={`og-arrow${suffix}`} viewBox="-8 -5 9 10" markerWidth="8" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
                                <path d="M-6,-3.5 L0,0 L-6,3.5" className={`og-arrow${suffix}`} />
                            </marker>
                        ))}
                    </defs>
                    <g ref={world} transform={view}>
                        {links.map((l) => {
                            const [ax, ay] = places[l.source], [bx, by] = places[l.target];
                            const length = Math.hypot(bx - ax, by - ay) || 1;
                            const [ux, uy] = [(bx - ax) / length, (by - ay) / length];
                            const bend = length * 0.08; // so that a line there and a line back don't overlap
                            const [cx, cy] = [(ax + bx) / 2 - uy * bend, (ay + by) / 2 + ux * bend];
                            const on = near.includes(l);
                            return (
                                <g key={`${l.source}-${l.target}-${l.kind}-${l.labels}`} className={`og-link og-link--${l.kind}${state(on)}`}>
                                    <path
                                        d={`M${ax + ux * (R + 2)},${ay + uy * (R + 2)} Q${cx},${cy} ${bx - ux * (R + 4)},${by - uy * (R + 4)}`}
                                        markerEnd={`url(#og-arrow${on ? '-on' : ''})`}
                                    />
                                    {on && <text x={(ax + 2 * cx + bx) / 4} y={(ay + 2 * cy + by) / 4 + 3}>{l.labels.join(', ')}</text>}
                                </g>
                            );
                        })}
                        {nodes.map((n) => (
                            <g
                                key={n.id}
                                className={`og-node${state(lit.has(n.id))}`}
                                style={{ '--c': color[n.group] }}
                                transform={`translate(${places[n.id]})`}
                                aria-label={`${n.group}: ${n.label}`}
                                aria-pressed={n.id === selected}
                                onPointerDown={(e) => startDrag(e, n.id)}
                                onPointerMove={moveDrag}
                                {...pressable(() => pick(n.id))}
                            >
                                <circle className="og-halo" r={R + 8} />
                                <circle r={R} />
                                {wrap(n.label).map((line, i) => <text key={line} y={R + 18 + i * 13}>{line}</text>)}
                            </g>
                        ))}
                    </g>
                </svg>
                {selected && (
                    <Details
                        id={selected} details={details} onClose={() => setSelected(null)}
                        color={color[nodes.find((n) => n.id === selected).group]}
                    />
                )}
            </div>
            <div className="og-foot">
                <ul className="legend">
                    {groups.map((g) => <li key={g.name}><i style={{ '--c': g.color }} />{g.name}</li>)}
                    {subclasses && <li><b className="legend-line" />Kind of</li>}
                </ul>
                <span className="og-hint og-hint--mouse">Select a circle for details. Drag to move, scroll to zoom.</span>
                <span className="og-hint og-hint--touch">Tap a circle for details. Use two fingers to move and zoom.</span>
                <button type="button" onClick={() => select(svg.current).call(zoom.current.transform, zoomIdentity)}>Fit all</button>
            </div>
        </div>
    );
}
