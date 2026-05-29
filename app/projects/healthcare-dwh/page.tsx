import { notFound } from 'next/navigation';
import ProjectHeader from '@/components/ProjectHeader';
import { getProjectBySlug } from '@/lib/projects';

const project = getProjectBySlug('healthcare-dwh');
if (!project) notFound();

const kpis = [
  { name: 'Total Active Patients', formula: 'COUNT(patient_id) WHERE voided = 0', unit: 'Count', freq: 'Monthly' },
  { name: 'Program Enrollment Split', formula: 'COUNT per program_id', unit: 'Count / %', freq: 'Monthly' },
  { name: 'Encounter Volume', formula: 'COUNT(encounter_id) per month', unit: 'Count', freq: 'Monthly' },
  { name: 'Return Visit Rate', formula: 'COUNT(RETURN) / COUNT(ALL encounters)', unit: '%', freq: 'Monthly' },
  { name: 'Adult vs Pediatric Split', formula: 'Encounters grouped by encounter_type', unit: '%', freq: 'Monthly' },
  { name: 'Observation Load per Patient', formula: 'COUNT(obs_id) / COUNT(DISTINCT person_id)', unit: 'Avg count', freq: 'Monthly' },
  { name: 'Co-enrollment Rate', formula: 'Patients in >1 program / total enrolled', unit: '%', freq: 'Monthly' },
];

const findings = [
  'Return visit rate threshold aligns with WHO HIV treatment retention benchmarks (>75% = green, 60–75% = amber, <60% = red).',
  'HIV/TB co-enrollment is clinically significant — co-infected patients represent a leading cause of mortality in resource-limited settings.',
  'Weekday encounter volumes are substantially higher than weekends, reflecting structured clinic operating hours.',
  'Dashboard intentionally uses plain labels and visual indicators over raw numbers to serve clinical staff with low-to-medium technical literacy.',
];

const pipelineSteps = [
  { step: '01', name: 'Source', detail: 'MySQL 8 — OpenMRS database (60+ tables, HIV/TB clinic data)' },
  { step: '02', name: 'DAG 1: Extract', detail: 'extract_openmrs_to_staging — full load from MySQL to PostgreSQL staging schema' },
  { step: '03', name: 'DAG 2: Transform', detail: 'staging_to_dwh_transform — cleans, joins, and loads into Kimball star schema' },
  { step: '04', name: 'DWH', detail: 'PostgreSQL — star schema with fact_encounters + dim_patient, dim_date, dim_program, dim_encounter_type' },
  { step: '05', name: 'BI Layer', detail: 'Power BI — semantic model connected to DWH, 7 KPI visuals with RAG thresholds' },
];

const archNodes = [
  'MySQL 8 (OpenMRS)',
  'Apache Airflow',
  'PostgreSQL Staging',
  'Star Schema DWH',
  'Power BI',
];

export default function HealthcareDwhPage() {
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
          The HIV/TB clinic operates using OpenMRS and generates thousands of clinical observations,
          patient encounters, and program enrollments daily. However, clinic management had no consolidated
          view of patient progression, visit volumes, or demographic patterns — decisions around staffing,
          drug procurement, and resource allocation were made without data-backed insight.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-500 px-6 py-4 max-w-3xl rounded-r-lg">
          <p className="text-blue-800 font-semibold text-sm mb-1">Core Business Question</p>
          <p className="text-blue-700 text-sm leading-relaxed">
            &ldquo;How effectively is the clinic serving its HIV and TB patient population, and what patterns
            emerge across patient demographics, visit types, and clinical observations over time?&rdquo;
          </p>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Architecture</h2>
        <div className="flex flex-wrap items-center gap-3 mb-8">
          {archNodes.map((node, i, arr) => (
            <div key={node} className="flex items-center gap-3">
              <div className="bg-white border-2 border-blue-200 rounded-lg px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm">
                {node}
              </div>
              {i < arr.length - 1 && (
                <span className="text-blue-400 font-bold text-lg" aria-hidden="true">→</span>
              )}
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h4 className="font-bold text-gray-900 mb-2 text-sm">Deployment</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              On-premises using Docker. All services (MySQL, PostgreSQL, Airflow) run in containers,
              replicating a production on-prem architecture without cloud costs.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h4 className="font-bold text-gray-900 mb-2 text-sm">Data Model</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Kimball star schema — optimises for BI query performance. Fact table: encounters.
              Dimensions: patient, date, program, encounter type.
            </p>
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Airflow Pipeline</h2>
        <div className="space-y-4 max-w-3xl">
          {pipelineSteps.map(({ step, name, detail }) => (
            <div key={step} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                {step}
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex-1">
                <p className="font-bold text-gray-900 text-sm mb-1">{name}</p>
                <p className="text-gray-500 text-sm">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* KPIs */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">KPIs &amp; Dashboard</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse bg-white rounded-lg overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="px-5 py-3 text-left font-semibold">KPI</th>
                <th className="px-5 py-3 text-left font-semibold">Formula</th>
                <th className="px-5 py-3 text-left font-semibold">Unit</th>
                <th className="px-5 py-3 text-left font-semibold">Frequency</th>
              </tr>
            </thead>
            <tbody>
              {kpis.map(({ name, formula, unit, freq }) => (
                <tr key={name} className="border-b border-gray-100 last:border-0">
                  <td className="px-5 py-3 font-medium text-gray-900 whitespace-nowrap">{name}</td>
                  <td className="px-5 py-3 text-gray-500 font-mono text-xs">{formula}</td>
                  <td className="px-5 py-3 text-gray-500">{unit}</td>
                  <td className="px-5 py-3 text-gray-500">{freq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-500 text-xs mt-3">
          RAG thresholds follow WHO HIV treatment retention benchmarks: &gt;75% = green,
          60–75% = amber, &lt;60% = red.
        </p>
      </section>

      {/* Key Findings */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Key Findings</h2>
        <ul className="space-y-4 max-w-3xl">
          {findings.map((finding, i) => (
            <li key={i} className="flex gap-4 items-start">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-gray-600 leading-relaxed text-sm">{finding}</p>
            </li>
          ))}
        </ul>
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
