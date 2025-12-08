import { motion } from 'framer-motion';
import { useState } from 'react';
import {  FiBook, FiClock, FiTag, FiGithub } from 'react-icons/fi';

const ThinkingArchive = () => {
  const thoughts = [
    {
      id: 1,
      title: 'Why Privacy-First Architecture Matters',
      excerpt: 'Most apps treat user data like a resource to extract. But what if we flipped that? Local-first, end-to-end encrypted systems aren\'t just ethical—they\'re technically superior...',
      topic: 'Privacy & Security',
      date: '2025-01-15',
      readTime: '5 min',
      tags: ['privacy', 'architecture', 'encryption']
    },
    {
      id: 2,
      title: 'The Psychology of Good UX',
      excerpt: 'Users don\'t read interfaces—they scan. Every pixel should serve a purpose. Cognitive load isn\'t just a buzzword; it\'s the difference between a tool people love and one they tolerate...',
      topic: 'Product Thinking',
      date: '2025-01-10',
      readTime: '4 min',
      tags: ['ux', 'psychology', 'design']
    },
    {
      id: 3,
      title: 'Systems Thinking vs. Feature Thinking',
      excerpt: 'Adding features is easy. Building systems that scale is hard. Every new feature is technical debt unless it fits the architecture. Think in components, not pages...',
      topic: 'Systems Design',
      date: '2025-01-05',
      readTime: '6 min',
      tags: ['systems', 'architecture', 'scalability']
    },
    {
      id: 4,
      title: 'Why I Chose Flutter for Mobile',
      excerpt: 'React Native is popular. Flutter is better. Hot reload, native performance, and a widget-based architecture that actually makes sense. Here\'s why I switched...',
      topic: 'Technology',
      date: '2024-12-28',
      readTime: '7 min',
      tags: ['flutter', 'mobile', 'development']
    },
    {
      id: 5,
      title: 'The Myth of "Move Fast and Break Things"',
      excerpt: 'Breaking things is expensive. Moving fast without breaking things is a skill. It requires architecture, testing, and discipline. Speed comes from good foundations, not shortcuts...',
      topic: 'Philosophy',
      date: '2024-12-20',
      readTime: '5 min',
      tags: ['philosophy', 'development', 'quality']
    },
    {
      id: 6,
      title: 'Offline-First: The Future of Apps',
      excerpt: 'The internet isn\'t always there. Apps should work regardless. Offline-first architecture isn\'t just for edge cases—it\'s better UX, better performance, and better resilience...',
      topic: 'Architecture',
      date: '2024-12-15',
      readTime: '8 min',
      tags: ['offline-first', 'architecture', 'performance']
    }
  ];

  const [selectedTopic, setSelectedTopic] = useState('All');
  const topics = ['All', 'Privacy & Security', 'Product Thinking', 'Systems Design', 'Technology', 'Philosophy', 'Architecture'];

  const filteredThoughts = selectedTopic === 'All'
    ? thoughts
    : thoughts.filter(thought => thought.topic === selectedTopic);

  return (
    <section id="thoughts" className="relative py-32 px-6 bg-gradient-to-b from-[#121212] to-[#0a0a0a] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-10"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <FiGithub className="text-[#d4af37]" />
            <span className="text-sm text-[#b0b0b0]">Unfiltered Thoughts</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Thinking Archive
          </h2>
          <p className="text-[#808080] text-lg max-w-2xl mx-auto mb-8">
            Not polished blogs. Just Abhishek's brain leaks on tech, design, systems, and whatever rabbit hole I fell into last night.
          </p>

          {/* Topic Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-300 ${
                  selectedTopic === topic
                    ? 'glass-strong text-[#4a9eff] border border-[#4a9eff]/30'
                    : 'glass text-[#808080] hover:text-[#b0b0b0]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Thoughts Grid */}
        <div className="grid gap-6">
          {filteredThoughts.map((thought, index) => (
            <motion.article
              key={thought.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ x: 4 }}
              className="card group cursor-pointer border-l-4 border-l-transparent hover:border-l-[#4a9eff] transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  {/* Topic Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full text-xs text-[#4a9eff] mb-3">
                    <FiBook size={12} />
                    {thought.topic}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-[#e8e8e8] mb-3 group-hover:text-[#4a9eff] transition-colors">
                    {thought.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-[#b0b0b0] leading-relaxed mb-4">
                    {thought.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {thought.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-[#1a1a1a] rounded text-xs text-[#808080]"
                      >
                        <FiTag size={10} />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm text-[#808080]">
                    <span className="flex items-center gap-1">
                      <FiClock size={14} />
                      {thought.readTime}
                    </span>
                    <span>•</span>
                    <span>{new Date(thought.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>

                {/* Read More Arrow */}
                <div className="flex items-center justify-end md:justify-start">
                  <div className="w-10 h-10 glass rounded-full flex items-center justify-center group-hover:bg-[#4a9eff]/10 transition-all">
                    <span className="text-[#4a9eff] group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Placeholder Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-strong rounded-2xl p-8 max-w-2xl mx-auto border border-[#ffffff14]">
            <FiGithub className="text-[#4a9eff] mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-[#e8e8e8] mb-3">
              Full Articles Coming Soon
            </h3>
            <p className="text-[#b0b0b0]">
              These are placeholders. Add your actual writings, notes, and thoughts here. 
              Each entry can expand into a full article or remain as a quick note.
            </p>
          </div>
        </motion.div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-[#808080] italic">
            "Writing is thinking. If you can't write it clearly, you don't understand it yet."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ThinkingArchive;
