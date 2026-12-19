export type Project = {
  slug: string;
  title: string;
  domain: string;
  description: string;
  stack: string[];
  accentColor: 'emerald' | 'blue' | 'violet' | 'amber';
  badge: string;
  githubUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: 'toolrl-schema-robustness',
    title: 'ToolRL Under Schema Changes — RL for LLM Tool Calling',
    domain: 'Reinforcement Learning · LLMs',
    description:
      'Reproduces ToolRL (GRPO for LLM tool calling) and stress-tests it when tools are renamed, reworded or reformatted. Trained Qwen2.5 with GRPO and SFT on free Kaggle GPUs: RL stays about 9 points ahead of SFT on changed tools, yet every model, even the released 7B, still loses accuracy.',
    stack: ['Python', 'PyTorch', 'GRPO', 'TRL', 'vLLM', 'LoRA', 'Qwen2.5', 'Kaggle'],
    accentColor: 'amber',
    badge: 'RL Research Project',
    githubUrl: 'https://github.com/Laiba-zaheer20/ToolRL-Schema-Robustness',
  },
  {
    slug: 'rastaclear',
    title: 'RastaClear — Fog Dispatch for Punjab Motorways',
    domain: 'MLOps · Cloud Deployment',
    description:
      'RastaClear means “clear road” (rasta is Urdu for road). It forecasts dense fog at 5 Punjab airports and turns it into SEND / HOLD advice per motorway section, priced in PKR. Live on AWS with automated retraining, monitoring and CI/CD. On an unseen winter it would have cut fog costs by 49%.',
    stack: ['Python', 'scikit-learn', 'FastAPI', 'DVC', 'MLflow', 'Prefect', 'AWS', 'Docker', 'Grafana', 'GitHub Actions', 'CI/CD'],
    accentColor: 'violet',
    badge: 'MLOps Project · Live',
    githubUrl: 'https://github.com/MarjanFatima/Weatherly',
  },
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
