import { render, screen } from '@testing-library/react';
import Footer from './Footer';

test('states independence and links both licenses', () => {
    render(<Footer />);
    expect(screen.getByText(/not affiliated with or endorsed by/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'MIT License' })).toHaveAttribute('href', expect.stringMatching(/\/LICENSE$/));
    expect(screen.getByRole('link', { name: 'CC BY 4.0' })).toBeInTheDocument();
});
