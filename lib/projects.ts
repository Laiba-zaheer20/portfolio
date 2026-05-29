export type Project = {
  slug: string;
  title: string;
  domain: string;
  description: string;
  stack: string[];
  accentColor: 'emerald' | 'blue';
  badge: string;
  githubUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: 'traffic-prediction',
    title: 'Traffic Speed Prediction — METR-LA',
    domain: 'Machine Learning · Research',
    description:
      'Comparative study of Linear Regression, Random Forest, and LSTM for traffic speed forecasting on 207 LA highway sensors. RF achieved MAE 1.41 mph — 85% better than baseline.',
    stack: ['Python', 'scikit-learn', 'TensorFlow', 'LSTM', 'Pandas'],
    accentColor: 'emerald',
    badge: 'Research Paper',
    githubUrl: null,
  },
  {
    slug: 'healthcare-dwh',
    title: 'Healthcare DWH — HIV/TB Clinic Analytics',
    domain: 'Data Warehousing · BI Dashboard',
    description:
      'End-to-end data warehouse for an HIV/TB clinic using OpenMRS data — Airflow ETL pipeline, Kimball star schema, and Power BI dashboard for clinical KPIs.',
    stack: ['Apache Airflow', 'PostgreSQL', 'MySQL', 'Power BI', 'Docker'],
    accentColor: 'blue',
    badge: 'Academic Project',
    githubUrl: null,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
