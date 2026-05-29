import { render, screen } from '@testing-library/react';
import ProjectCard from '@/components/ProjectCard';
import type { Project } from '@/lib/projects';

const mockProject: Project = {
  slug: 'traffic-prediction',
  title: 'Traffic Speed Prediction — METR-LA',
  domain: 'Machine Learning · Research',
  description: 'A traffic forecasting study.',
  stack: ['Python', 'scikit-learn'],
  accentColor: 'emerald',
  badge: 'Research Paper',
  githubUrl: null,
};

describe('ProjectCard', () => {
  it('renders the project title', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText('Traffic Speed Prediction — METR-LA')).toBeInTheDocument();
  });

  it('renders the domain label', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText('Machine Learning · Research')).toBeInTheDocument();
  });

  it('renders all stack tags', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('scikit-learn')).toBeInTheDocument();
  });

  it('renders View Project link to correct slug', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByRole('link', { name: /View project: Traffic Speed Prediction/ })).toHaveAttribute(
      'href',
      '/projects/traffic-prediction'
    );
  });

  it('renders the badge text', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText('Research Paper')).toBeInTheDocument();
  });
});
