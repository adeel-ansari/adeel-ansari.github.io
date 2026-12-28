// Notes shown beside the skill, by section heading ('' is the introduction).
// They live here so that they don't end up in the file people download.
export default {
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
