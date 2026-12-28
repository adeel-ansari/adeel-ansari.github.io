import { useState } from 'react';
import PlacedGraph from './PlacedGraph';
import './FindingsGraph.css';

/** A graph that is built up one step at a time. */
export default function GrowingGraph({ steps, nodes, links, label }) {
    const [current, setCurrent] = useState(0);
    const { question, text, adds, trace } = steps[current];
    const last = current === steps.length - 1;

    const lit = new Set(trace ?? adds);
    const later = new Set(steps.slice(current + 1).flatMap((s) => s.adds));
    // While tracing, only the lines along the path; otherwise every line the new nodes bring.
    const isLit = (l) => (trace
        ? Math.abs(trace.indexOf(l.source) - trace.indexOf(l.target)) === 1 && lit.has(l.source) && lit.has(l.target)
        : lit.has(l.source) || lit.has(l.target));

    return (
        <div className="fg">
            <div className="steps-bar" role="group" aria-label="Steps">
                {steps.map(({ name }, i) => (
                    <button key={name} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>{i + 1}. {name}</button>
                ))}
            </div>
            <PlacedGraph nodes={nodes} links={links} lit={lit} isLit={isLit} later={later} height={535} label={label} />
            <div className="steps-text">
                <div aria-live="polite"><b>{question}</b><p>{text}</p></div>
                <button type="button" onClick={() => setCurrent(last ? 0 : current + 1)}>{last ? 'Start again' : 'Next'}</button>
            </div>
        </div>
    );
}
