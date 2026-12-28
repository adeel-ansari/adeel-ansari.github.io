// Checks the built site: run `npm run build` first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { lineKinds } from './src/lib/lineKinds.js';
import { parseSkill } from './src/lib/skill.js';
import { drawFlowChart } from './src/lib/flowChart.js';
import { EXCERPT, FINDINGS } from './src/data/tidewellFindings.js';

const page = fs.readFileSync('dist/walkthrough/check-strategy/index.html', 'utf8');
const skill = fs.readFileSync('../public/skills/check-strategy/SKILL.md', 'utf8');
const count = (pattern) => (page.match(pattern) ?? []).length;

test('the chapter and its skill are in the page itself, for search engines', () => {
    assert.match(page, /<h1[^>]*>Do our choices hold together\?<\/h1>/);
    assert.match(page, /<title>Do our choices hold together\?/);
    for (const { title } of parseSkill(skill).sections.slice(1)) {
        assert.ok(page.includes(title.replace(/^\d+\. /, '')), title);
    }
});

test('every step of the skill has a margin note', () => {
    assert.equal(count(/class="skill-note"/g), parseSkill(skill).sections.length);
});

test('the source view keeps every line of the file', () => {
    assert.equal(lineKinds(skill).map(({ line }) => line).join('\n'), skill.trimEnd());
});

test('the download is the same file as the source', () => {
    assert.equal(fs.readFileSync('dist/skills/check-strategy/SKILL.md', 'utf8'), skill);
});

test('every finding points at circles that are in the graph', () => {
    const ids = new Set(EXCERPT.nodes.map((n) => n.id));
    for (const { nodes } of FINDINGS) for (const id of nodes) assert.ok(ids.has(id), id);
});

test('the flow chart is drawn, without loading anything from elsewhere', () => {
    assert.equal(count(/class="flow-(wide|tall)"/g), 2);
    assert.ok(!/@import|fonts\.googleapis/.test(page));
    const ids = [...page.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, 'ids are unique');
});

test('a flow chart keeps every box, line and label', () => {
    for (const direction of ['LR', 'TD']) {
        const svg = drawFlowChart('flowchart LR\nA[First] --> B{Sure?}\nB -->|Yes| C[Go]:::fine\nB -->|No| A', direction);
        for (const label of ['First', 'Sure?', 'Go', 'Yes', 'No']) assert.ok(svg.includes(`>${label}<`), `${direction} ${label}`);
        assert.equal(svg.match(/class="flow-edge/g).length, 3);
        assert.ok(!/NaN|undefined/.test(svg));
    }
});
