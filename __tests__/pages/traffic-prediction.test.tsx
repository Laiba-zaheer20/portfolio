import { render, screen } from '@testing-library/react';
import TrafficPredictionPage from '@/app/projects/traffic-prediction/page';

describe('Traffic Prediction page', () => {
  it('renders the page title', () => {
    render(<TrafficPredictionPage />);
    expect(
      screen.getByRole('heading', { name: /Traffic Speed Prediction/ })
    ).toBeInTheDocument();
  });

  it('renders Overview section', () => {
    render(<TrafficPredictionPage />);
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
  });

  it('renders Dataset section with key stats', () => {
    render(<TrafficPredictionPage />);
    expect(screen.getByRole('heading', { name: 'Dataset' })).toBeInTheDocument();
    expect(screen.getAllByText('207').length).toBeGreaterThan(0);
  });

  it('renders Methodology section with 3 models', () => {
    render(<TrafficPredictionPage />);
    expect(screen.getByRole('heading', { name: 'Methodology' })).toBeInTheDocument();
    expect(screen.getByText('Linear Regression')).toBeInTheDocument();
    expect(screen.getByText('Random Forest')).toBeInTheDocument();
    expect(screen.getByText('LSTM')).toBeInTheDocument();
  });

  it('renders Results section with MAE values', () => {
    render(<TrafficPredictionPage />);
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument();
    expect(screen.getByText('6.38')).toBeInTheDocument();
    expect(screen.getByText('1.57')).toBeInTheDocument();
  });

  it('renders Visualizations section', () => {
    render(<TrafficPredictionPage />);
    expect(screen.getByRole('heading', { name: 'Visualizations' })).toBeInTheDocument();
  });
});
