
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';
import ProjectsOverview from './ProjectsOverview';
import Contact from './Contact';
import About from './About';
import { Meteors } from "@/components/magicui/meteors";
import Lab from './Lab';

import Timeline from './Timeline';
// import IdeaSketchbook from './IdeaSketchbook';

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Lab', id: 'lab' },
    
    { name: 'Timeline', id: 'timeline' },
    // { name: 'Ideas', id: 'ideas' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation Bar */}
      <Meteors 
        meteorColor="bg-gradient-to-r from-blue-600 to-cyan-600"
        tailColor="bg-gradient-to-r from-purple-600/40 to-transparent"
      />

      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/10"
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <motion.a 
            href="#"
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold gradient-text"
          >
            Abhishek
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                whileHover={{ scale: 1.05, color: '#a855f7' }}
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                {item.name}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-300 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
              {navItems.map((item) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-300 hover:text-cyan-400 py-2 border-b border-white/10"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 px-6 min-h-screen flex items-center overflow-hidden">
        {/* Subtle Background */}
        <div className="absolute inset-0 pattern-dots opacity-5"></div>
        
        {/* Subtle accent elements */}
        <div className="absolute top-1/4 right-10 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-10 w-48 h-48 bg-cyan-600/5 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            {/* Main Content */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="md:col-span-8 space-y-12"
            >
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm uppercase tracking-wider text-gray-500"
                >
                  Full-Stack Developer
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
                  <span className="text-gray-100">I build things</span>
                  <br />
                  <span className="text-gray-100">that </span>
                  <span className="gradient-text">work</span>
                  <span className="text-gray-500">.</span>
                </h1>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed"
                >
                  Abhishek Kumar Yadav — cares about clean code, scalable architecture, 
                  and building software that doesn't break in production.
                </motion.p>
              </div>
              
              {/* Minimal CTA */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-6 items-center"
              >
                <motion.a
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  href="#projects"
                  className="inline-flex items-center gap-2 text-white hover:text-cyan-400 transition-colors group font-medium"
                >
                  <span className="text-lg">View work</span>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">→</span>
                </motion.a>
                
                <span className="text-gray-700">·</span>
                
                <motion.a
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  href="#contact"
                  className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-300 transition-colors font-medium"
                >
                  <span>Get in touch</span>
                </motion.a>
              </motion.div>

              {/* Availability Status */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="pt-12"
              >
                <div className="inline-flex items-center gap-3 px-4 py-2 glass rounded-full text-sm text-gray-500">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Available for opportunities</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Code Snippet Accent - Subtle visual interest */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="md:col-span-4 hidden md:block"
            >
              <div className="glass rounded-lg p-4 border border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <pre className="text-xs text-gray-500 font-mono leading-relaxed">
                  <code>{`const developer = {
  name: "Abhishek",
  focus: ["systems", "impact"],
  approach: "pragmatic",
  
  build() {
    return solutions
      .that.scale()
      .and.last();
  }
};`}</code>
                </pre>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-gray-700"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <About />
      
      {/* Projects Section */}
      <ProjectsOverview />
      
      {/* Lab Section */}
      <Lab />
      
      {/* Thinking Archive */}
      
      
      {/* Timeline */}
      <Timeline />
      
      
      {/* Idea Sketchbook */}
      {/* <IdeaSketchbook /> */}
      
      {/* Contact Section */}
      <Contact />

      {/* Social Links */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="fixed left-4 bottom-4 md:left-6 md:bottom-6 hidden md:flex flex-col gap-3 z-40"
      >
        {[
          { icon: <FiGithub size={24} />, url: "https://github.com/abhishek12221732" },
          { icon: <FiLinkedin size={24} />, url: "https://www.linkedin.com/in/abhishekkumar1732/" },
          { icon: <FiMail size={24} />, url: "#contact" },
        ].map((item, index) => (
          <motion.a
            key={index}
            href={item.url}
            whileHover={{ y: -5, scale: 1.1 }}
            className="text-gray-500 hover:text-cyan-400 transition-colors"
          >
            {item.icon}
          </motion.a>
        ))}
        <div className="h-16 w-px bg-gray-700 mx-auto mt-2"></div>
      </motion.div>
    </div>
  );
};

export default HomePage;
