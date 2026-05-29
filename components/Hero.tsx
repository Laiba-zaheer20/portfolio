export default function Hero() {
  return (
    <section className="bg-gray-900 min-h-[90vh] flex flex-col justify-center px-8 md:px-[8%]">
      <p className="text-emerald-500 text-xs font-bold tracking-[3px] uppercase mb-6">
        Data Scientist &amp; ML Engineer
      </p>
      <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-none mb-4">
        Laiba Zaheer.
      </h1>
      <p className="text-gray-400 text-xl md:text-2xl font-medium mb-6">
        Turning data into decisions.
      </p>
      <p className="text-gray-500 text-base max-w-lg leading-relaxed mb-10">
        Building intelligent systems from raw data — ML research, data pipelines,
        and BI dashboards that drive real decisions.
      </p>
      <div className="flex gap-4 flex-wrap">
        <a
          href="#projects"
          className="bg-emerald-500 text-white px-8 py-3 rounded-md font-bold text-sm hover:bg-emerald-600 transition-colors"
        >
          View Projects
        </a>
        <a
          href="https://www.linkedin.com/in/laiba-zaheer-9879a51b0/"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-gray-700 text-gray-400 px-8 py-3 rounded-md font-semibold text-sm hover:border-emerald-500 hover:text-emerald-500 transition-colors"
        >
          LinkedIn ↗
        </a>
      </div>
    </section>
  );
}
