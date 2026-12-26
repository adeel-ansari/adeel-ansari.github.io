import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Demo from './Demo';
import BusinessModelDemo from './BusinessModelDemo';

const node = (name) => screen.queryByRole('button', { name });

test('opens a department from the scorecard and compares its cascade', () => {
    render(<Demo />, { wrapper: MemoryRouter });
    fireEvent.click(node('People'));
    expect(node('Epic: Toronto head-office expansion')).toBeInTheDocument();
    expect(node('Epic: US market pilot')).not.toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'People' })).toBeInTheDocument();
});

test('a finding switches to the lens that shows it', () => {
    render(<Demo />, { wrapper: MemoryRouter });
    fireEvent.click(screen.getByText('Gaps'));
    expect(node('Company strategy')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByText('Drift'));
    expect(node('Nested cascades')).toHaveAttribute('aria-pressed', 'true');
});

test('business model findings switch lens and flag the canvas', () => {
    render(<BusinessModelDemo />, { wrapper: MemoryRouter });
    expect(node(/^City wellness consumers.*Ruled out/)).toBeInTheDocument();
    fireEvent.click(screen.getByText('Gaps'));
    expect(node('Delivery')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByText('Revenue drift'));
    expect(node('Money')).toHaveAttribute('aria-pressed', 'true');
    expect(node('Cost: App advertising')).toBeInTheDocument();
});
