import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PART } from './chapters';
import './Walkthrough.css';

const { chapters } = PART;
const firstWritten = chapters.find((c) => c.page);

const ChapterList = ({ current }) => (
    <nav aria-label="Chapters" className="walk-nav">
        <h2>{PART.title}</h2>
        <ol>
            {chapters.map(({ slug, title, page, hasSkill }, i) => {
                const label = `${i + 1}. ${title}`;
                return (
                    <li key={slug}>
                        {page
                            ? <Link to={`/walkthrough/${slug}`} aria-current={slug === current ? 'page' : undefined}>
                                {label}{hasSkill && <small>includes a skill</small>}
                            </Link>
                            : <span>{label}<small>not written yet</small></span>}
                    </li>
                );
            })}
        </ol>
    </nav>
);

const Walkthrough = () => {
    const { slug } = useParams();
    const index = chapters.findIndex((c) => c.slug === slug && c.page);
    if (index < 0) return <Navigate to={`/walkthrough/${firstWritten.slug}`} replace />;

    const { title, page: Page } = chapters[index];
    const previous = chapters[index - 1]?.page && chapters[index - 1];
    const next = chapters[index + 1]?.page && chapters[index + 1];

    return (
        <div className="walk">
            <div className="walk-side"><ChapterList current={slug} /></div>
            <details className="walk-menu" key={slug}>
                <summary>All chapters</summary>
                <ChapterList current={slug} />
            </details>
            <article className="walk-main">
                <p className="walk-count">{PART.title}, chapter {index + 1} of {chapters.length}</p>
                <h1>{title}</h1>
                <Page />
                {(previous || next) && (
                    <div className="walk-steps">
                        {previous ? <Link to={`/walkthrough/${previous.slug}`}>← {previous.title}</Link> : <span />}
                        {next && <Link to={`/walkthrough/${next.slug}`}>{next.title} →</Link>}
                    </div>
                )}
            </article>
        </div>
    );
};

export default Walkthrough;
