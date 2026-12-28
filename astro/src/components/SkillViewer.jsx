import { useState } from 'react';
import { lineKinds } from '../lib/lineKinds';
import './SkillViewer.css';

const Section = ({ html, note }) => (
    <div className="skill-row">
        <div className="skill-text" dangerouslySetInnerHTML={{ __html: html }} />
        {note && <aside className="skill-note"><strong>{note[0]}</strong>{note[1]}</aside>}
    </div>
);

const Guided = ({ file: { description, sections: [intro, ...steps] }, guide }) => (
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

const Source = ({ text, label }) => (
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

/** Shows a skill that Skill.astro has already read. The first file is SKILL.md. */
export default function SkillViewer({ name, files, guide }) {
    const [index, setIndex] = useState(0);
    const [view, setView] = useState('Guided');
    const [copied, setCopied] = useState('Copy');
    const file = files[index];
    const nameOf = ({ path }) => path.split('/').pop();

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(file.text);
            setCopied('Copied');
        } catch {
            setCopied('Couldn’t copy');
        }
        setTimeout(() => setCopied('Copy'), 2000);
    };

    let content = <Section html={file.html} />;
    if (view === 'Source') content = <Source text={file.text} label={`Source of ${nameOf(file)}`} />;
    else if (index === 0) content = <Guided file={file} guide={guide} />;

    return (
        <section className="skill" aria-label={`The ${name} skill`}>
            <div className="skill-top">
                <h3>{name}</h3>
                <div>
                    <button type="button" onClick={copy} aria-live="polite">{copied}</button>
                    <a href={`/skills/${name}/${file.path}`} download={nameOf(file)}>Download</a>
                </div>
            </div>
            <div className="skill-bar">
                <div className="skill-files">
                    {files.map((f, i) => (
                        <button key={f.path} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{nameOf(f)}</button>
                    ))}
                </div>
                <div className="skill-views">
                    {['Guided', 'Source'].map((option) => (
                        <button key={option} type="button" aria-pressed={option === view} onClick={() => setView(option)}>{option}</button>
                    ))}
                </div>
            </div>
            {content}
            <details className="skill-use">
                <summary><span><b>Use it yourself</b><small>Where the files go</small></span></summary>
                <div className="skill-text">
                    <p>In Claude Code, download each file and put them in your project like this:</p>
                    <pre>{files.map(({ path }) => `.claude/skills/${name}/${path}`).join('\n')}</pre>
                    <p>
                        Then share a strategy and ask whether the work still fits it. A strategy can be
                        confidential, so check that you’re allowed to share it with the AI tool you use.
                    </p>
                </div>
            </details>
        </section>
    );
}
