import { motion as Motion } from 'framer-motion';
import { skillGroups } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="stack" className="py-24 px-6 border-t border-white/[0.06] scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="section-kicker mb-3">Technical Stack</p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 tracking-tight">
            End-to-end product engineering.
          </h2>
          <p className="text-zinc-400 mt-3 max-w-2xl text-base leading-relaxed">
            Comfortable owning the full lifecycle — from native iOS/Flutter UI and serverless backends to containerized cloud deployments.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, index) => (
            <Motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="surface-card p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4 pb-3 border-b border-white/[0.06]">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-zinc-200 flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-sky-400/80 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
