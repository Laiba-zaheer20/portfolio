import { render, screen } from '@testing-library/react';
import Hero from '@/components/Hero';

describe('Hero', () => {
  it('renders the name', () => {
    render(<Hero />);
    expect(screen.getByText('Laiba Zaheer.')).toBeInTheDocument();
  });

  it('renders the tagline', () => {
    render(<Hero />);
    expect(screen.getByText('Building systems that scale. Making sense of data.')).toBeInTheDocument();
  });

  it('renders View Projects link pointing to #projects', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: /View Projects/ })).toHaveAttribute('href', '#projects');
  });

  it('renders LinkedIn link', () => {
    render(<Hero />);
    const link = screen.getByRole('link', { name: /LinkedIn/ });
    expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/laiba-zaheer-9879a51b0/');
  });
});
