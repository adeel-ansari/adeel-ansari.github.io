import CheckStrategy from './chapters/CheckStrategy';

// Part 1, in reading order. A chapter is linked once it has a `page`.
export const PART = {
    title: 'Part 1: Strategy',
    chapters: [
        { slug: 'structure', title: 'Give it a structure' },
        { slug: 'platform-strategy', title: 'The platform’s strategy' },
        { slug: 'check-strategy', title: 'Do our choices hold together?', page: CheckStrategy, hasSkill: true },
        { slug: 'business-model', title: 'How it sustains itself' },
    ],
};
