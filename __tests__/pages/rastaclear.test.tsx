import { render, screen } from '@testing-library/react';
import RastaClearPage from '@/app/projects/rastaclear/page';

describe('RastaClear page', () => {
  it('renders the page title', () => {
    render(<RastaClearPage />);
    expect(screen.getByRole('heading', { name: /RastaClear/ })).toBeInTheDocument();
  });

  it('renders Overview and Architecture sections', () => {
    render(<RastaClearPage />);
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Architecture' })).toBeInTheDocument();
    expect(screen.getByText('Continuous deployment')).toBeInTheDocument();
  });

  it('renders the ML pipeline and cost model', () => {
    render(<RastaClearPage />);
    expect(screen.getByRole('heading', { name: 'ML Pipeline' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Fog Chance to Rupees/ })).toBeInTheDocument();
  });

  it('links to the live console and the GitHub repo', () => {
    render(<RastaClearPage />);
    expect(screen.getByRole('link', { name: /live RastaClear console/ })).toHaveAttribute(
      'href',
      'https://rastaclear.duckdns.org'
    );
    expect(screen.getByRole('link', { name: /GitHub repository/ })).toHaveAttribute(
      'href',
      'https://github.com/MarjanFatima/Weatherly'
    );
  });

  it('renders Key Findings section', () => {
    render(<RastaClearPage />);
    expect(screen.getByRole('heading', { name: 'Key Findings' })).toBeInTheDocument();
  });
});
