import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

export default defineConfig({
    site: 'https://adeel-ansari.github.io',
    integrations: [react(), mdx()],
    redirects: {
        '/walkthrough': '/walkthrough/check-strategy',
        '/ontologies/project-management': '/ontologies/pm', // the name used in the ontology's own address
    },
    devToolbar: { enabled: false },
});
