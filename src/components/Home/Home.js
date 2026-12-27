import React from 'react';
import { Link } from 'react-router-dom';
import SharingGraph from './SharingGraph';
import { TOPICS } from './topics';
import './Home.css';

const Home = () => (
    <div className="home">
        <div className="home-hero">
            <div>
                <h1 className="home-title">Patterns, learnings and explorations in data sharing</h1>
                <p className="home-lead">
                    I’ve worked on different platforms for sharing data, and each one taught me
                    something. This site is where I collect the architecture patterns I’ve come
                    across, what I’ve learned from them, and new use cases I’m curious about.
                </p>
                <p className="home-lead">
                    Some of it is worked out and some of it is still an experiment. I hope it’s
                    useful if you’re learning about this too.
                </p>
            </div>
            <SharingGraph />
        </div>

        <h2 className="home-section">What’s here so far</h2>
        <div className="onto-grid home-topics">
            {TOPICS.map(({ title, description, to, link }) => (
                <div key={to} className="onto-card">
                    <h3 className="onto-card-title">{title}</h3>
                    <p className="onto-card-desc">{description}</p>
                    <Link to={to} className="onto-card-link">{link} →</Link>
                </div>
            ))}
        </div>
        <p className="home-more">
            I’ll add more patterns and notes as I write them up.
        </p>
    </div>
);

export default Home;
