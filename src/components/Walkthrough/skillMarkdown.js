import { marked } from 'marked';

// The page already has an h1 and h2s, so headings inside a skill start at h3.
const shift = (tokens) => tokens.map((t) => (t.type === 'heading' ? { ...t, depth: Math.min(t.depth + 2, 6) } : t));

// Only used for skill files in this repository, so the HTML is trusted.
const toHtml = (tokens) => marked.parser(shift(tokens));

/** Splits a skill file into its header fields, introduction and sections. */
export function parseSkill(text) {
    const [, header = '', body = text] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
    const description = header.match(/^description: (.*)$/m)?.[1];

    const sections = [{ title: '', tokens: [] }];
    marked.lexer(body).forEach((token) => {
        if (token.type === 'heading' && token.depth === 2) sections.push({ title: token.text, tokens: [] });
        else if (!(token.type === 'heading' && token.depth === 1)) sections[sections.length - 1].tokens.push(token);
    });
    return { description, sections: sections.map(({ title, tokens }) => ({ title, html: toHtml(tokens) })) };
}

export const renderMarkdown = (text) => toHtml(marked.lexer(text));

/** What kind of line this is, for colouring the source view. */
export function lineKinds(text) {
    let header = false;
    return text.trimEnd().split('\n').map((line, i) => {
        if (line === '---' && (i === 0 || header)) { header = i === 0; return { line, kind: 'rule' }; }
        if (header) return { line, kind: 'field' };
        if (/^#+ /.test(line)) return { line, kind: 'heading' };
        if (/^\s*\|/.test(line)) return { line, kind: 'table' };
        return { line, kind: 'text' };
    });
}
