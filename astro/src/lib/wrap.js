/** Splits a label into lines of at most `width` characters, at spaces. */
export const wrap = (text, width = 21) => text.split(' ').reduce((lines, word) => {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= width) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
}, []);

/** Makes something that isn't a button work from the keyboard. */
export const pressable = (action) => ({
    role: 'button',
    tabIndex: 0,
    onClick: action,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); action(); } },
});
