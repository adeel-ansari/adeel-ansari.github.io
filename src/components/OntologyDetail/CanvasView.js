import React from 'react';
import './CanvasView.css';

// The nine building blocks in their usual canvas positions, for an ontology
// that has a `canvas` array in its JSON.
const CanvasView = ({ ontologyModule }) => {
    const { default: data, classById, propertiesFor, labelFor, GROUP_COLORS } = ontologyModule;
    const blocks = new Set(data.canvas.map((b) => b.classId));

    return (
        <>
            <div className="canvas">
                {data.canvas.map((block) => {
                    const cls = classById[block.classId];
                    const links = propertiesFor(cls.id).filter((p) => blocks.has(p.range));
                    return (
                        <section
                            key={cls.id}
                            className="canvas-block"
                            style={{ gridArea: block.area, borderTopColor: GROUP_COLORS[cls.group] }}
                        >
                            <h3>{block.title}</h3>
                            <p className="canvas-question">{block.question}</p>
                            {links.length > 0 && (
                                <ul>
                                    {links.map((p) => (
                                        <li key={p.id}><code>{p.id.split('.')[1]}</code> → {labelFor(p.range)}</li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    );
                })}
            </div>
            <p className="canvas-credit">
                Adapted from the Business Model Canvas, <a href="https://www.strategyzer.com">Strategyzer.com</a>.
                The arrows are links to other blocks in this ontology.
            </p>
        </>
    );
};

export default CanvasView;
