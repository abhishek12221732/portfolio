import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const ProjectsOverview = () => {
  const feelings = projects.find(p => p.id === 'feelings');
  const founder = projects.find(p => p.id === 'founder-dashboard');
  const cumin = projects.find(p => p.id === 'cumin');

  return (
    <section id="projects" className="relative py-32 px-6 bg-gradient-to-b from-[#121212] to-[#0a0a0a] scroll-mt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-10"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Selected Work
          </h2>
          <p className="text-[#808080] text-lg max-w-2xl mx-auto">
            Deep builds that solve real problems. Not toys, not demos — production systems.
          </p>
        </motion.div>

        {/* 12-Column Grid Layout */}
        <div className="grid grid-cols-12 gap-8">
          {/* FEELINGS - Flagship Full Width Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="col-span-12 group"
          >
            <Link to={`/projects/${feelings.id}`}>
              <motion.div 
                whileHover={{ y: -4 }}
                className="p-8 md:p-12 rounded-2xl bg-[#0a0a0a]/50 backdrop-blur-sm hover:bg-[#0a0a0a]/70 transition-all duration-300 min-h-[500px]"
              >
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Left: Desktop UI Mock */}
                  <div className="space-y-6">
                    <div>
                      <span className="text-[#808080] text-sm uppercase tracking-wide">Flagship Project</span>
                      <h3 className="text-4xl md:text-5xl font-bold text-[#e8e8e8] mb-2 leading-[1.2] pb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-500 transition-all">
                        {feelings.title}
                      </h3>
                      <p className="text-lg text-[#4a9eff] mb-4">{feelings.subtitle}</p>
                    </div>

                    <p className="text-[#b0b0b0] text-base leading-relaxed">
                      {feelings.shortDescription}
                    </p>

                    {/* Hard Metrics - Monospace */}
                    <div className="grid grid-cols-3 gap-4">
                      {feelings.keyInsights.map((insight, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ y: -2 }}
                          className="glass p-4 rounded-lg border border-[#ffffff08]"
                        >
                          <div className="font-mono text-2xl font-bold text-[#4a9eff] mb-1">
                            {insight.metric}
                          </div>
                          <div className="text-xs text-[#808080] uppercase tracking-wide">
                            {insight.description}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-3 pt-4">
                      {feelings.ctas.map((cta, idx) => (
                        <motion.button
                          key={idx}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#4a9eff]/10 border border-[#4a9eff]/30 hover:border-[#4a9eff] rounded-lg text-sm text-[#4a9eff] transition-all duration-300"
                        >
                          {cta.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Right: Mobile UI Mock */}
                  <div className="flex justify-center items-center">
                    <motion.div
                      whileHover={{ scale: 1.05, filter: "contrast(1.1) brightness(1.1)" }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <img
                        src={feelings.image}
                        alt={feelings.title}
                        className="w-64 h-auto rounded-2xl shadow-2xl shadow-blue-900/30 border border-[#ffffff08]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#4a9eff]/10 via-transparent to-transparent rounded-2xl"></div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* FOUNDER DASHBOARD - Half Width (Position 2) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="col-span-12 md:col-span-6 group"
          >
            <Link to={`/projects/${founder.id}`}>
              <motion.div
                whileHover={{ y: -4 }}
                className="card flex flex-col overflow-hidden group-hover:border-[#4a9eff]/30 transition-all duration-300 h-full min-h-[500px]"
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden rounded-lg mb-6 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
                  <motion.img
                    whileHover={{ scale: 1.1, filter: "brightness(1.1)" }}
                    transition={{ duration: 0.5 }}
                    src={founder.image}
                    alt={founder.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                </div>
                
                {/* Content */}
                <div className="flex-1 flex flex-col">
                  <span className="text-[#808080] text-xs uppercase tracking-wide mb-2">{founder.category}</span>
                  <h3 className="text-3xl font-bold text-[#e8e8e8] mb-1 group-hover:text-[#4a9eff] transition-colors">
                    {founder.title}
                  </h3>
                  <p className="text-sm text-[#3d9991] mb-4">{founder.subtitle}</p>
                  
                  <p className="text-[#b0b0b0] mb-6 text-sm leading-relaxed">
                    {founder.shortDescription}
                  </p>
                  
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {founder.keyInsights.map((badge, idx) => (
                      <span 
                        key={idx} 
                        className="px-3 py-1.5 glass rounded-full text-xs font-mono text-[#3d9991] border border-[#3d9991]/20"
                      >
                        {badge.metric}: {badge.description}
                      </span>
                    ))}
                  </div>
                  
                  {/* CTAs */}
                  <div className="flex gap-3 mt-auto">
                    {founder.ctas.map((cta, idx) => (
                      <span
                        key={idx}
                        className="text-sm text-[#4a9eff] group-hover:text-[#60b0ff] flex items-center gap-1 transition-colors"
                      >
                        {cta.label} <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* CUMIN DASHBOARD - Half Width (Position 3) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="col-span-12 md:col-span-6 group"
          >
            <Link to={`/projects/${cumin.id}`}>
              <motion.div
                whileHover={{ y: -4 }}
                className="card flex flex-col overflow-hidden group-hover:border-[#4a9eff]/30 transition-all duration-300 h-full min-h-[500px]"
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden rounded-lg mb-6 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
                  <motion.img
                    whileHover={{ scale: 1.1, filter: "brightness(1.1)" }}
                    transition={{ duration: 0.5 }}
                    src={cumin.image}
                    alt={cumin.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                </div>
                
                {/* Content */}
                <div className="flex-1 flex flex-col">
                  <span className="text-[#808080] text-xs uppercase tracking-wide mb-2">{cumin.category}</span>
                  <h3 className="text-3xl font-bold text-[#e8e8e8] mb-1 group-hover:text-[#4a9eff] transition-colors">
                    {cumin.title}
                  </h3>
                  <p className="text-sm text-[#d4af37] mb-4">{cumin.subtitle}</p>
                  
                  <p className="text-[#b0b0b0] mb-6 text-sm leading-relaxed">
                    {cumin.shortDescription}
                  </p>
                  
                  {/* Highlights */}
                  <div className="space-y-2 mb-6">
                    {cumin.keyInsights.map((highlight, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-2 text-xs"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></span>
                        <span className="font-mono text-[#d4af37]">{highlight.metric}</span>
                        <span className="text-[#808080]">— {highlight.description}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* CTAs */}
                  <div className="flex gap-3 mt-auto">
                    {cumin.ctas.map((cta, idx) => (
                      <span
                        key={idx}
                        className="text-sm text-[#4a9eff] group-hover:text-[#60b0ff] flex items-center gap-1 transition-colors"
                      >
                        {cta.label} <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-[#808080] italic">
            Each project includes architecture diagrams, system design decisions, and what I'd improve.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsOverview;