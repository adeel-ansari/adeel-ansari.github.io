import React from 'react';
import { Link } from 'react-router-dom';

// A small, hand-placed excerpt of the Tidewell Health demo: strategy at the
// top, work at the bottom, and one piece of work that has drifted away.
const NODES = {
    aspiration: [200, 34, 20, '#9a5522', 'Care wherever you live'],
    win:        [110, 124, 17, '#4f6b82', 'Nurse-led care'],
    play:       [290, 124, 17, '#4a7350', 'Rural communities'],
    team:       [55, 214, 15, '#8f4f42', 'Care teams'],
    monitor:    [165, 214, 15, '#8f4f42', 'Monitoring'],
    schedule:   [55, 304, 13, '#1f3a2d', 'Nurse scheduling'],
    alerts:     [165, 304, 13, '#1f3a2d', 'Early alerts'],
    app:        [320, 304, 13, '#a3271b', 'City wellness app'],
};

const LINKS = [
    ['aspiration', 'win'], ['aspiration', 'play'], ['win', 'play'],
    ['win', 'team'], ['win', 'monitor'], ['team', 'monitor'],
    ['team', 'schedule'], ['monitor', 'alerts'], ['monitor', 'schedule'],
    ['play', 'app'],
];

const StrategyDriftGraph = () => (
    <Link to="/demo" className="home-graph">
        <svg
            viewBox="0 0 400 340"
            role="img"
            aria-label="A small strategy graph. Most work connects up to the company’s aspiration; a city wellness app has drifted from its choice to serve rural communities."
        >
            {LINKS.map(([a, b]) => (
                <line
                    key={`${a}-${b}`}
                    x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]}
                    className={b === 'app' ? 'home-link home-link--drift' : 'home-link'}
                />
            ))}
            {Object.entries(NODES).map(([id, [x, y, r, color, label]]) => (
                <g key={id}>
                    <circle cx={x} cy={y} r={r} fill={color} />
                    <text x={x} y={y + r + 15}>{label}</text>
                </g>
            ))}
        </svg>
        <span className="home-graph-caption">
            A fictitious health company. The dashed link is drift: work that no longer fits
            the strategy. <span>See the demo →</span>
        </span>
    </Link>
);

export default StrategyDriftGraph;
