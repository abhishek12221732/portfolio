import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiArrowLeft, FiCpu, FiZap, FiLayers, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { useEffect } from 'react';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#e8e8e8] mb-4">Project Not Found</h1>
          <Link to="/" className="btn-primary">
            <FiArrowLeft className="inline mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
          {/* Fixed Header */}
      <div className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="container mx-auto px-6 py-4">
          <Link 
            to="/#projects" 
            className="inline-flex items-center gap-2 text-[#4a9eff] hover:text-[#3d9991] transition-colors font-medium"
          >
            <FiArrowLeft />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>

      {/* Hero Section with Image */}
      <section className="relative pt-24 pb-12 px-6 bg-gradient-to-b from-[#0a0a0a] via-[#121212] to-[#0a0a0a]">
        <div className="absolute inset-0 pattern-grid opacity-10"></div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Project Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text leading-[1.2] pb-2">
                {project.title}
              </h1>
              <p className="text-xl text-[#b0b0b0] mb-8 leading-relaxed">
                {project.shortDescription}
              </p>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                {project.liveLink && project.liveLink !== '#' && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-cyan-500/50 font-medium"
                  >
                    <FiExternalLink />
                    Live Demo
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 glass hover:bg-white/10 text-white rounded-lg flex items-center gap-2 transition-all font-medium"
                  >
                    <FiGithub />
                    View Code
                  </a>
                )}
              </div>
            </motion.div>

            {/* Right: Project Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] w-fit mx-auto">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-h-[650px] object-contain"
                  style={{ display: 'block' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-[#0a0a0a]/30 pointer-events-none"></div>
              </div>
            </motion.div>
          </div>

          {/* Performance Metrics */}
          {project.keyInsights && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
            >
              {project.keyInsights.map((insight, index) => (
                <div
                  key={index}
                  className="glass rounded-xl p-6 text-center hover:border-[#4a9eff]/30 hover:shadow-lg hover:shadow-[#4a9eff]/20 transition-all duration-300 bg-gradient-to-br from-[#1a1a1a]/80 to-[#0a0a0a]/80"
                >
                  <div className="text-3xl font-bold gradient-text mb-2">{insight.metric}</div>
                  <div className="text-sm text-[#a0a0a0] font-medium">{insight.description}</div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-16">
              {/* Problem & Solution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-8 pb-16 border-b border-white/5"
              >
                <h2 className="text-4xl md:text-5xl font-bold gradient-text flex items-center gap-4">
                  <FiLayers size={36} />
                  Problem & Solution
                </h2>
                
                <div className="grid md:grid-cols-2 gap-16">
                  <div className="space-y-5 pl-6 border-l-2 border-red-500/30">
                    <div className="flex items-start gap-4">
                      <FiAlertCircle className="text-red-400 flex-shrink-0 mt-1" size={32} />
                      <h3 className="text-2xl font-bold text-red-400">The Problem</h3>
                    </div>
                    <p className="text-[#c0c0c0] leading-relaxed text-base">{project.problem}</p>
                  </div>
                  
                  <div className="space-y-5 pl-6 border-l-2 border-green-500/30">
                    <div className="flex items-start gap-4">
                      <FiCheckCircle className="text-green-400 flex-shrink-0 mt-1" size={32} />
                      <h3 className="text-2xl font-bold text-green-400">The Solution</h3>
                    </div>
                    <p className="text-[#c0c0c0] leading-relaxed text-base">{project.solution}</p>
                  </div>
                </div>
              </motion.div>

              {/* System Design */}
              {project.systemDesign && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="space-y-8 pb-16 border-b border-white/5"
                >
                  <h2 className="text-4xl md:text-5xl font-bold gradient-text flex items-center gap-4">
                    <FiCpu size={36} />
                    System Design & Architecture
                  </h2>
                  
                  <div className="space-y-10">
                    <div className="pl-6 border-l-2 border-[#4a9eff]/30">
                      <h3 className="text-2xl font-bold text-[#4a9eff] mb-4">Approach</h3>
                      <p className="text-[#c0c0c0] leading-relaxed text-base">
                        {project.systemDesign.approach}
                      </p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-12">
                      <div className="space-y-5">
                        <h4 className="text-xl font-bold text-[#4a9eff] flex items-center gap-3">
                          <span>✓</span>
                          Key Decisions
                        </h4>
                        <ul className="space-y-3">
                          {project.systemDesign.keyDecisions.map((decision, i) => (
                            <li key={i} className="flex items-start gap-3 text-[#b0b0b0] hover:text-[#c0c0c0] transition-colors">
                              <span className="text-[#4a9eff] mt-1.5 text-xs">●</span>
                              <span>{decision}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="space-y-5">
                        <h4 className="text-xl font-bold text-[#d4af37] flex items-center gap-3">
                          <span>⚡</span>
                          Challenges Overcome
                        </h4>
                        <ul className="space-y-3">
                          {project.systemDesign.challenges.map((challenge, i) => (
                            <li key={i} className="flex items-start gap-3 text-[#b0b0b0] hover:text-[#c0c0c0] transition-colors">
                              <span className="text-[#d4af37] mt-1.5 text-xs">●</span>
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Architecture Components */}
                  {project.architecture && (
                    <div className="space-y-6 pt-6">
                      <h3 className="text-2xl font-bold text-[#3d9991]">Architecture Components</h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {project.architecture.components.map((component, i) => (
                          <div key={i} className="flex items-center gap-3 text-[#b0b0b0] hover:text-[#c0c0c0] transition-colors">
                            <div className="w-1.5 h-1.5 bg-gradient-to-br from-[#4a9eff] to-[#3d9991] rounded-full flex-shrink-0"></div>
                            <span className="text-sm">{component}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* What I'd Improve */}
              {project.improvements && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="space-y-8 pb-16 border-b border-white/5"
                >
                  <h2 className="text-4xl md:text-5xl font-bold gradient-text flex items-center gap-4">
                    <FiZap size={36} />
                    Future Improvements
                  </h2>
                  
                  <div className="space-y-6 pl-6 border-l-2 border-[#3d9991]/30">
                    <p className="text-[#808080] italic text-sm">
                      "Honesty + competence = showing what could be better"
                    </p>
                    <div className="space-y-4">
                      {project.improvements.map((improvement, i) => (
                        <div key={i} className="flex items-start gap-4 text-[#b0b0b0] hover:text-[#c0c0c0] transition-colors">
                          <span className="text-[#3d9991] mt-0.5 flex-shrink-0 text-lg">→</span>
                          <span>{improvement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Outcome */}
              {/* Outcome */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6 pl-6 border-l-2 border-cyan-500/30"
              >
                <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Outcome & Impact</h2>
                <p className="text-lg text-[#c0c0c0] leading-relaxed">{project.outcome}</p>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6 sticky top-24">
              {/* Tech Stack */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h3 className="text-2xl font-bold bg-gradient-to-r from-[#4a9eff] to-[#3d9991] bg-clip-text text-transparent">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 text-sm text-[#4a9eff] bg-[#4a9eff]/5 border border-[#4a9eff]/20 rounded-lg hover:bg-[#4a9eff]/10 hover:border-[#4a9eff]/40 transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Design Decisions */}
              {project.designDecisions && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Design Decisions</h3>
                  <div className="space-y-3">
                    {project.designDecisions.map((decision, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-[#b0b0b0]">
                        <span className="text-purple-400 mt-1 text-xs">●</span>
                        <span>{decision}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
