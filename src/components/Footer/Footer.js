import React from 'react';
import './Footer.css';

const REPO = 'https://github.com/adeel-ansari/adeel-ansari.github.io/blob/master';

const Footer = () => (
    <footer className="site-footer">
        <p>
            This is independent work. It is not affiliated with or endorsed by the authors or
            publishers of the books and frameworks it refers to, whose rights remain with their owners.
        </p>
        <p>
            © 2026 Adeel Ansari. My own code is available under the{' '}
            <a href={`${REPO}/LICENSE`}>MIT License</a>, and my own ontologies and writing under{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> unless a page says otherwise.
        </p>
    </footer>
);

export default Footer;
