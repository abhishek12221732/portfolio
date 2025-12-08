import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiAward, FiCode, FiHeart, FiTrendingUp, FiUsers, FiZap, FiStar, FiTarget } from 'react-icons/fi';

const Timeline = () => {
  const [expandedItem, setExpandedItem] = useState(null);

  const milestones = [
    {
      id: 1,
      year: '2025',
      month: 'Nov',
      title: 'Feelings App Published',
      subtitle: 'Play Store Deployment',
      description: 'Shipped a 30+ feature, production-grade real-time app with offline-first design. Not "launched an app," but operated a live system.',
      icon: <FiHeart className="text-[#8b7fd8]" />,
      category: 'Project',
      color: '#8b7fd8',
      glow: true,
      details: [
        'Play Store deployment with 30+ features',
        'Crashlytics, analytics, real users',
        'Offline-first real-time architecture',
        'Production-grade system operation'
      ]
    },
    {
      id: 2,
      year: '2025',
      month: 'Mid',
      title: 'Cumin Dashboard - Full Stack Expansion',
      subtitle: 'Multi-User RBAC Platform',
      description: 'Built a multi-user RBAC platform with backend APIs, PostgreSQL, and production deployment. System-level thinking, not just UI.',
      icon: <FiUsers className="text-[#3d9991]" />,
      category: 'Project',
      color: '#3d9991',
      details: [
        'Multi-user RBAC system',
        'Backend APIs with PostgreSQL',
        'Production deployment',
        'System architecture design'
      ]
    },
    {
      id: 3,
      year: '2025',
      month: 'Feb',
      title: 'BharatTech 2.0 Recognition',
      subtitle: 'Best Startup Ready Project',
      description: 'External validation of startup instincts. Commercial viability recognized. Our project was not just a toy.',
      icon: <FiAward className="text-[#d4af37]" />,
      category: 'Achievement',
      color: '#d4af37',
      glow: true,
      details: [
        'Best Startup Ready Project award',
        'Commercial viability recognized',
        'Real product validation'
      ]
    },
    {
      id: 4,
      year: '2025',
      month: 'Jan',
      title: 'Founded Team Hazelnut + Starting Feelings',
      subtitle: 'Founder + Engineer Mode Activated',
      description: 'Stopped building only for judges. Started building for users. Took ownership of architecture, security, release pipeline, and product decisions.',
      icon: <FiStar className="text-[#4a9eff]" />,
      category: 'Milestone',
      color: '#4a9eff',
      glow: true,
      details: [
        'Founded Team Hazelnut',
        'Started Feelings as a real product',
        'Owned architecture & security',
        'Managed release pipeline & product decisions'
      ]
    },
    {
      id: 5,
      year: '2024',
      month: 'Sep-Nov',
      title: 'Hackathon Gauntlet',
      subtitle: 'Competitive Phase',
      description: 'Shifted from participant → leader. Cod-A-FestX 2.0 (2nd Runner-Up), HackCBS 7.0 (Team Lead). Growth narrative, not just attendance.',
      icon: <FiTrendingUp className="text-[#d4af37]" />,
      category: 'Achievement',
      color: '#d4af37',
      details: [
        'Cod-A-FestX 2.0 – 2nd Runner-Up',
        'HackCBS 7.0 – Team Lead',
        'Increased responsibility',
        'Leadership development'
      ]
    },
    {
      id: 6,
      year: '2024',
      month: 'Sep',
      title: 'LawAware + Microsoft Codestorm Breakthrough',
      subtitle: '1st Runner-Up – 100+ Teams Beaten',
      description: 'Built LawAware (React + Node + AI). 1st Runner-Up at Microsoft Codestorm Hackathon. Proved I\'m not just a classroom dev. First public validation.',
      icon: <FiAward className="text-[#4a9eff]" />,
      category: 'Achievement',
      color: '#4a9eff',
      glow: true,
      details: [
        'Built LawAware with React + Node + AI',
        '1st Runner-Up – Microsoft Codestorm',
        '100+ teams beaten',
        '40% higher engagement, 60% faster access'
      ]
    },
    {
      id: 7,
      year: '2024',
      month: 'Oct',
      title: 'Started Learning Flutter',
      subtitle: 'Mobile Development Journey',
      description: 'Built a habit tracker app for learning Flutter. Fell in love with widget-based architecture and hot reload.',
      icon: <FiCode className="text-[#4a9eff]" />,
      category: 'Learning',
      color: '#4a9eff',
      details: [
        'Learned Flutter framework',
        'Built habit tracker app',
        'Widget-based architecture',
        'Mobile development foundations'
      ]
    },
    {
      id: 8,
      year: '2024',
      month: 'Aug',
      title: 'DSA Training',
      subtitle: 'Skill Acceleration Phase',
      description: 'Formalized foundations in algorithms and systems thinking. Interview readiness and problem-solving mastery.',
      icon: <FiTarget className="text-[#3d9991]" />,
      category: 'Learning',
      color: '#3d9991',
      details: [
        'Algorithms & data structures',
        'Systems thinking',
        'Interview preparation',
        'Problem-solving fundamentals'
      ]
    },
    {
      id: 9,
      year: '2022',
      title: 'Entered CSE',
      subtitle: 'Foundation Phase',
      description: 'Joined B.Tech CSE. First exposure to programming and software systems. Year Zero of the journey.',
      icon: <FiCode className="text-[#808080]" />,
      category: 'Milestone',
      color: '#808080',
      details: [
        'Started B.Tech CSE',
        'First programming exposure',
        'Software systems introduction',
        'Foundation building'
      ]
    }
  ];

  const categories = ['All', 'Achievement', 'Project', 'Learning', 'Milestone'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredMilestones = selectedCategory === 'All'
    ? milestones
    : milestones.filter(m => m.category === selectedCategory);

  return (
    <section id="timeline" className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#121212] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-grid opacity-20"></div>
      
      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Growth Timeline
          </h2>
          <p className="text-[#808080] text-lg max-w-2xl mx-auto mb-8">
            Milestones, projects, and learning moments. Consistency and grit, not overnight success.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  selectedCategory === category
                    ? 'glass-strong text-[#4a9eff] border border-[#4a9eff]/30'
                    : 'glass text-[#808080] hover:text-[#b0b0b0]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#4a9eff]/50 via-[#3d9991]/50 to-transparent"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {filteredMilestones.map((milestone, index) => (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className={`w-4 h-4 rounded-full border-4 border-[#0a0a0a] ${milestone.glow ? 'shadow-glow' : ''}`}
                    style={{ 
                      backgroundColor: milestone.color,
                      boxShadow: milestone.glow ? `0 0 20px ${milestone.color}80` : 'none'
                    }}
                  ></motion.div>
                </div>

                {/* Content Card */}
                <div className={`ml-20 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    onClick={() => setExpandedItem(expandedItem === milestone.id ? null : milestone.id)}
                    className="card cursor-pointer group"
                  >
                    {/* Year Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full text-xs text-[#4a9eff] mb-3">
                      {milestone.month ? `${milestone.month} ${milestone.year}` : milestone.year}
                    </div>

                    {/* Icon & Title */}
                    <div className="flex items-start gap-4 mb-3">
                      <div 
                        className="p-3 glass rounded-lg group-hover:shadow-glow-blue transition-all duration-300"
                        style={{ boxShadow: expandedItem === milestone.id ? `0 0 20px ${milestone.color}40` : 'none' }}
                      >
                        {milestone.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-[#e8e8e8] group-hover:text-[#4a9eff] transition-colors">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-[#808080]">{milestone.subtitle}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-[#b0b0b0] text-sm leading-relaxed mb-3">
                      {milestone.description}
                    </p>

                    {/* Expandable Details */}
                    <motion.div
                      initial={false}
                      animate={{
                        height: expandedItem === milestone.id ? 'auto' : 0,
                        opacity: expandedItem === milestone.id ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 border-t border-[#ffffff14] mt-3">
                        <ul className="space-y-2">
                          {milestone.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-[#b0b0b0]">
                              <span className="text-[#4a9eff] mt-1">▹</span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>

                    {/* Expand Indicator */}
                    <div className="mt-3 text-xs text-[#808080] flex items-center gap-2">
                      <span>{expandedItem === milestone.id ? 'Click to collapse' : 'Click to expand'}</span>
                      <span className={`transform transition-transform ${expandedItem === milestone.id ? 'rotate-180' : ''}`}>
                        ↓
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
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
            "Progress isn't linear. But it's consistent."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
