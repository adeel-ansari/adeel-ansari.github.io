import { render, screen, fireEvent } from '@testing-library/react';
import Demo from './Demo';

const node = (name) => screen.queryByRole('button', { name });

test('opens a department from the scorecard and compares its cascade', () => {
    render(<Demo />);
    fireEvent.click(node('People'));
    expect(node('Epic: Toronto head-office expansion')).toBeInTheDocument();
    expect(node('Epic: US market pilot')).not.toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'People' })).toBeInTheDocument();
});

test('a finding switches to the lens that shows it', () => {
    render(<Demo />);
    fireEvent.click(screen.getByText('Gaps'));
    expect(node('Company strategy')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByText('Drift'));
    expect(node('Nested cascades')).toHaveAttribute('aria-pressed', 'true');
});
