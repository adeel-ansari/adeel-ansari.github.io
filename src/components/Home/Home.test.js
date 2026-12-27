import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

test('shows the graph and links it to the demo', () => {
    render(<Home />, { wrapper: MemoryRouter });
    expect(screen.getByRole('img', { name: /strategy graph/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /See the demo/ })).toHaveAttribute('href', '/demo');
});
