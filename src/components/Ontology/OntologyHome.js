import React from 'react';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import { REGISTRY } from '../../ontology/registry';
import StrategyDriftGraph from './StrategyDriftGraph';
import '../Home/Home.css';

const QUESTIONS = [
    ['Strategic alignment', 'Which work traces back to a strategic choice, and which doesn’t?'],
    ['Organizational alignment', 'Do teams, capabilities and management systems support the same priorities?'],
    ['Gaps', 'Which ambitions have no capability, owner or investment behind them?'],
    ['Drift', 'Where has day-to-day activity moved away from what we said we would do?'],
];

const OntologyHome = () => (
    <div>
        <div className="home-hero">
            <div>
                <p className="home-eyebrow">Ontologies and data models</p>
                <h1 className="home-title">Can an organization see where it’s drifting from its strategy?</h1>
                <p className="home-lead">
                    Strategy usually lives in slide decks. The work that’s meant to deliver it lives
                    in roadmaps, backlogs, org charts and budgets. These ontologies explore what
                    happens when we capture both in a connected knowledge graph, so that people and
                    AI can ask how well they line up.
                </p>
                <Button as={Link} to="/demo" className="home-cta">
                    Try the demo
                </Button>
            </div>
            <StrategyDriftGraph />
        </div>

        <h2 className="home-section">The ontologies</h2>
        <div className="onto-grid">
            {REGISTRY.map((entry) => (
                <div key={entry.slug} className="onto-card">
                    <div className="onto-card-tag">{entry.tag}</div>
                    <h3 className="onto-card-title">{entry.title}</h3>
                    <p className="onto-card-desc">{entry.description}</p>
                    <div className="onto-card-meta">
                        {entry.module.default.classes.length} classes &middot;{' '}
                        {entry.module.default.properties.length} properties
                    </div>
                    <Link to={`/ontologies/${entry.slug}`} className="onto-card-link">
                        Explore →
                    </Link>
                </div>
            ))}
        </div>

        <div className="home-about">
            <h2>The idea</h2>
            <p>
                This isn’t a guide to writing strategy. It’s an experiment in making strategy{' '}
                <em>computable</em>: describing goals, choices, capabilities, teams and work as
                concepts with explicit relationships between them.
            </p>
            <p>Once those connections are written down with shared meaning, we can start to ask:</p>
            <ul>
                {QUESTIONS.map(([term, question]) => (
                    <li key={term}>
                        <strong>{term}:</strong> {question}
                    </li>
                ))}
            </ul>

            <h2>Where it stands</h2>
            <p>
                This is early, exploratory work. It starts with three models: the Strategic
                Choice Cascade, the Business Model Canvas and Agile project management. The next step
                is to connect them, so a line can be followed from a winning aspiration down to a
                user story.
            </p>
        </div>
    </div>
);

export default OntologyHome;
