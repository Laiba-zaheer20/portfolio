import { render, screen } from '@testing-library/react';
import ToolRLPage from '@/app/projects/toolrl-schema-robustness/page';

describe('ToolRL schema robustness page', () => {
  it('renders the page title', () => {
    render(<ToolRLPage />);
    expect(screen.getByRole('heading', { level: 1, name: /ToolRL Under Schema Changes/ })).toBeInTheDocument();
  });

  it('renders the main sections', () => {
    render(<ToolRLPage />);
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'How GRPO Trains Tool Calling' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Key Findings' })).toBeInTheDocument();
  });

  it('shows the results table', () => {
    render(<ToolRLPage />);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('RL: ours (changed schemas)')).toBeInTheDocument();
  });

  it('links to the GitHub repo', () => {
    render(<ToolRLPage />);
    expect(screen.getByRole('link', { name: /GitHub repository/ })).toHaveAttribute(
      'href',
      'https://github.com/Laiba-zaheer20/ToolRL-Schema-Robustness'
    );
  });
});
