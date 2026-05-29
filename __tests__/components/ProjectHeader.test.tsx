import { render, screen } from '@testing-library/react';
import ProjectHeader from '@/components/ProjectHeader';

const baseProps = {
  title: 'Traffic Speed Prediction — METR-LA',
  domain: 'Machine Learning · Research',
  stack: ['Python', 'scikit-learn'],
  githubUrl: null,
  accentColor: 'emerald' as const,
};

describe('ProjectHeader', () => {
  it('renders the project title', () => {
    render(<ProjectHeader {...baseProps} />);
    expect(screen.getByRole('heading', { name: /Traffic Speed Prediction/ })).toBeInTheDocument();
  });

  it('renders the domain badge', () => {
    render(<ProjectHeader {...baseProps} />);
    expect(screen.getByText('Machine Learning · Research')).toBeInTheDocument();
  });

  it('renders all stack tags', () => {
    render(<ProjectHeader {...baseProps} />);
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('scikit-learn')).toBeInTheDocument();
  });

  it('shows "coming soon" when githubUrl is null', () => {
    render(<ProjectHeader {...baseProps} />);
    expect(screen.getByText(/GitHub \(coming soon\)/)).toBeInTheDocument();
  });

  it('shows GitHub link when githubUrl is provided', () => {
    render(<ProjectHeader {...baseProps} githubUrl="https://github.com/example/repo" />);
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/example/repo'
    );
  });

  it('renders back to projects link', () => {
    render(<ProjectHeader {...baseProps} />);
    expect(screen.getByRole('link', { name: /Back to Projects/ })).toHaveAttribute(
      'href',
      '/#projects'
    );
  });
});
