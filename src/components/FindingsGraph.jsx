import { useState } from 'react';
import { TYPES } from '../data/types';
import PlacedGraph from './PlacedGraph';
import './FindingsGraph.css';

/** Findings on one side, the strategy graph on the other: picking a finding lights up its part of the graph. */
export default function FindingsGraph({ findings, nodes, links }) {
    const [picked, setPicked] = useState({ finding: 0 });
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

    const node = byId[picked.node];
    const connected = node ? links.filter((l) => l.source === node.id || l.target === node.id) : [];
    const lit = new Set(node
        ? [node.id, ...connected.flatMap((l) => [l.source, l.target])]
        : findings[picked.finding].nodes);
    const isLit = (l) => (node ? connected.includes(l) : lit.has(l.source) && lit.has(l.target));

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
            <PlacedGraph
                nodes={nodes} links={links} lit={lit} isLit={isLit} height={480}
                picked={picked.node}
                onPick={(id) => setPicked({ ...picked, node: id === picked.node ? undefined : id })}
                label="Part of Tidewell’s strategy graph"
            />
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
