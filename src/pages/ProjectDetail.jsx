import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion as Motion, MotionConfig } from 'framer-motion';
import {
  FiGithub,
  FiArrowLeft,
  FiArrowUpRight,
  FiCpu,
  FiZap,
  FiLayers,
  FiCheckCircle,
  FiAlertCircle,
} from 'react-icons/fi';
import { projects } from '../data/projects';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center px-6">
        <div className="text-center surface-card p-10 max-w-md w-full">
          <h1 className="text-2xl font-bold text-zinc-100 mb-3">Project Not Found</h1>
          <p className="text-sm text-zinc-400 mb-6">
            The case study you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090b] text-zinc-100">
        {/* Sticky Top Bar */}
        <header className="fixed top-0 inset-x-0 z-50 glass-strong">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="flex items-center gap-3">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-xs font-mono text-zinc-200 hover:bg-white/[0.08] transition-colors"
                >
                  <FiGithub className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Code</span>
                </a>
              )}
              {project.liveLink && project.liveLink !== '#' && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-950 text-xs font-medium hover:bg-white transition-colors"
                >
                  <span>{project.liveLabel || 'Live Demo'}</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </header>

        <main className="pt-28 pb-24 px-6">
          <div className="max-w-5xl mx-auto">
            {/* Hero Header */}
            <div className="grid md:grid-cols-2 gap-10 items-center pb-14 border-b border-white/[0.08]">
              <Motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p className="section-kicker mb-3">
                  {project.category || project.subtitle}
                </p>
                <h1 className="text-4xl md:text-5xl font-bold text-zinc-50 tracking-tight mb-4">
                  {project.title}
                </h1>
                <p className="text-base md:text-lg text-zinc-400 leading-relaxed mb-7">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.liveLink && project.liveLink !== '#' && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-colors"
                    >
                      <span>{project.liveLabel || 'Live Demo'}</span>
                      <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.1] text-zinc-200 font-medium text-sm hover:bg-white/[0.08] transition-colors"
                    >
                      <FiGithub className="w-4 h-4" aria-hidden="true" />
                      <span>View Source</span>
                    </a>
                  )}
                </div>
              </Motion.div>

              <Motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="surface-card p-6 flex items-center justify-center bg-zinc-950/70"
              >
                <img
                  src={project.image}
                  alt={`${project.title} visual preview`}
                  className="max-h-72 w-auto object-contain rounded-xl"
                />
              </Motion.div>
            </div>

            {/* Key Metrics */}
            {project.keyInsights && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-10 border-b border-white/[0.08]">
                {project.keyInsights.map((insight) => (
                  <div key={insight.description} className="surface-card px-5 py-4">
                    <div className="text-xl md:text-2xl font-bold text-zinc-100 font-mono tabular-nums">
                      {insight.metric}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">{insight.description}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Case Study Body */}
            <div className="grid lg:grid-cols-3 gap-10 pt-12">
              <div className="lg:col-span-2 space-y-14">
                {/* Problem & Solution */}
                <section className="space-y-6 pb-12 border-b border-white/[0.06]">
                  <h2 className="text-2xl font-bold text-zinc-100 flex items-center gap-2.5">
                    <FiLayers className="w-5 h-5 text-sky-400" aria-hidden="true" />
                    <span>Problem &amp; Solution</span>
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="surface-card p-6 border-l-2 border-l-rose-400/60">
                      <h3 className="text-sm font-mono uppercase tracking-wider text-rose-300 flex items-center gap-2 mb-3">
                        <FiAlertCircle className="w-4 h-4" aria-hidden="true" />
                        <span>The Problem</span>
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="surface-card p-6 border-l-2 border-l-emerald-400/60">
                      <h3 className="text-sm font-mono uppercase tracking-wider text-emerald-300 flex items-center gap-2 mb-3">
                        <FiCheckCircle className="w-4 h-4" aria-hidden="true" />
                        <span>The Solution</span>
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">{project.solution}</p>
                    </div>
                  </div>
                </section>

                {/* System Design */}
                {project.systemDesign && (
                  <section className="space-y-6 pb-12 border-b border-white/[0.06]">
                    <h2 className="text-2xl font-bold text-zinc-100 flex items-center gap-2.5">
                      <FiCpu className="w-5 h-5 text-sky-400" aria-hidden="true" />
                      <span>System Design &amp; Architecture</span>
                    </h2>

                    <div className="surface-card p-6">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-sky-300 mb-2">
                        Architectural Approach
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {project.systemDesign.approach}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="surface-card p-6">
                        <h3 className="text-sm font-semibold text-zinc-100 mb-4">Key Decisions</h3>
                        <ul className="space-y-3">
                          {project.systemDesign.keyDecisions.map((decision, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                              <span className="text-sky-400 mt-1 shrink-0 text-xs" aria-hidden="true">▸</span>
                              <span>{decision}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="surface-card p-6">
                        <h3 className="text-sm font-semibold text-zinc-100 mb-4">Challenges Solved</h3>
                        <ul className="space-y-3">
                          {project.systemDesign.challenges.map((challenge, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                              <span className="text-amber-400 mt-1 shrink-0 text-xs" aria-hidden="true">▸</span>
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {project.architecture?.components && (
                      <div className="surface-card p-6">
                        <h3 className="text-sm font-semibold text-zinc-100 mb-4">
                          Architecture Components
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {project.architecture.components.map((component, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2.5 text-xs font-mono text-zinc-300 bg-white/[0.03] border border-white/[0.05] rounded-lg p-3"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1 shrink-0" aria-hidden="true" />
                              <span>{component}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {/* Future Improvements */}
                {project.improvements && (
                  <section className="space-y-5 pb-12 border-b border-white/[0.06]">
                    <h2 className="text-2xl font-bold text-zinc-100 flex items-center gap-2.5">
                      <FiZap className="w-5 h-5 text-sky-400" aria-hidden="true" />
                      <span>Next Iterations</span>
                    </h2>
                    <ul className="space-y-3">
                      {project.improvements.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                          <span className="font-mono text-zinc-500 shrink-0">0{i + 1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Outcome */}
                <section className="surface-card p-6 border-l-2 border-l-sky-400/70">
                  <h2 className="text-sm font-mono uppercase tracking-wider text-sky-300 mb-2">
                    Outcome &amp; Impact
                  </h2>
                  <p className="text-base text-zinc-200 leading-relaxed">{project.outcome}</p>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="space-y-6 lg:sticky lg:top-24 h-fit">
                <div className="surface-card p-6">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-zinc-200 border border-white/[0.07]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.designDecisions && (
                  <div className="surface-card p-6">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4">
                      Product &amp; UX Decisions
                    </h3>
                    <ul className="space-y-3">
                      {project.designDecisions.map((decision, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                          <span className="w-1 h-1 rounded-full bg-sky-400 mt-2 shrink-0" aria-hidden="true" />
                          <span>{decision}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
};

export default ProjectDetail;
