const skillGroups = [
  {
    label: 'Languages',
    skills: ['C#', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    label: 'Backend & Systems',
    skills: ['.NET', 'Node.js', 'REST APIs', 'RabbitMQ', 'Redis', 'JWT', 'Entity Framework', 'Docker'],
  },
  {
    label: 'Data & ML',
    skills: ['scikit-learn', 'TensorFlow', 'LSTM', 'Pandas', 'Apache Airflow', 'PostgreSQL', 'Power BI'],
  },
  {
    label: 'Frontend & Cloud',
    skills: ['React', 'React Native', 'Google Cloud', 'NoSQL', 'Git'],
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
