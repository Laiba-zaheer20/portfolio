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
  { stat: '99.96%', label: 'Follow-up visit rate — far above the WHO 70% benchmark, confirming treatment continuity across the clinic.' },
  { stat: '79%', label: 'HIV Program dominates enrollment (vs 21% TB). Operations managers can now allocate ART drug stock with data.' },
  { stat: '360', label: 'Average observations per patient. Adults aged 40–59 carry 50.69% of the total 3.8M observation load.' },
  { stat: '10×', label: 'Visit volume grew from 6,064 in February to 75,968 in May 2006 — previously invisible to management.' },
];

const pipelineSteps = [
  { step: '01', name: 'Source', detail: 'MySQL 8 — OpenMRS database (60+ tables, ~113 MB, 470K+ observation rows)' },
  { step: '02', name: 'DAG 1: Extract', detail: 'extract_openmrs_to_staging — one PythonOperator per table, reads MySQL via MySqlHook, writes to PostgreSQL staging schema. Idempotent: truncates before each load.' },
  { step: '03', name: 'DAG 2: Transform', detail: 'staging_to_dwh_transform — applies cleaning rules (voided filter, NULL handling, age group derivation), loads Kimball star schema via PostgresHook.' },
  { step: '04', name: 'DWH', detail: 'PostgreSQL — 3 fact tables (fact_encounter, fact_obs, fact_program_enrollment) + 6 dimension tables. Surrogate keys via SERIAL.' },
  { step: '05', name: 'BI Layer', detail: 'Power BI Desktop — semantic model on star schema, 7 KPI visuals, RAG thresholds, slicers for Program Name and Cohort.' },
];

const archNodes = [
  'MySQL 8 (OpenMRS)',
  'Apache Airflow',
  'PostgreSQL Staging',
  'Star Schema DWH',
  'Power BI',
];

const sqlQueries = [
  {
    title: 'Age group derivation (dim_patient)',
    code: `CASE
  WHEN EXTRACT(YEAR FROM AGE(birthdate)) < 15
    THEN 'Pediatric'
  ELSE 'Adult'
END AS age_group`,
  },
  {
    title: 'Visit category derivation (fact_encounter)',
    code: `CASE
  WHEN encounter_type_name ILIKE '%INITIAL%'
    THEN 'Initial'
  WHEN encounter_type_name ILIKE '%RETURN%'
    THEN 'Return'
  ELSE 'Other'
END AS visit_category`,
  },
  {
    title: 'Return Visit Rate validation',
    code: `SELECT
  COUNT(*) FILTER (WHERE is_return = 1)::float
    / COUNT(*) AS return_visit_rate
FROM fact_encounter;
-- Result: 228960 / 229056 = 99.96%`,
  },
  {
    title: 'Observation load per patient',
    code: `SELECT
  COUNT(obs_count)::float
    / COUNT(DISTINCT patient_key) AS avg_obs_per_patient
FROM fact_obs;
-- Result: 3,804,584 / 10,566 = 360`,
  },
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

      {/* Summary strip */}
      <section className="py-10 px-8 md:px-[8%] bg-blue-50 border-b border-blue-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
          <div><p className="text-2xl font-extrabold text-blue-700">10.6K</p><p className="text-xs text-gray-500 mt-1">Active patients</p></div>
          <div><p className="text-2xl font-extrabold text-blue-700">99.96%</p><p className="text-xs text-gray-500 mt-1">Follow-up visit rate</p></div>
          <div><p className="text-2xl font-extrabold text-blue-700">3.8M</p><p className="text-xs text-gray-500 mt-1">Observations loaded</p></div>
          <div><p className="text-2xl font-extrabold text-blue-700">2 DAGs</p><p className="text-xs text-gray-500 mt-1">Airflow pipeline</p></div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
          The HIV/TB clinic operates using OpenMRS — an open-source EMR system with 60+ MySQL tables
          and ~470K clinical observations. Clinic management had no consolidated view of patient
          progression, visit volumes, or demographic patterns. Decisions on staffing, drug procurement,
          and resource allocation were made without any data-backed insight.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-500 px-6 py-4 max-w-3xl rounded-r-lg">
          <p className="text-blue-800 font-semibold text-sm mb-1">Core Business Question</p>
          <p className="text-blue-700 text-sm leading-relaxed">
            &ldquo;Are patients enrolled in HIV/TB programs returning for follow-up visits, and which
            demographic groups have the highest clinical observation load?&rdquo;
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
              On-premises Docker. MySQL 8, PostgreSQL, and Airflow all run in containers —
              replicating a production on-prem setup without cloud costs.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h4 className="font-bold text-gray-900 mb-2 text-sm">Why Kimball Star Schema?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              All source data is structured relational. Kimball gives the simplest query path for
              Power BI — fewer joins, faster aggregations, and cleaner DAX measure definitions.
            </p>
          </div>
        </div>
      </section>

      {/* Star Schema Design */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Star Schema Design</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-2xl">
          Designed on paper first, then implemented in PostgreSQL. 3 fact tables + 6 dimension tables,
          connected via surrogate keys generated with PostgreSQL SERIAL.
        </p>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Hand-drawn sketch</p>
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/healthcare/star-schema-sketch.jpeg"
                alt="Hand-drawn star schema design showing fact tables and dimension tables"
                className="w-full"
              />
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">ERD — implemented schema</p>
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/healthcare/erd-diagram.png"
                alt="ERD diagram showing the full star schema with dim_patient, dim_date, dim_encounter_type, dim_program, dim_concept, dim_location, fact_encounter, fact_obs, fact_program_enrollment"
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* DWH tables */}
        <div className="mt-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Loaded tables in PostgreSQL DWH</p>
          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/healthcare/dwh-tables.png"
              alt="PostgreSQL DWH tables showing 9 tables including fact_obs with 3.4M rows, fact_encounter with 230K rows"
              className="w-full"
            />
          </div>
          <p className="text-xs text-gray-400 mt-2">fact_obs: ~3.4M rows · fact_encounter: ~230K rows · fact_program_enrollment: 31K rows</p>
        </div>
      </section>

      {/* Airflow Pipeline */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Airflow Pipeline</h2>
        <div className="space-y-4 max-w-3xl">
          {pipelineSteps.map(({ step, name, detail }) => (
            <div key={step} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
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

      {/* SQL Queries */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Key Transformation Queries</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-2xl">
          Business logic transformations applied in <code className="bg-gray-100 px-1 rounded text-xs">staging_to_dwh_transform</code> DAG.
        </p>
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl">
          {sqlQueries.map(({ title, code }) => (
            <div key={title} className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-900 px-4 py-2">
                <p className="text-gray-300 text-xs font-semibold">{title}</p>
              </div>
              <pre className="bg-gray-950 text-emerald-400 text-xs p-4 overflow-x-auto leading-relaxed font-mono">
                {code}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* KPIs */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">KPIs &amp; Dashboard</h2>
        <div className="overflow-x-auto mb-10">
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
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Power BI Dashboard — All Programs (Unfiltered)</p>
        <div className="space-y-8">
          <div>
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/healthcare/dashboard-full.jpeg"
                alt="Power BI dashboard (unfiltered) showing KPI cards: 10.6K active patients, 99.96% follow-up rate, 360 avg obs per patient, 31.4K total program enrollments. Charts: Monthly Encounter Volume, Program Enrollment Split (HIV 79.06% vs TB 20.94%), Adult vs Pediatric encounters, Observation Load by Age Group, Gender Split by Program."
                className="w-full"
              />
            </div>
            <p className="text-gray-500 text-xs mt-2">
              Unfiltered view — all programs, all cohorts, all genders. Total program enrollments: 31.4K (HIV 79% · TB 21%).
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Filtered: Gender = Male
              </span>
              <p className="text-gray-500 text-sm">
                Slicing by Male gender reveals 3,600 active male patients with a 99.94% follow-up rate —
                confirming treatment retention is not gender-skewed.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/healthcare/dashboard-filtered.jpeg"
                alt="Power BI dashboard filtered by Male gender showing 3,600 active male patients, 99.94% follow-up rate, 362 avg observations per patient, 10.7K program enrollments"
                className="w-full"
              />
            </div>
          </div>
        </div>
        <p className="text-gray-500 text-xs mt-4">
          RAG thresholds follow WHO HIV treatment retention benchmarks: &gt;75% = green, 60–75% = amber, &lt;60% = red.
        </p>
      </section>

      {/* Key Findings */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Key Findings</h2>
        <div className="grid md:grid-cols-2 gap-5 max-w-4xl">
          {findings.map(({ stat, label }) => (
            <div key={stat} className="flex gap-4 items-start bg-blue-50 border border-blue-100 rounded-lg p-5">
              <span className="text-2xl font-extrabold text-blue-600 flex-shrink-0">{stat}</span>
              <p className="text-gray-600 leading-relaxed text-sm">{label}</p>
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
