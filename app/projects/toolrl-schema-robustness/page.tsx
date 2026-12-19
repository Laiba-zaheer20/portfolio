import Link from 'next/link';
import ProjectHeader from '@/components/ProjectHeader';
import { getProjectBySlug } from '@/lib/projects';

const project = getProjectBySlug('toolrl-schema-robustness')!;

const findings = [
  { stat: '65.2', label: 'Accuracy of the released ToolRL-7B in our evaluation, against 64.7 in the paper, so our test setup reproduces the paper.' },
  { stat: '+9', label: 'Points by which our RL (GRPO) models beat SFT on changed tools. Significant, and it holds in both training seeds.' },
  { stat: '−4.5', label: 'Points lost by the released ToolRL-7B when its tools are changed (65.2 → 60.6, p = 0.0005). Schema changes hurt even a strong RL model.' },
  { stat: '−6.0', label: 'Points SFT loses when look-alike tools are added, the hardest change for every model. Renaming tools barely affects the RL models.' },
];

const pipelineSteps = [
  { step: '01', name: 'Reproduce', detail: 'Ran ToolRL’s evaluation on API-Bank (597 requests, 67 tools) for Qwen2.5 1.5B / 3B / 7B and the released ToolRL-7B, with greedy decoding and exact-match scoring.' },
  { step: '02', name: 'Change the schemas', detail: 'Built a library with 7 meaning-preserving changes: synonym names, opaque names (func_94d96a6e), parameter renames, shuffling, rewording, look-alike tools and a Python-style format. One name map renames the tool list, the history and the correct answer together.' },
  { step: '03', name: 'Train', detail: 'Trained Qwen2.5-1.5B three ways with LoRA: SFT on 400 examples, GRPO with ToolRL’s recipe, and GRPO on randomly changed schemas (ours). GRPO used ToolRL’s own reward, 4 answers per prompt, ~1 epoch per run on a free Kaggle T4.' },
  { step: '04', name: 'Stress-test', detail: 'Asked every model the same 597 questions in 10 tool versions: original, 7 single changes, and all changes with seen and with never-seen words.' },
  { step: '05', name: 'Analyse', detail: 'Paired statistics on every question: McNemar tests, 10,000-sample bootstrap confidence intervals, and difference-in-differences of the accuracy drop, across 2 training seeds.' },
];

const flowNodes = [
  'Tools + request',
  'Qwen2.5 + LoRA',
  '4 answers (vLLM)',
  'ToolRL reward',
  'Group advantage',
  'GRPO update',
];

const exampleOriginal = `ModifyRegistration(
  appointment_id,
  new_appointment_date,
  new_appointment_doctor)`;

const exampleChanged = `def func_d32fdde5(
    appointment_id: str,
    newAppointmentDoctor: str,
    new_appointment_date: str):
  """This API modifies the
  registration of a patient..."""`;

const exampleAnswer = `func_d32fdde5(
  appointment_id="34567890",
  new_appointment_date="2023-03-26",
  newAppointmentDoctor="Dr. Lee")`;

const results = [
  { model: 'SFT', clean: '49.7', changed: '42.6', drop: '−7.0' },
  { model: 'RL: ToolRL recipe', clean: '55.7', changed: '51.5', drop: '−4.2' },
  { model: 'RL: ours (changed schemas)', clean: '54.8', changed: '51.3', drop: '−3.4' },
];

const figures = [
  {
    src: '/images/toolrl/fig2_robustness_drop.svg',
    alt: 'Bar chart of the accuracy drop under each schema change for SFT, the ToolRL recipe and our GRPO variant; look-alike tools cause the largest drop.',
    caption: 'Accuracy drop under each schema change, mean of 2 seeds. Look-alike tools hurt every model most.',
  },
  {
    src: '/images/toolrl/fig1_accuracy_by_perturbation.svg',
    alt: 'Accuracy of each model on the 10 tool versions of API-Bank.',
    caption: 'Accuracy on all 10 tool versions. The RL models stay ahead of SFT on every version.',
  },
  {
    src: '/images/toolrl/fig5_toolrl7b_diagnosis.svg',
    alt: 'Accuracy changes of the released ToolRL-7B and raw Qwen2.5-7B under each schema change.',
    caption: 'The paper’s released ToolRL-7B under each change: Python format, look-alike tools and opaque names hurt most.',
  },
  {
    src: '/images/toolrl/fig4_training_curves.svg',
    alt: 'GRPO training reward curves rising over about 500 steps for both seeds.',
    caption: 'GRPO training reward over ~500 steps: the mean reward rises from about 0 to about 1.6–1.8 (max 4).',
  },
];

export default function ToolRLPage() {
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
      <section className="py-10 px-8 md:px-[8%] bg-amber-50 border-b border-amber-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
          <div><p className="text-2xl font-extrabold text-amber-700">65.2</p><p className="text-xs text-gray-500 mt-1">ToolRL-7B reproduced (paper 64.7)</p></div>
          <div><p className="text-2xl font-extrabold text-amber-700">+9 pts</p><p className="text-xs text-gray-500 mt-1">RL over SFT on changed tools</p></div>
          <div><p className="text-2xl font-extrabold text-amber-700">7</p><p className="text-xs text-gray-500 mt-1">Kinds of schema change</p></div>
          <div><p className="text-2xl font-extrabold text-amber-700">597 × 10</p><p className="text-xs text-gray-500 mt-1">Test questions × tool versions</p></div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
          LLM agents call tools by reading their descriptions, or schemas: a name, a description and
          parameters. ToolRL (NeurIPS 2025) showed that training tool calling with reinforcement
          learning (GRPO) beats supervised fine-tuning. But real tools change: APIs get renamed,
          providers name the same service differently, and agents meet new tools every day.
        </p>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
          This CSE 682 Reinforcement Learning project reproduces ToolRL and then changes how the
          tools are described, never what they do, to see whether RL’s advantage holds. It also
          trains a GRPO variant on randomly changed schemas.
        </p>
        <div className="bg-amber-50 border-l-4 border-amber-500 px-6 py-4 max-w-3xl rounded-r-lg">
          <p className="text-amber-800 font-semibold text-sm mb-1">Research Question</p>
          <p className="text-amber-700 text-sm leading-relaxed">
            &ldquo;Does reinforcement-learned tool calling still pick the right tool and parameters
            when the tool schemas change?&rdquo;
          </p>
        </div>
      </section>

      {/* GRPO flow */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">How GRPO Trains Tool Calling</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-2xl">
          For each prompt the model writes 4 answers. ToolRL’s reward scores format (0 or 1) and
          correctness (−3 to +3); answers above their group’s average become more likely. No critic
          model is needed, which is what made training fit on a 16 GB T4.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {flowNodes.map((node, i, arr) => (
            <div key={node} className="flex items-center gap-3">
              <div className="bg-white border-2 border-amber-200 rounded-lg px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm">
                {node}
              </div>
              {i < arr.length - 1 && (
                <span className="text-amber-500 font-bold text-lg" aria-hidden="true">→</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Approach</h2>
        <div className="space-y-4 max-w-3xl">
          {pipelineSteps.map(({ step, name, detail }) => (
            <div key={step} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-amber-500 text-gray-900 flex items-center justify-center text-xs font-bold flex-shrink-0">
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

      {/* Example */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">One Request, Two Schemas</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-2xl">
          A real API-Bank request: &ldquo;Move appointment 34567890 to March 26th with Dr. Lee.&rdquo;
          The request and values stay the same; only the tool description changes, and the correct
          answer is renamed to match.
        </p>
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl">
          {[
            { title: 'Original schema', code: exampleOriginal },
            { title: 'Changed schema (unseen words, Python style)', code: exampleChanged },
            { title: 'Correct call on the changed schema', code: exampleAnswer },
          ].map(({ title, code }) => (
            <div key={title} className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-900 px-4 py-2">
                <p className="text-gray-300 text-xs font-semibold">{title}</p>
              </div>
              <pre className="bg-gray-950 text-amber-300 text-xs p-4 overflow-x-auto leading-relaxed font-mono">
                {code}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* Results table */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Results</h2>
        <p className="text-gray-500 text-sm mb-6 max-w-2xl">
          API-Bank accuracy (%) of the three Qwen2.5-1.5B models, mean of 2 seeds. &ldquo;Changed&rdquo;
          is the main test: all changes, with words never used in training.
        </p>
        <div className="overflow-x-auto max-w-3xl">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-900 text-gray-200">
              <tr>
                <th className="text-left px-4 py-2 font-semibold">Model</th>
                <th className="text-right px-4 py-2 font-semibold">Original tools</th>
                <th className="text-right px-4 py-2 font-semibold">Changed tools</th>
                <th className="text-right px-4 py-2 font-semibold">Drop</th>
              </tr>
            </thead>
            <tbody>
              {results.map(({ model, clean, changed, drop }) => (
                <tr key={model} className="border-t border-gray-100">
                  <td className="px-4 py-2 text-gray-700">{model}</td>
                  <td className="px-4 py-2 text-right text-gray-700">{clean}</td>
                  <td className="px-4 py-2 text-right text-gray-700">{changed}</td>
                  <td className="px-4 py-2 text-right font-semibold text-gray-900">{drop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-500 text-xs mt-3 max-w-3xl">
          Our GRPO variant has the smallest drop, but its gain over the ToolRL recipe (+0.8 points,
          95% CI −0.8 to +2.3) is not significant: seed-to-seed variation is larger than the effect.
        </p>
      </section>

      {/* Figures */}
      <section className="py-16 px-8 md:px-[8%] bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Figures</h2>
        <div className="space-y-10 max-w-4xl">
          {figures.map(({ src, alt, caption }) => (
            <div key={src}>
              <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} className="w-full" />
              </div>
              <p className="text-gray-500 text-xs mt-2">{caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Findings */}
      <section className="py-16 px-8 md:px-[8%] bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Key Findings</h2>
        <div className="grid md:grid-cols-2 gap-5 max-w-4xl">
          {findings.map(({ stat, label }) => (
            <div key={stat} className="flex gap-4 items-start bg-amber-50 border border-amber-100 rounded-lg p-5">
              <span className="text-2xl font-extrabold text-amber-600 flex-shrink-0">{stat}</span>
              <p className="text-gray-600 leading-relaxed text-sm">{label}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-500 text-sm mt-8 max-w-3xl leading-relaxed">
          Compute: everything ran on free Kaggle T4 GPUs, so GRPO trained for about 1 epoch with LoRA
          instead of the paper’s 15 epochs of full fine-tuning; our 1.5B GRPO scores 55.7 against the
          paper’s 63.2. The reward, data and GRPO settings follow the paper.
        </p>
      </section>

      {/* Footer strip */}
      <section className="py-8 px-8 md:px-[8%] bg-gray-900 flex items-center justify-between flex-wrap gap-4">
        <Link href="/#projects" className="text-gray-400 hover:text-white text-sm transition-colors">
          ← Back to Projects
        </Link>
        <a
          href={project.githubUrl!}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-300 hover:text-white text-sm transition-colors"
        >
          Code, data, report and slides on GitHub ↗
        </a>
      </section>
    </main>
  );
}
