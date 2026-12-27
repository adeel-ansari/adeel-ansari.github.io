import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import { TOPICS } from './topics';

test('links to every section', () => {
    render(<Home />, { wrapper: MemoryRouter });
    TOPICS.forEach(({ title, to, link }) => {
        expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: `${link} →` })).toHaveAttribute('href', to);
    });
});
