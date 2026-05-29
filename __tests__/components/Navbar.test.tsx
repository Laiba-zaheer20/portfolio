import { render, screen } from '@testing-library/react';
import Navbar from '@/components/Navbar';

describe('Navbar', () => {
  it('renders the name', () => {
    render(<Navbar />);
    expect(screen.getByText(/Laiba/)).toBeInTheDocument();
    expect(screen.getByText(/Zaheer/)).toBeInTheDocument();
  });

  it('renders all navigation links with correct hrefs', () => {
    render(<Navbar />);
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/#about');
    expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '/#skills');
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/#projects');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact');
  });
});
