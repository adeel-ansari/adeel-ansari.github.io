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
