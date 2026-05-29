import { notFound } from 'next/navigation';
import ProjectHeader from '@/components/ProjectHeader';
import { getProjectBySlug } from '@/lib/projects';

const project = getProjectBySlug('traffic-prediction');
if (!project) notFound();

const chartImages = [
  { src: '/images/traffic/actual_vs_predicted_random.png', alt: 'Random Forest: Actual vs Predicted Speed' },
  { src: '/images/traffic/lstm_actual_vs_predicted.png', alt: 'LSTM: Actual vs Predicted Speed' },
  { src: '/images/traffic/error_by_time.png', alt: 'MAE by Hour of Day and Day of Week' },
  { src: '/images/traffic/lstm_error_by_horizon.png', alt: 'LSTM MAE and RMSE per Prediction Horizon' },
  { src: '/images/traffic/scatter_residuals.png', alt: 'Scatter Plot and Residuals Distribution' },
  { src: '/images/traffic/hourly_avg_speed.png', alt: 'Average Traffic Speed by Hour of Day' },
];

const datasetStats = [
  { label: 'Sensors', value: '207' },
  { label: 'Recording Interval', value: '5 min' },
  { label: 'Timesteps / Sensor', value: '34,272' },
  { label: 'Collection Period', value: 'Mar–Jun 2012' },
];

const models = [
  {
    name: 'Linear Regression',
    desc: 'Interpretable OLS baseline. Cannot capture non-linear traffic dynamics, but provides a reproducible reference point for measuring gains from more complex models.',
    config: 'Standard OLS · 14 lag features · MAE 6.38 mph',
  },
  {
    name: 'Random Forest',
    desc: '200 decision trees trained on bootstrap samples. 28 hand-crafted features including lags, rolling statistics, and time-of-day indicators. Tuned via GridSearchCV with TimeSeriesSplit.',
    config: 'n_estimators=200 · max_depth=10 · MAE 1.41 mph',
  },
  {
    name: 'LSTM Network',
    desc: 'Two stacked LSTM layers (128→64 units) with BatchNorm and Dropout. Learns temporal dependencies directly from the sequence without manual feature engineering. Trained separately for 6 horizons.',
    config: 'Lookback 12 steps · horizon up to 30 min · MAE 2.37 mph',
  },
];

const results = [
  { model: 'Linear Regression (Baseline)', mae: '6.38', color: 'text-red-500', note: 'Interpretable but high error' },
  { model: 'LSTM (30-min horizon)', mae: '2.37', color: 'text-amber-500', note: 'Best at longer horizons' },
  { model: 'Random Forest (1-step)', mae: '1.57', color: 'text-emerald-600 font-bold', note: 'Best overall — 85% improvement over baseline' },
];

export default function TrafficPredictionPage() {
  return (
    <main>
      <ProjectHeader
        title={project.title}
        domain={project.domain}
        stack={project.stack}
        githubUrl={project.githubUrl}
        accentColor={project.accentColor}
      />

      {/* Overview */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
          Accurate short-term traffic speed forecasting is critical for intelligent transportation systems.
          This research project compares three supervised learning models on the task of predicting highway
          traffic speed on the METR-LA dataset.
        </p>
        <h3 className="text-lg font-bold text-gray-900 mt-8 mb-3">Problem Statement</h3>
        <p className="text-gray-600 leading-relaxed max-w-3xl">
          Given the last 12 consecutive speed readings (one hour of data at 5-minute intervals) from a
          single highway loop sensor, along with hour-of-day and weekday/weekend features, predict the
          traffic speed at that sensor 60 minutes into the future. Evaluated using Mean Absolute Error
          (MAE) in mph.
        </p>
        <h3 className="text-lg font-bold text-gray-900 mt-8 mb-3">Objectives</h3>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Perform EDA on METR-LA to characterise statistical properties and temporal patterns</li>
          <li>Engineer input features for supervised learning from raw sensor time-series</li>
          <li>Train and evaluate Linear Regression, Random Forest, and LSTM</li>
          <li>Compare model performance and quantify trade-offs between complexity and accuracy</li>
        </ul>
      </section>

      {/* Dataset */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Dataset</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {datasetStats.map(({ label, value }) => (
            <div key={label} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-extrabold text-emerald-600 mb-1">{value}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">{label}</div>
            </div>
          ))}
        </div>
        <p className="text-gray-600 leading-relaxed max-w-3xl">
          The METR-LA dataset contains speed readings from 207 loop sensors on Los Angeles County
          highways. Mean speed is 53.72 mph (median 62.44 mph), indicating a left-skewed distribution
          caused by congestion and sensor anomalies. Approximately 8.11% of readings are zero-valued,
          treated as implicit missing data and imputed via linear interpolation.
        </p>
      </section>

      {/* Methodology */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Methodology</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {models.map(({ name, desc, config }) => (
            <div key={name} className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-2">{name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{desc}</p>
              <p className="text-xs font-mono text-emerald-600 bg-emerald-50 px-3 py-2 rounded">
                {config}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Results */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Results</h2>
        <div className="overflow-x-auto mb-8 max-w-2xl">
          <table className="w-full text-sm border-collapse bg-white rounded-lg overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="px-6 py-3 text-left font-semibold">Model</th>
                <th className="px-6 py-3 text-right font-semibold">MAE (mph)</th>
                <th className="px-6 py-3 text-left font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {results.map(({ model, mae, color, note }) => (
                <tr key={model} className="border-b border-gray-100 last:border-0">
                  <td className="px-6 py-4 text-gray-700">{model}</td>
                  <td className={`px-6 py-4 text-right font-mono ${color}`}>{mae}</td>
                  <td className="px-6 py-4 text-gray-500 text-xs">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-600 max-w-3xl text-sm leading-relaxed">
          Random Forest achieved the best test performance (MAE 1.57 mph), 85% better than the Linear
          Regression baseline. LSTM outperforms RF at the 30-minute horizon but underperforms at shorter
          horizons due to the volatile transition zone problem.
        </p>
      </section>

      {/* Visualizations */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Visualizations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chartImages.map(({ src, alt }) => (
            <div key={src} className="border border-gray-200 rounded-lg overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} width={800} height={500} className="w-full" />
              <p className="text-xs text-gray-500 text-center py-2 px-4">{alt}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer strip */}
      <section className="py-8 px-8 md:px-[8%] bg-gray-900 flex items-center justify-between flex-wrap gap-4">
        <a href="/#projects" className="text-gray-400 hover:text-white text-sm transition-colors">
          ← Back to Projects
        </a>
        <span className="text-gray-600 text-sm">GitHub coming soon</span>
      </section>
    </main>
  );
}
