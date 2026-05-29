const skillGroups = [
  {
    label: 'Languages',
    skills: ['Python', 'SQL'],
  },
  {
    label: 'Machine Learning',
    skills: ['scikit-learn', 'TensorFlow', 'Keras', 'LSTM', 'Random Forest', 'Linear Regression'],
  },
  {
    label: 'Data Engineering',
    skills: ['Apache Airflow', 'PostgreSQL', 'MySQL', 'Docker', 'ETL Pipelines', 'Star Schema'],
  },
  {
    label: 'BI & Analytics',
    skills: ['Power BI', 'Kimball DWH', 'Data Modeling'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-8 md:px-[8%] bg-gray-50">
      <p className="text-emerald-500 text-xs font-bold tracking-[3px] uppercase mb-2">
        Technical Skills
      </p>
      <h2 className="text-3xl font-bold text-gray-900 mb-10">What I Work With</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
              {group.label}
            </h4>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
