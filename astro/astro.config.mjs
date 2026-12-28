import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// Until the old site is removed the two share ../public, apart from its index.html.
fs.rmSync('.public', { recursive: true, force: true });
fs.cpSync('../public', '.public', { recursive: true, filter: (file) => !file.endsWith('index.html') });

export default defineConfig({
    site: 'https://adeel-ansari.github.io',
    publicDir: './.public',
    integrations: [react(), mdx()],
    redirects: {
        '/walkthrough': '/walkthrough/check-strategy',
        '/ontologies/project-management': '/ontologies/pm', // the name used in the ontology's own address
    },
    devToolbar: { enabled: false },
});
