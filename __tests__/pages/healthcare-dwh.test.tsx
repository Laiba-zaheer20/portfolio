import { render, screen } from '@testing-library/react';
import HealthcareDwhPage from '@/app/projects/healthcare-dwh/page';

describe('Healthcare DWH page', () => {
  it('renders the page title', () => {
    render(<HealthcareDwhPage />);
    expect(
      screen.getByRole('heading', { name: /Healthcare DWH/ })
    ).toBeInTheDocument();
  });

  it('renders Overview section', () => {
    render(<HealthcareDwhPage />);
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
  });

  it('renders Architecture section', () => {
    render(<HealthcareDwhPage />);
    expect(screen.getByRole('heading', { name: 'Architecture' })).toBeInTheDocument();
    expect(screen.getAllByText('Apache Airflow').length).toBeGreaterThan(0);
  });

  it('renders Pipeline section with both DAGs', () => {
    render(<HealthcareDwhPage />);
    expect(screen.getByRole('heading', { name: 'Airflow Pipeline' })).toBeInTheDocument();
    expect(screen.getByText(/extract_openmrs_to_staging/)).toBeInTheDocument();
    expect(screen.getByText(/staging_to_dwh_transform/)).toBeInTheDocument();
  });

  it('renders KPIs section', () => {
    render(<HealthcareDwhPage />);
    expect(screen.getByRole('heading', { name: /KPIs/ })).toBeInTheDocument();
    expect(screen.getByText(/Return Visit Rate/)).toBeInTheDocument();
  });

  it('renders Key Findings section', () => {
    render(<HealthcareDwhPage />);
    expect(screen.getByRole('heading', { name: 'Key Findings' })).toBeInTheDocument();
  });
});
