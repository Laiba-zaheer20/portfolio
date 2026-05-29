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

      {/* Summary strip */}
      <section className="py-10 px-8 md:px-[8%] bg-emerald-50 border-b border-emerald-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
          <div>
            <p className="text-2xl font-extrabold text-emerald-700">3</p>
            <p className="text-xs text-gray-500 mt-1">Models compared</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-emerald-700">85%</p>
            <p className="text-xs text-gray-500 mt-1">Error reduction vs baseline</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-emerald-700">207</p>
            <p className="text-xs text-gray-500 mt-1">Real-world sensors</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-emerald-700">1.57 mph</p>
            <p className="text-xs text-gray-500 mt-1">Best MAE (Random Forest)</p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
          Traffic congestion costs billions in lost productivity annually. Accurate short-term speed
          forecasting is a core building block for intelligent transport systems — enabling smarter
          routing, signal control, and congestion alerts. This research project builds an end-to-end
          ML pipeline on the METR-LA dataset and rigorously compares three model families to understand
          where each approach wins and fails.
        </p>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-8">
          The project covers the full ML workflow: exploratory data analysis, feature engineering from
          raw time-series, model training with cross-validated hyperparameter search, multi-horizon
          evaluation, and visual analysis of prediction errors by time of day and forecast horizon.
        </p>

        <h3 className="text-lg font-bold text-gray-900 mb-3">What I Built</h3>
        <ul className="list-disc list-inside text-gray-600 space-y-2 mb-8 max-w-3xl">
          <li>End-to-end preprocessing pipeline — interpolation of missing sensor readings, lag feature construction, and time-of-day encoding</li>
          <li>Baseline Linear Regression with 14 lag features for a reproducible reference point</li>
          <li>Random Forest with 28 engineered features, tuned via GridSearchCV with TimeSeriesSplit to prevent data leakage</li>
          <li>Stacked LSTM (128→64 units) with BatchNorm and Dropout, trained separately for 6 prediction horizons (5–30 min)</li>
          <li>Comparative evaluation using MAE and RMSE across all horizons, with error breakdown by hour and day</li>
        </ul>

        <h3 className="text-lg font-bold text-gray-900 mb-3">Problem Statement</h3>
        <p className="text-gray-600 leading-relaxed max-w-3xl">
          Given the last 12 consecutive speed readings (one hour of data at 5-minute intervals) from a
          single highway loop sensor, along with hour-of-day and weekday/weekend features, predict the
          traffic speed at that sensor up to 30 minutes into the future. Evaluated using Mean Absolute
          Error (MAE) in mph.
        </p>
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
        <p className="text-gray-600 max-w-3xl text-sm leading-relaxed mb-10">
          Random Forest achieved the best overall test performance (MAE 1.57 mph), 85% better than the
          Linear Regression baseline. LSTM outperforms RF at the 30-minute horizon but underperforms at
          shorter horizons due to the volatile transition zone problem — at 10 minutes ahead, the input
          window still reflects free-flow conditions when a congestion event has already begun.
        </p>

        <h3 className="text-lg font-bold text-gray-900 mb-4">Key Takeaways</h3>
        <div className="grid md:grid-cols-3 gap-4 max-w-4xl">
          {[
            {
              title: 'Feature engineering beats depth',
              body: 'Random Forest with carefully crafted lag and time features outperformed a deep LSTM at short horizons — domain knowledge in features often matters more than model complexity.',
            },
            {
              title: 'LSTM wins at longer horizons',
              body: 'The LSTM\'s ability to model sequential dependencies becomes a genuine advantage beyond 20 minutes, where the RF\'s locally-computed features start to degrade.',
            },
            {
              title: 'Data leakage is a silent killer',
              body: 'Using TimeSeriesSplit instead of random cross-validation was critical — random splits allow future data to leak into training, inflating RF performance by ~15%.',
            },
          ].map(({ title, body }) => (
            <div key={title} className="bg-emerald-50 border border-emerald-100 rounded-lg p-5">
              <p className="font-bold text-gray-900 text-sm mb-2">{title}</p>
              <p className="text-gray-500 text-xs leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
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
