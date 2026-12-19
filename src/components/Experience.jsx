import { motion as Motion } from 'framer-motion';
import { FiBriefcase, FiAward } from 'react-icons/fi';
import { experiences, education } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 border-t border-white/[0.06] scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="section-kicker mb-3">Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 tracking-tight">
            Shipping production AI &amp; mobile products.
          </h2>
          <p className="text-zinc-400 mt-3 max-w-2xl text-base leading-relaxed">
            From core cross-platform features and native iOS integrations at Galaxy.ai to founding and monetizing consumer apps at Team Hazelnut.
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="surface-card-hover p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-white/[0.06]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <h3 className="text-xl font-semibold text-zinc-100">
                      {exp.company}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                      {exp.badge}
                    </span>
                  </div>
                  <p className="text-base font-medium text-zinc-200">
                    {exp.role}{' '}
                    <span className="text-zinc-500 font-normal">· {exp.team}</span>
                  </p>
                  {exp.previousRole && (
                    <p className="text-xs font-mono text-zinc-400 mt-1.5">
                      Promoted from {exp.previousRole}
                    </p>
                  )}
                </div>

                <div className="font-mono text-xs text-zinc-400 md:text-right shrink-0">
                  {exp.period}
                </div>
              </div>

              <p className="text-zinc-300 text-sm md:text-base leading-relaxed mt-5 mb-5">
                {exp.summary}
              </p>

              <ul className="space-y-3 mb-6">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                    <span className="text-sky-400 mt-1.5 shrink-0 text-xs" aria-hidden="true">
                      ▸
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Motion.article>
          ))}
        </div>

        {/* Education & Foundation */}
        <div className="mt-10 grid md:grid-cols-2 gap-4">
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="surface-card p-5 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06] text-zinc-300 mt-0.5">
                  {edu.note ? <FiBriefcase className="w-4 h-4" aria-hidden="true" /> : <FiAward className="w-4 h-4" aria-hidden="true" />}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100">{edu.institution}</h3>
                  <p className="text-sm text-zinc-400 mt-0.5">{edu.degree}</p>
                  {edu.note && (
                    <p className="text-xs font-mono text-zinc-500 mt-1.5">{edu.note}</p>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="block font-mono text-xs text-zinc-300">{edu.score}</span>
                <span className="block font-mono text-[11px] text-zinc-500 mt-0.5">{edu.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
