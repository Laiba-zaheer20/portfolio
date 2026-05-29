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
            I&apos;m a data professional with hands-on experience in machine learning research,
            data warehousing, and business intelligence. My work spans the full data stack —
            from building ETL pipelines with Apache Airflow to training and evaluating deep
            learning models for real-world forecasting tasks.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            I enjoy turning messy, complex datasets into clear, actionable insights. Whether
            it&apos;s comparing LSTM vs Random Forest on traffic sensor data or designing a star
            schema for an HIV/TB clinic, I care about building things that are technically
            rigorous and practically useful.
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
            <span className="inline-flex items-center gap-2 bg-gray-50 text-gray-400 border border-gray-200 px-4 py-2 rounded-md text-sm">
              <span aria-hidden="true">⚙️</span> GitHub (coming soon)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
