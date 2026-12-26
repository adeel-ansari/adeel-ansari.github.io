import React from 'react';
import { useLocation } from 'react-router-dom';
import './Layout.css';

// Reading pages stay narrow; these use the whole screen.
const WIDE_PAGES = ['/demo', '/demo/business-model'];

export const Layout = (props) => {
    const { pathname } = useLocation();
    const wide = WIDE_PAGES.includes(pathname);

    return (
        <div className={wide ? 'site-layout site-layout--wide' : 'site-layout'}>
            {props.children}
        </div>
    );
};

export default Layout;
