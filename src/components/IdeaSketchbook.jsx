import { motion } from 'framer-motion';
import { FiActivity, FiLayout, FiCode, FiSmartphone } from 'react-icons/fi';

const IdeaSketchbook = () => {
  const ideas = [
    {
      id: 1,
      title: 'AI-Powered Code Review Assistant',
      description: 'Real-time code analysis with architectural suggestions',
      category: 'Developer Tools',
      status: 'Concept',
      icon: <FiCode className="text-[#4a9eff]" size={32} />,
      sketch: '/sketches/code-review.png', // Placeholder
      features: [
        'Pattern detection in code',
        'Architecture recommendations',
        'Security vulnerability scanning'
      ]
    },
    {
      id: 2,
      title: 'Local-First Note Taking App',
      description: 'Encrypted, offline-first notes with P2P sync',
      category: 'Productivity',
      status: 'In Progress',
      icon: <FiLayout className="text-[#3d9991]" size={32} />,
      sketch: '/sketches/notes-app.png',
      features: [
        'End-to-end encryption',
        'Markdown support',
        'Peer-to-peer synchronization'
      ]
    },
    {
      id: 3,
      title: 'Micro-Habit Tracker',
      description: 'Focus on tiny habits, compound growth',
      category: 'Health & Wellness',
      status: 'Concept',
      icon: <FiSmartphone className="text-[#d4af37]" size={32} />,
      sketch: '/sketches/habit-tracker.png',
      features: [
        'Minimal daily check-ins',
        'Streak visualization',
        'Psychology-based reminders'
      ]
    },
    {
      id: 4,
      title: 'Developer Portfolio Generator',
      description: 'Generate beautiful portfolios from GitHub data',
      category: 'Developer Tools',
      status: 'Concept',
      icon: <FiActivity className="text-[#8b7fd8]" size={32} />,
      sketch: '/sketches/portfolio-gen.png',
      features: [
        'Auto-import from GitHub',
        'Customizable themes',
        'One-click deployment'
      ]
    }
  ];

  return (
    <section id="ideas" className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#121212] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-grid opacity-20"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <FiActivity className="text-[#d4af37]" />
            <span className="text-sm text-[#b0b0b0]">Future Projects</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Idea Sketchbook
          </h2>
          <p className="text-[#808080] text-lg max-w-2xl mx-auto">
            Rough concepts, architecture drafts, and apps I'm thinking about building. 
            Always building, always iterating.
          </p>
        </motion.div>

        {/* Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ideas.map((idea, index) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="card group"
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs ${
                  idea.status === 'In Progress' 
                    ? 'bg-[#4a9eff]/10 text-[#4a9eff] border border-[#4a9eff]/30'
                    : 'glass text-[#808080]'
                }`}>
                  {idea.status}
                </span>
                <span className="text-xs text-[#808080]">{idea.category}</span>
              </div>

              {/* Icon */}
              <div className="mb-4 p-4 glass rounded-xl inline-block group-hover:shadow-glow-blue transition-all duration-300">
                {idea.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-[#e8e8e8] mb-2 group-hover:text-[#4a9eff] transition-colors">
                {idea.title}
              </h3>
              
              <p className="text-[#b0b0b0] mb-6 leading-relaxed">
                {idea.description}
              </p>

              {/* Sketch Placeholder */}
              <div className="aspect-video bg-[#0a0a0a] rounded-lg border border-[#ffffff14] mb-6 flex items-center justify-center overflow-hidden">
                <div className="text-center p-6">
                  <FiLayout className="text-[#808080] mx-auto mb-2" size={32} />
                  <p className="text-xs text-[#808080]">Concept Sketch</p>
                  <p className="text-xs text-[#808080] mt-1">(Add at: {idea.sketch})</p>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-[#e8e8e8]">Key Features:</h4>
                <ul className="space-y-1">
                  {idea.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#b0b0b0]">
                      <span className="text-[#4a9eff] mt-1">▹</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-[#808080] italic">
            "Ideas are cheap. Execution is everything. But you need ideas to execute."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default IdeaSketchbook;
