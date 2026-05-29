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
    expect(screen.getAllByText(/extract_openmrs_to_staging/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/staging_to_dwh_transform/).length).toBeGreaterThan(0);
  });

  it('renders KPIs section', () => {
    render(<HealthcareDwhPage />);
    expect(screen.getByRole('heading', { name: /KPIs/ })).toBeInTheDocument();
    expect(screen.getAllByText(/Return Visit Rate/).length).toBeGreaterThan(0);
  });

  it('renders Key Findings section', () => {
    render(<HealthcareDwhPage />);
    expect(screen.getByRole('heading', { name: 'Key Findings' })).toBeInTheDocument();
  });
});
