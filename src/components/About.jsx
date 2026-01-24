import { motion } from 'framer-motion';
import { FiCode, FiLock, FiLayers, FiTrendingUp } from 'react-icons/fi';
import hazelnutLogo from '../assets/images/hazelnut.png';

const About = () => {
  const philosophies = [
    {
      icon: <FiLayers className="text-[#4a9eff]" size={24} />,
      title: "Systems Thinking",
      description: "I design for scale, not just for now. Every component should serve the whole."
    },
    {
      icon: <FiLock className="text-[#3d9991]" size={24} />,
      title: "Privacy First",
      description: "User data is sacred. End-to-end encryption and local-first architecture aren't optional."
    },
    {
      icon: <FiCode className="text-[#d4af37]" size={24} />,
      title: "Clean Architecture",
      description: "Code should be readable six months from now. Maintainability beats cleverness."
    },
    {
      icon: <FiTrendingUp className="text-[#8b7fd8]" size={24} />,
      title: "Long-term Vision",
      description: "Quick hacks create technical debt. I build foundations that last."
    }
  ];

  return (
    <section id="about" className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#121212] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-20"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text pb-2">
            Building Philosophy
          </h2>
          <p className="text-[#808080] text-lg max-w-2xl mx-auto">
            How I approach software development
          </p>
        </motion.div>

        {/* Philosophy Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="glass-strong rounded-2xl p-8 md:p-12 border border-[#ffffff14]">
            <p className="text-xl md:text-2xl text-[#e8e8e8] leading-relaxed text-center font-light">
              I care about <span className="gradient-text font-semibold">systems that work</span> — 
              not just today, but years from now. Software should be{' '}
              <span className="text-[#4a9eff]">secure</span>,{' '}
              <span className="text-[#3d9991]">maintainable</span>, and{' '}
              <span className="text-[#d4af37]">respectful of users</span>. 
              Every line of code is a decision about the future.
            </p>
          </div>
        </motion.div>

        {/* Team Hazelnut + Core Principles Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-16 items-center">
          {/* Team Hazelnut Card - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="glass-strong rounded-2xl p-8 border border-[#ffffff14] text-center h-full flex flex-col justify-center">
              <div className="flex flex-col items-center gap-3">
                {/* Logo */}
                <img 
                  src={hazelnutLogo} 
                  alt="Team Hazelnut" 
                  className="w-16 h-16 rounded-full glass p-2"
                />
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full">
                  <div className="w-1.5 h-1.5 bg-[#4a9eff] rounded-full animate-pulse"></div>
                  <span className="text-xs text-[#b0b0b0]">Currently Building</span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-xl font-bold gradient-text mb-0.5">Team Hazelnut</h3>
                  <p className="text-sm text-[#b0b0b0]">Co-founder & Developer</p>
                </div>

                {/* Description */}
                <p className="text-sm text-[#808080] italic">
                  "Buildign Software that Matters"
                </p>

                {/* Link */}
                <motion.a
                  href="https://teamhazelnut.github.io/teamhazelnut/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  className="inline-flex items-center gap-2 text-sm text-[#4a9eff] hover:text-[#60b0ff] transition-colors group mt-1"
                >
                  <span>Visit Team Hazelnut</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Core Principles - Right Side (2x2 Grid) */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            {philosophies.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="card group cursor-default p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 glass rounded-lg group-hover:shadow-glow-blue transition-all duration-300 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#e8e8e8] mb-1.5">{item.title}</h3>
                    <p className="text-sm text-[#b0b0b0] leading-relaxed">{item.description}</p>
                  </div>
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
          <p className="text-[#808080] text-lg italic">
            "The best code is the code you don't have to explain."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
