import React, { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import './Layout.css';

// Reading pages stay narrow; these use the whole screen.
const WIDE_SECTIONS = ['/demo', '/walkthrough'];

export const Layout = (props) => {
    const { pathname } = useLocation();
    const navigationType = useNavigationType();

    // Following a link starts the new page at the top; Back keeps its place.
    useEffect(() => {
        if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);

    const wide = WIDE_SECTIONS.some((section) => pathname.startsWith(section));

    return (
        <div className={wide ? 'site-layout site-layout--wide' : 'site-layout'}>
            {props.children}
        </div>
    );
};

export default Layout;
