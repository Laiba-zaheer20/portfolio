export default function About() {
  return (
    <section id="about" className="py-20 px-8 md:px-[8%] bg-white">
      <p className="text-emerald-500 text-xs font-bold tracking-[3px] uppercase mb-2">About Me</p>
      <h2 className="text-3xl font-bold text-gray-900 mb-12">Who I Am</h2>
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="flex justify-center md:justify-start">
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-5xl font-bold select-none">
            LZ
          </div>
        </div>
        <div>
          <p className="text-gray-600 leading-relaxed mb-4">
            I&apos;m pursuing an MS in Data Science at IBA, where I build machine learning and data
            engineering projects end to end: RastaClear, an MLOps system that forecasts dense fog
            on Punjab motorways and runs live on AWS with CI/CD and monitoring; a traffic speed
            forecasting study comparing Random Forest and LSTM on 207 LA highway sensors; and a
            healthcare data warehouse with an Airflow ETL pipeline and Power BI dashboards.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Alongside this, I&apos;m a Software Engineer with 4+ years of experience at Contour
            Software, designing and building scalable distributed systems and backend services. My
            work spans REST API design, real-time data synchronisation with RabbitMQ, AI
            integrations using OpenAI APIs, and optimising high-load production systems, reducing
            latency by up to 60%.
          </p>
          <div className="flex gap-3 flex-wrap">
            <a
              href="https://www.linkedin.com/in/laiba-zaheer-9879a51b0/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in new tab)"
              className="inline-flex items-center gap-2 bg-gray-50 text-emerald-600 border border-gray-200 px-4 py-2 rounded-md text-sm font-semibold hover:bg-emerald-50 transition-colors"
            >
              <span aria-hidden="true">🔗</span> LinkedIn
            </a>
            <a
              href="https://github.com/Laiba-zaheer20"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in new tab)"
              className="inline-flex items-center gap-2 bg-gray-50 text-emerald-600 border border-gray-200 px-4 py-2 rounded-md text-sm font-semibold hover:bg-emerald-50 transition-colors"
            >
              <span aria-hidden="true">⚙️</span> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
