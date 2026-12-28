import React from 'react';
import { Link } from 'react-router-dom';
import SkillViewer from '../SkillViewer';

// Notes shown beside the skill, by section heading ('' is the introduction).
// They live here so that they don't end up in the file people download.
const GUIDE = {
    '': {
        note: ['What it can’t do', 'AI can spot a contradiction. It can’t tell us the strategy is right, so the skill says that first.'],
    },
    '1. Map what you were given': {
        summary: 'Sort the document into choices, limits, departments and work',
        note: ['Stated or inferred?', 'This shows which findings rest on the document and which rest on the AI’s reading of it.'],
    },
    '2. Run the checks': {
        summary: 'Seven checks, from missing choices to drift',
        note: ['The table came from testing', 'The first version missed two capabilities that no company management system covered. Filling in every cell makes a gap hard to miss.'],
    },
    '3. Challenge your own findings': {
        summary: 'Look for an innocent explanation first',
        open: true,
        note: ['This came from a false alarm', 'An early version flagged a small website refresh as a conflict in a healthy strategy.'],
    },
    '4. Report': {
        summary: 'The same structure every time',
        note: ['“Could be fine if”', 'Every finding has to say what would make it wrong. That keeps it a conversation, not a verdict.'],
    },
    'Checking one new idea': {
        summary: 'A shorter answer for a single initiative',
        note: ['The short version', 'For when the only question is whether one new idea fits.'],
    },
};

const FINDINGS = [
    ['Conflict', 'Growth’s strategy goes where the company said it wouldn’t',
        'The company ruled out direct-to-consumer wellness, and working outside Canada before 2029. Growth is aiming for “Canada’s most downloaded wellness app”, then the US.'],
    ['Drift', 'Toronto office work grows while rural nurse hiring shrinks',
        'Over the year, hiring work falls from 8 points a quarter to 2. The Toronto office rises from 2 to 12.'],
    ['Gap', 'Two capabilities have no company management system',
        'Nothing at company level covers privacy, or community and Indigenous partnership.'],
    ['Gap', 'Nobody tracks the main measure of success',
        'Winning is measured by patients enrolled, but no management system tracks it.'],
];

const CheckStrategy = () => (
    <>
        <div className="walk-prose">
            <p className="walk-lead">
                Once a strategy is written in <Link to="/ontologies/strategy">a structure that AI can read</Link>,
                we can ask whether its parts agree with each other.
            </p>
            <p>
                Rereading my own strategy isn’t much of a check, because I see what I meant to say. So I
                wrote down how I’d want someone to check it, step by step, as a skill: a plain text file
                that tells an AI how to do a task.
            </p>
        </div>

        <h2>The skill</h2>
        <SkillViewer
            name="check-strategy"
            files={['SKILL.md', 'references/strategy-structure.md']}
            guide={GUIDE}
        />

        <h2>What it found</h2>
        <div className="walk-prose">
            <p>
                I tried it on <Link to="/demo">Tidewell Health</Link>, a fictitious company I’d already
                checked with fixed rules, so I could tell what it missed. The main findings, shortened:
            </p>
        </div>
        <div className="walk-findings">
            {FINDINGS.map(([type, title, detail], i) => (
                <details key={title} open={i === 0}>
                    <summary>
                        <span className={`walk-type walk-type--${type.toLowerCase()}`}>{type}</span>
                        <b>{title}</b>
                    </summary>
                    <p>{detail}</p>
                </details>
            ))}
        </div>

        <h2>What it got wrong</h2>
        <div className="walk-prose">
            <p>
                It said a “reliability review” covered privacy, which nothing in the document supports.
                Some reports also opened with rough notes, although the skill asks for none. It’s a good
                reason to check the evidence behind each finding, not only the headline.
            </p>
            <p className="walk-count">Tested in December 2026 with Claude Sonnet 4.6. Other models may answer differently.</p>
        </div>
    </>
);

export default CheckStrategy;
