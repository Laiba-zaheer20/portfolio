import Link from 'next/link';
import ProjectHeader from '@/components/ProjectHeader';
import { getProjectBySlug } from '@/lib/projects';

const project = getProjectBySlug('rastaclear')!;

const LIVE_URL = 'https://rastaclear.duckdns.org';

const findings = [
  { stat: '49%', label: 'Fog cost cut on an unseen winter (Nov 2025 – Feb 2026, 120 nights): PKR 4.16M saved vs always sending, one truck per section per night.' },
  { stat: '86%', label: 'Of dense-fog nights caught by the 3pm forecast for tonight, with a false-alarm rate of 37% (CSI 0.57).' },
  { stat: '0.034', label: 'Calibration error after isotonic calibration, so a “30%” on the board really means about 3 nights in 10.' },
  { stat: '+0.43', label: 'Brier skill over the seasonal fog rate (Brier 0.075). Every split is time-based, and a leakage check blocks any input not known by 3pm.' },
];

const pipelineSteps = [
  { step: '01', name: 'Ingest', detail: 'Hourly airport METAR (Iowa Environmental Mesonet), Open-Meteo weather forecasts and CAMS PM2.5 for 5 Punjab airports. Raw data is versioned with DVC in S3.' },
  { step: '02', name: 'Features', detail: '21 features per airport and night: recent observations, the 12–14h afternoon state, the forecast aggregated over the 20:00–08:59 fog window, and the season. Fog label = lowest night visibility ≤ 200 m.' },
  { step: '03', name: 'Model', detail: 'Logistic regression with imputation, scaling and isotonic calibration, picked by a business-cost score rather than accuracy alone. Two horizons: tonight and tomorrow night. Runs tracked in MLflow.' },
  { step: '04', name: 'Decision', detail: 'Each motorway section takes the worst airport along it. HOLD when fog chance × PKR 59,500 (a truck stuck in a closure) is more than PKR 17,000 (holding it), a break-even of about 29%.' },
  { step: '05', name: 'Serve', detail: 'FastAPI serves forecasts, a trip planner and a replay scorecard. Prefect runs ingest hourly, the forecast at 3pm and feedback each morning.' },
  { step: '06', name: 'Monitor & retrain', detail: 'Prometheus and Grafana track live skill, drift and data freshness. The model retrains when live skill drops or data ages, and a new model is promoted only if it is no worse on a holdout.' },
];

const archNodes = [
  'METAR + Open-Meteo',
  'DVC on S3',
  'Prefect flows',
  'Calibrated model',
  'FastAPI',
  'nginx + HTTPS',
  'Dispatcher console',
];

const devops = [
  { title: 'AWS deployment', body: 'EC2 (Ubuntu, Mumbai) behind an Elastic IP and a DuckDNS domain with Let’s Encrypt HTTPS. nginx serves the console, proxies the API and Grafana, and blocks admin and metrics routes.' },
  { title: 'Cross-account S3', body: 'The data bucket lives in a teammate’s AWS account. The VM reads it through an IAM instance role plus a bucket policy, so no access keys sit on the server.' },
  { title: 'Continuous integration', body: 'GitHub Actions runs on every pull request and push to main: ruff lint and the pytest suite, CodeQL code scanning, gitleaks secret scanning, pip-audit and dependency review. A daily job versions the raw data to S3 with DVC.' },
  { title: 'Continuous deployment', body: 'A push to the deploy branch triggers GitHub Actions, which assumes an AWS role through OIDC and runs the deploy script on the VM with SSM Run Command. No SSH keys or AWS secrets live in GitHub.' },
  { title: 'Observability', body: 'Prometheus scrapes the API every 30 s with 10 alert rules; Grafana runs in Docker with a 20-panel dashboard covering requests, forecasts, model quality and business value.' },
];

const formulas = [
  {
    title: 'Hold cost (per truck)',
    code: `6 h delay × PKR 2,500 + PKR 2,000
= PKR 17,000`,
  },
  {
    title: 'Stuck-in-fog cost (per truck)',
    code: `10 h × 2,500 + 10 × 2.5 L × 340
+ 2,000 + 9,000 late fee
+ 15,000 expected accident cost
= PKR 59,500`,
  },
  {
    title: 'Decision rule',
    code: `if p_fog × 59,500 > 17,000:
    HOLD   # p_fog > 0.286
else:
    SEND`,
  },
];

const screens = [
  {
    src: '/images/rastaclear/fog-board.jpg',
    alt: 'RastaClear fog board for 11 Dec 2026: 4 of 6 motorway sections on HOLD, highest fog chance 72% on M-3 Lahore–Faisalabad, a map of Punjab motorways coloured by advice, and a decision summary table.',
    caption: 'Fog board, night of 11 Dec 2026. Dense fog was later reported at Faisalabad, Lahore and Sialkot that night.',
  },
  {
    src: '/images/rastaclear/trip-planner.jpg',
    alt: 'RastaClear trip planner: 10 trucks on M-3 Lahore–Faisalabad get a HOLD at 72% fog chance, saving PKR 256,020, with a ready-to-send driver message and an alternative route.',
    caption: 'Trip planner: a dispatcher enters trucks and gets SEND/HOLD, the PKR saving and a driver message.',
  },
  {
    src: '/images/rastaclear/scorecard.jpg',
    alt: 'RastaClear scorecard replaying Nov 2025 – Feb 2026: PKR 4.2M saved (49%), 125 of 193 holds needed, 18 times stuck, 120 nights, with cost per motorway section.',
    caption: 'Scorecard: the advice replayed against what the airports really reported, on nights the model never trained on.',
  },
];

export default function RastaClearPage() {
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
      <section className="py-10 px-8 md:px-[8%] bg-violet-50 border-b border-violet-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
          <div><p className="text-2xl font-extrabold text-violet-700">49%</p><p className="text-xs text-gray-500 mt-1">Fog cost saved, unseen winter</p></div>
          <div><p className="text-2xl font-extrabold text-violet-700">86%</p><p className="text-xs text-gray-500 mt-1">Fog nights caught</p></div>
          <div><p className="text-2xl font-extrabold text-violet-700">6</p><p className="text-xs text-gray-500 mt-1">Motorway sections, 5 airports</p></div>
          <div><p className="text-2xl font-extrabold text-violet-700">Live</p><p className="text-xs text-gray-500 mt-1">AWS EC2 with CI/CD</p></div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
          Every winter, dense fog closes the Punjab motorways (M-2, M-3, M-4, M-5, M-11) overnight.
          Trucks sent out in the evening end up stuck for hours, while trucks held back cost a day of
          delay. Dispatchers make this call around 3pm with no forecast built for it.
        </p>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
          RastaClear forecasts the chance of dense fog tonight and tomorrow night at five airports
          (Lahore, Islamabad, Faisalabad, Multan, Sialkot), maps it onto motorway sections, and turns
          it into a SEND or HOLD answer priced in rupees. It was built as a five-person MLOps team
          project; I built the dispatcher console and took the system to production on AWS.
        </p>
        <div className="bg-violet-50 border-l-4 border-violet-500 px-6 py-4 max-w-3xl rounded-r-lg">
          <p className="text-violet-800 font-semibold text-sm mb-1">Core Business Question</p>
          <p className="text-violet-700 text-sm leading-relaxed">
            &ldquo;At 3pm, should this truck leave tonight on this motorway, or is the fog risk
            worth the cost of holding it?&rdquo;
          </p>
        </div>
        <a
          href={LIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the live RastaClear console (opens in new tab)"
          className="inline-flex items-center gap-2 mt-6 bg-violet-500 hover:bg-violet-600 text-white px-5 py-2 rounded-md text-sm font-semibold transition-colors"
        >
          Open the live console ↗
        </a>
      </section>

      {/* Architecture */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Architecture</h2>
        <div className="flex flex-wrap items-center gap-3 mb-8">
          {archNodes.map((node, i, arr) => (
            <div key={node} className="flex items-center gap-3">
              <div className="bg-white border-2 border-violet-200 rounded-lg px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm">
                {node}
              </div>
              {i < arr.length - 1 && (
                <span className="text-violet-400 font-bold text-lg" aria-hidden="true">→</span>
              )}
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {devops.map(({ title, body }) => (
            <div key={title} className="bg-white border border-gray-200 rounded-lg p-5">
              <h4 className="font-bold text-gray-900 mb-2 text-sm">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ML Pipeline */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">ML Pipeline</h2>
        <div className="space-y-4 max-w-3xl">
          {pipelineSteps.map(({ step, name, detail }) => (
            <div key={step} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-violet-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                {step}
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4 flex-1">
                <p className="font-bold text-gray-900 text-sm mb-1">{name}</p>
                <p className="text-gray-500 text-sm">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cost model */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">From Fog Chance to Rupees</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-2xl">
          The model is scored on money, not only accuracy. Costs come from one config file, so a
          fleet can plug in its own numbers.
        </p>
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl">
          {formulas.map(({ title, code }) => (
            <div key={title} className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-900 px-4 py-2">
                <p className="text-gray-300 text-xs font-semibold">{title}</p>
              </div>
              <pre className="bg-gray-950 text-violet-300 text-xs p-4 overflow-x-auto leading-relaxed font-mono">
                {code}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* Screens */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">The Dispatcher Console</h2>
        <div className="space-y-10 max-w-5xl">
          {screens.map(({ src, alt, caption }) => (
            <div key={src}>
              <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} className="w-full" />
              </div>
              <p className="text-gray-500 text-xs mt-2">{caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Findings */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Key Findings</h2>
        <div className="grid md:grid-cols-2 gap-5 max-w-4xl">
          {findings.map(({ stat, label }) => (
            <div key={stat} className="flex gap-4 items-start bg-violet-50 border border-violet-100 rounded-lg p-5">
              <span className="text-2xl font-extrabold text-violet-600 flex-shrink-0">{stat}</span>
              <p className="text-gray-600 leading-relaxed text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer strip */}
      <section className="py-8 px-8 md:px-[8%] bg-gray-900 flex items-center justify-between flex-wrap gap-4">
        <Link href="/#projects" className="text-gray-400 hover:text-white text-sm transition-colors">
          ← Back to Projects
        </Link>
        <a
          href={LIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-violet-300 hover:text-white text-sm transition-colors"
        >
          rastaclear.duckdns.org ↗
        </a>
      </section>
    </main>
  );
}
