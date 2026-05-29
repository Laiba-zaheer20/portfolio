import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

describe('Landing page', () => {
  it('renders hero name', () => {
    render(<Home />);
    expect(screen.getByText('Laiba Zaheer.')).toBeInTheDocument();
  });

  it('renders about section', () => {
    render(<Home />);
    expect(screen.getByText('Who I Am')).toBeInTheDocument();
  });

  it('renders skills section', () => {
    render(<Home />);
    expect(screen.getByText('What I Work With')).toBeInTheDocument();
  });

  it('renders projects section', () => {
    render(<Home />);
    expect(screen.getByText("What I've Built")).toBeInTheDocument();
  });

  it('renders contact section', () => {
    render(<Home />);
    expect(screen.getByText("Let's Connect")).toBeInTheDocument();
  });
});
