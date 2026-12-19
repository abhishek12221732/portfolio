import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiGithub, FiArrowRight } from 'react-icons/fi';
import { projects } from '../data/projects';

const ProjectsOverview = () => {
  return (
    <section id="projects" className="py-24 px-6 border-t border-white/[0.06] scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <p className="section-kicker mb-3">Selected Work</p>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 tracking-tight">
              Built, shipped, and operated in production.
            </h2>
            <p className="text-zinc-400 mt-3 max-w-2xl text-base leading-relaxed">
              Consumer mobile apps with 10,000+ Play Store installs alongside full-stack SaaS and RBAC platforms.
            </p>
          </div>
          <a
            href="https://github.com/abhishek12221732"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors shrink-0"
          >
            <span>All repositories</span>
            <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="surface-card-hover flex flex-col overflow-hidden group"
            >
              {/* Visual Preview */}
              <Link
                to={`/projects/${project.id}`}
                className="relative h-52 bg-zinc-950/80 border-b border-white/[0.06] overflow-hidden flex items-center justify-center p-6"
              >
                <div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.08),transparent_70%)] pointer-events-none"
                  aria-hidden="true"
                />
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className={`relative z-10 max-h-40 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
                    project.id === 'chat-to-pdf' || project.id === 'feelings'
                      ? 'rounded-2xl shadow-2xl'
                      : 'rounded-lg shadow-xl'
                  }`}
                />
                {project.flagship && (
                  <span className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded-full text-[11px] font-mono bg-zinc-900/90 text-emerald-300 border border-emerald-500/25">
                    Shipped · Production
                  </span>
                )}
              </Link>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      {project.category || project.subtitle}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-100 mb-2">
                    <Link
                      to={`/projects/${project.id}`}
                      className="hover:text-sky-300 transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                    {project.shortDescription}
                  </p>

                  {/* Key Metrics */}
                  {project.keyInsights && (
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {project.keyInsights.slice(0, 3).map((insight) => (
                        <div
                          key={insight.description}
                          className="px-2.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.05] min-w-0"
                        >
                          <div className="font-mono text-xs font-semibold text-zinc-100 tabular-nums truncate">
                            {insight.metric}
                          </div>
                          <div className="text-[11px] leading-tight text-zinc-400 mt-0.5">
                            {insight.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-4 pt-2 border-t border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-sky-200 transition-colors"
                    >
                      <span>Case Study</span>
                      <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-3">
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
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
                          className="inline-flex items-center gap-1 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
                        >
                          <span>{project.liveLabel || 'Live'}</span>
                          <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsOverview;
