import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import OntologyHome from './OntologyHome';
import { REGISTRY } from '../../ontology/registry';

test('shows the strategy graph, links to the demo and lists every ontology', () => {
    render(<OntologyHome />, { wrapper: MemoryRouter });
    expect(screen.getByRole('img', { name: /strategy graph/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /See the demo/ })).toHaveAttribute('href', '/demo');
    REGISTRY.forEach(({ title }) => expect(screen.getByRole('heading', { name: title })).toBeInTheDocument());
});
