import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

export default defineConfig({
    site: 'https://adeel-ansari.github.io',
    // Shared with the current site until everything has moved.
    publicDir: '../public',
    integrations: [react(), mdx()],
    redirects: { '/walkthrough': '/walkthrough/check-strategy' },
    // The home page hasn't moved yet, so start on the first chapter.
    server: { open: '/walkthrough/check-strategy' },
    devToolbar: { enabled: false },
});
