import fs from 'fs';
import path from 'path';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Walkthrough from './Walkthrough';
import { parseSkill } from './skillMarkdown';

const read = (file) => fs.readFileSync(path.join('public/skills/check-strategy', file), 'utf8');
const show = (route) => render(
    <MemoryRouter initialEntries={[route]}>
        <Routes>
            <Route path="/walkthrough" element={<Walkthrough />} />
            <Route path="/walkthrough/:slug" element={<Walkthrough />} />
        </Routes>
    </MemoryRouter>,
);
const serveFiles = () => {
    global.fetch = jest.fn((url) => Promise.resolve({ ok: true, text: () => Promise.resolve(read(url.split('check-strategy/')[1])) }));
};
afterEach(() => { delete global.fetch; });

test('unwritten and missing chapters open the first written one', async () => {
    serveFiles();
    show('/walkthrough/structure');
    expect(screen.getByRole('heading', { level: 1, name: 'Do our choices hold together?' })).toBeInTheDocument();
    expect(await screen.findByText('Run the checks')).toBeInTheDocument();
});

test('every step of the skill has a margin note', async () => {
    serveFiles();
    const { container } = show('/walkthrough/check-strategy');
    await screen.findByText('Run the checks');
    expect(container.querySelectorAll('.skill-note')).toHaveLength(parseSkill(read('SKILL.md')).sections.length);
});

test('the source view shows the file exactly', async () => {
    serveFiles();
    const { container } = show('/walkthrough/check-strategy');
    await screen.findByText('Run the checks');
    fireEvent.click(screen.getByRole('button', { name: 'Source' }));
    expect(container.querySelector('.skill-source').textContent.trimEnd()).toBe(read('SKILL.md').trimEnd());
    fireEvent.click(screen.getByRole('button', { name: 'strategy-structure.md' }));
    expect(container.querySelector('.skill-source').textContent.trimEnd()).toBe(read('references/strategy-structure.md').trimEnd());
});

test('a skill that fails to load offers the file instead', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false, statusText: 'Not Found' }));
    show('/walkthrough/check-strategy');
    expect(await screen.findByRole('link', { name: 'open SKILL.md directly' })).toHaveAttribute('href', expect.stringContaining('/skills/check-strategy/SKILL.md'));
});
