import React, { useEffect, useState } from 'react';
import { lineKinds, parseSkill, renderMarkdown } from './skillMarkdown';
import './SkillViewer.css';

const Html = ({ html }) => <div className="skill-text" dangerouslySetInnerHTML={{ __html: html }} />;

const Section = ({ html, note }) => (
    <div className="skill-row">
        <Html html={html} />
        {note && <aside className="skill-note"><strong>{note[0]}</strong>{note[1]}</aside>}
    </div>
);

const Guided = ({ text, guide }) => {
    const { description, sections: [intro, ...steps] } = parseSkill(text);
    return (
        <>
            <div className="skill-when"><b>When Claude uses it</b>{description}</div>
            <Section html={intro.html} note={guide['']?.note} />
            {steps.map(({ title, html }) => {
                const [, number = '+', name = title] = title.match(/^(\d+)\. (.*)$/) ?? [];
                const { summary, note, open } = guide[title] ?? {};
                return (
                    <details key={title} open={open}>
                        <summary>
                            <span className="skill-number" aria-hidden="true">{number}</span>
                            <span><b>{name}</b>{summary && <small>{summary}</small>}</span>
                        </summary>
                        <Section html={html} note={note} />
                    </details>
                );
            })}
        </>
    );
};

const Source = ({ text, label }) => (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <pre className="skill-source" tabIndex={0} aria-label={label}>
        {lineKinds(text).map(({ line, kind }, i) => {
            const field = kind === 'field' && line.match(/^(\w+:)(.*)$/);
            return (
                <span key={i} className={`skill-line skill-line--${kind}`}>
                    {field ? <><b>{field[1]}</b>{field[2]}</> : line}{'\n'}
                </span>
            );
        })}
    </pre>
);

/** Shows a skill from public/skills. The first file must be SKILL.md. */
const SkillViewer = ({ name, files, guide = {} }) => {
    const [texts, setTexts] = useState({});
    const [failed, setFailed] = useState(false);
    const [file, setFile] = useState(files[0]);
    const [view, setView] = useState('Guided');
    const [copied, setCopied] = useState('Copy');
    const url = (path) => `${process.env.PUBLIC_URL}/skills/${name}/${path}`;
    const text = texts[file];

    useEffect(() => {
        let current = true;
        files.forEach((path) => fetch(url(path))
            .then((response) => {
                if (!response.ok) throw new Error(response.statusText);
                return response.text();
            })
            .then((loaded) => current && setTexts((all) => ({ ...all, [path]: loaded })))
            .catch(() => current && setFailed(true)));
        return () => { current = false; };
    // The files of a skill never change while the page is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [name]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied('Copied');
        } catch {
            setCopied('Couldn’t copy');
        }
        setTimeout(() => setCopied('Copy'), 2000);
    };

    const fileName = file.split('/').pop();
    let content = <p className="skill-status">Loading the skill…</p>;
    if (text && view === 'Source') content = <Source text={text} label={`Source of ${fileName}`} />;
    else if (text && file === files[0]) content = <Guided text={text} guide={guide} />;
    else if (text) content = <Section html={renderMarkdown(text)} />;
    else if (failed) content = <p className="skill-status">The skill didn’t load. You can <a href={url(file)}>open {fileName} directly</a>.</p>;

    return (
        <section className="skill" aria-label={`The ${name} skill`}>
            <div className="skill-top">
                <h3>{name}</h3>
                <div>
                    <button type="button" onClick={copy} disabled={!text} aria-live="polite">{copied}</button>
                    <a href={url(file)} download={fileName}>Download</a>
                </div>
            </div>
            <div className="skill-bar">
                <div className="skill-files">
                    {files.map((path) => (
                        <button key={path} type="button" aria-pressed={path === file} onClick={() => setFile(path)}>
                            {path.split('/').pop()}
                        </button>
                    ))}
                </div>
                <div>
                    {['Guided', 'Source'].map((option) => (
                        <button key={option} type="button" aria-pressed={option === view} onClick={() => setView(option)}>
                            {option}
                        </button>
                    ))}
                </div>
            </div>
            {content}
            <details className="skill-use">
                <summary><span><b>Use it yourself</b><small>Where the files go</small></span></summary>
                <div className="skill-text">
                    <p>In Claude Code, download each file and put them in your project like this:</p>
                    <pre>{files.map((path) => `.claude/skills/${name}/${path}`).join('\n')}</pre>
                    <p>
                        Then share a strategy and ask whether the work still fits it. A strategy can be
                        confidential, so check that you’re allowed to share it with the AI tool you use.
                    </p>
                </div>
            </details>
        </section>
    );
};

export default SkillViewer;
