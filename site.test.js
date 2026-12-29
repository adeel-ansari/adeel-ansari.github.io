// Checks the built site. `npm test` builds it first.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { lineKinds } from './src/lib/lineKinds.js';
import { parseSkill } from './src/lib/skill.js';
import { findings } from './src/demo/analytics.js';
import { graph } from './src/demo/tidewell.js';
import { drawFlowChart } from './src/lib/flowChart.js';
import { CASCADE, STEPS } from './src/data/structureSteps.js';
import { DECISIONS, STRATEGY } from './src/data/strategyDecisions.js';
import { EXCERPT, FINDINGS } from './src/data/strategyFindings.js';

const page = fs.readFileSync('dist/walkthrough/check-strategy/index.html', 'utf8');
const skill = fs.readFileSync('public/skills/check-strategy/SKILL.md', 'utf8');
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

test.each([['findings', EXCERPT, FINDINGS], ['decisions', STRATEGY, DECISIONS]])('%s: everything shown is in the graph', (_, { nodes, links }, items) => {
    const ids = new Set(nodes.map((n) => n.id));
    for (const item of items) for (const id of item.nodes) assert.ok(ids.has(id), id);
    for (const { source, target } of links) assert.ok(ids.has(source) && ids.has(target), `${source} -> ${target}`);
});

test('every choice in the platform’s strategy connects to another', () => {
    for (const { id } of STRATEGY.nodes) assert.ok(STRATEGY.links.some((l) => l.source === id || l.target === id), id);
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

const files = fs.readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(files.map((f) => [`/${f}`.replace(/\/index\.html$/, '') || '/', fs.readFileSync(`dist/${f}`, 'utf8')]));

test('every link inside the site goes somewhere, including to a place on a page', () => {
    const broken = [];
    for (const [from, text] of Object.entries(html)) {
        for (const [, href] of text.matchAll(/<a [^>]*href="([^"]+)"/g)) {
            if (/^https?:/.test(href)) continue;
            const [path, anchor] = href.split('#');
            const target = path ? path.replace(/(.)\/$/, '$1') : from;
            const found = target in html || (path && fs.existsSync(`dist${path}`));
            if (!found || (anchor && !html[target].includes(` id="${anchor}"`))) broken.push(`${from} -> ${href}`);
        }
    }
    assert.deepEqual(broken, []);
});

test('every ontology page defines all of its classes', () => {
    for (const [slug, file] of [['strategy', 'strategy'], ['business-model', 'businessmodel'], ['pm', 'projectmanagement']]) {
        const { classes, citation } = JSON.parse(fs.readFileSync(`src/ontology/${file}.json`, 'utf8'));
        const text = html[`/ontologies/${slug}`];
        for (const { id } of classes) assert.ok(text.includes(` id="${id}"`), `${slug} ${id}`);
        assert.ok(text.includes(citation.slice(0, 12)));
        assert.ok(!/NaN|undefined/.test(text.match(/<svg[^]*?<\/svg>/)[0]));
    }
});

test('the demos show the same findings as the rules', () => {
    for (const { headline } of findings(graph)) assert.ok(html['/demo'].includes(headline), headline);
    assert.match(html['/demo/business-model'], /CC BY-SA 4\.0/);
});

test('GitHub Pages is told to serve the files as they are', () => {
    // Without this it hides /_astro and turns SKILL.md into a web page.
    assert.ok(fs.existsSync('dist/.nojekyll'));
});

test('the growing graph adds every circle once, and its path follows real links', () => {
    const added = STEPS.flatMap((s) => s.adds);
    assert.deepEqual([...added].sort(), CASCADE.nodes.map((n) => n.id).sort());
    const { trace } = STEPS.at(-1);
    trace.slice(1).forEach((id, i) => assert.ok(CASCADE.links.some((l) => l.source === trace[i] && l.target === id), id));
    assert.ok(!CASCADE.links.some((l) => l.source === 'w-hosted'));
});

test('the ontology terms in the example are real', () => {
    const { classes, properties } = JSON.parse(fs.readFileSync('src/ontology/strategy.json', 'utf8'));
    const known = new Set([...classes.map((c) => c.id), ...properties.map((p) => p.id)]);
    const text = fs.readFileSync('src/content/walkthrough/structure.mdx', 'utf8');
    for (const [, term] of text.matchAll(/strat:([\w.]+\w)/g)) assert.ok(known.has(term), term);
});

test('the Tools page offers every ontology and skill', () => {
    const skills = fs.readdirSync('public/skills');
    for (const file of fs.readdirSync('public/ontologies')) assert.ok(html['/tools'].includes(`/ontologies/${file}"`), file);
    for (const name of skills) assert.ok(html['/tools'].includes(`/skills/${name}/SKILL.md"`), name);
});

test('every page shows where it sits in the menu', () => {
    const menu = { '/': 'Home', '/walkthrough/structure': 'Building a Platform', '/tools': 'Tools', '/ontologies/pm': 'Tools', '/demo/business-model': 'Tools' };
    for (const [path, label] of Object.entries(menu)) {
        const current = [...html[path].match(/<nav aria-label="Main"[^]*?<\/nav>/)[0].matchAll(/<a [^>]*aria-current="true"[^>]*>([^<]+)</g)].map((m) => m[1]);
        assert.deepEqual(current, [label], path);
    }
});

test('the work in the graph matches the example document', () => {
    const doc = fs.readFileSync('public/examples/openward-strategy.md', 'utf8');
    const rows = { 'w-setup': 'Setup guides and training', 'w-hosted': 'Copies we host', 'w-dashboard': 'Paid dashboard' };
    for (const [id, name] of Object.entries(rows)) {
        const numbers = doc.split('\n').find((l) => l.startsWith(`| ${name}`)).match(/\| (\d+)/g).map((m) => Number(m.slice(2)));
        assert.deepEqual(numbers, EXCERPT.nodes.find((n) => n.id === id).points, id);
    }
});

test('the chapters no longer mix in the demo company', () => {
    for (const slug of ['structure', 'platform-strategy', 'check-strategy']) assert.ok(!/Tidewell/i.test(html[`/walkthrough/${slug}`]), slug);
});

test('the 44% in chapter 3 matches the example document', () => {
    const rows = fs.readFileSync('public/examples/openward-strategy.md', 'utf8').split('\n').filter((l) => /\| \d+ \|$/.test(l));
    const last = (l) => Number(l.match(/(\d+) \|$/)[1]);
    const sum = (list) => list.reduce((total, l) => total + last(l), 0);
    assert.equal(Math.round(100 * sum(rows.filter((l) => /Copies we host|Paid dashboard/.test(l))) / sum(rows)), 44);
    assert.match(page, /I get 44%/);
});
