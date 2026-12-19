import { useState } from 'react';
import { motion as Motion, MotionConfig } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiArrowRight,
  FiFileText,
  FiCode,
} from 'react-icons/fi';
import { profile } from '../data/portfolioData';
import Experience from './Experience';
import ProjectsOverview from './ProjectsOverview';
import Skills from './Skills';
import About from './About';
import Contact from './Contact';

const navItems = [
  { name: 'Experience', href: '#experience' },
  { name: 'Work', href: '#projects' },
  { name: 'Stack', href: '#stack' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090b] text-zinc-100 relative">
        {/* Skip Link */}
        <a
          href="#content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-zinc-100 focus:text-zinc-950 focus:font-medium focus:text-sm"
        >
          Skip to main content
        </a>

        {/* Subtle ambient background */}
        <div
          className="pointer-events-none fixed inset-0 bg-subtle-grid opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(56,189,248,0.12),transparent)]"
          aria-hidden="true"
        />

        {/* Header & Primary Navigation */}
        <header className="fixed top-0 inset-x-0 z-50 glass-strong">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <a
              href="#"
              className="font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>{profile.shortName}</span>
              <span className="font-mono text-xs text-zinc-500 hidden lg:inline whitespace-nowrap">
                / {profile.role}
              </span>
            </a>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.08] text-xs font-mono text-zinc-200 hover:bg-white/[0.1] hover:text-white transition-colors"
              >
                <span>Resume</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </nav>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              {isMenuOpen ? (
                <FiX className="w-5 h-5" aria-hidden="true" />
              ) : (
                <FiMenu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>

          {isMenuOpen && (
            <nav
              id="mobile-menu"
              aria-label="Mobile"
              className="md:hidden border-t border-white/[0.06] bg-[#09090b]/95 backdrop-blur-xl px-6 py-4 space-y-2"
            >
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 text-sm text-zinc-300 hover:text-white transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center gap-1.5 pt-2 text-sm font-mono text-sky-300 hover:text-sky-200"
              >
                <span>Resume</span>
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </nav>
          )}
        </header>

        {/* Main Content */}
        <main id="content" tabIndex={-1} className="relative z-10 focus:outline-none">
          {/* Editorial Hero */}
          <section className="pt-32 pb-20 md:pt-40 md:pb-24 px-6">
            <div className="max-w-5xl mx-auto">
              <Motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-7">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-300">
                    SDE-I at Galaxy.ai (Magica AI) · Founder at Team Hazelnut
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.08] max-w-4xl text-balance mb-6">
                  {profile.headline}
                </h1>

                <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl mb-9">
                  {profile.subheadline}
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-10">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-colors"
                  >
                    <span>View Selected Work</span>
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.1] text-zinc-200 font-medium text-sm hover:bg-white/[0.08] hover:text-white transition-colors"
                  >
                    <FiFileText className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                    <span>Resume</span>
                  </a>

                  <div className="flex items-center gap-1.5 sm:ml-2">
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="p-2.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors"
                    >
                      <FiGithub className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="p-2.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors"
                    >
                      <FiLinkedin className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.socials.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LeetCode profile"
                      className="p-2.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors"
                    >
                      <FiCode className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      aria-label="Send email"
                      className="p-2.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors"
                    >
                      <FiMail className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Motion.div>

              {/* Bento Proof-of-Work Strip */}
              <Motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-3"
              >
                {profile.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="surface-card px-5 py-4"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-1">
                      {item.label}
                    </div>
                    <div className="text-lg md:text-xl font-semibold text-zinc-100 tabular-nums">
                      {item.value}
                    </div>
                    <div className="text-xs text-zinc-400 mt-0.5">{item.detail}</div>
                  </div>
                ))}
              </Motion.div>
            </div>
          </section>

          <Experience />
          <ProjectsOverview />
          <Skills />
          <About />
          <Contact />
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/[0.06] py-10 px-6">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
            <div>© {new Date().getFullYear()} {profile.name}</div>
            <div className="flex items-center gap-5">
              <Link to="/lab" className="hover:text-zinc-300 transition-colors">
                Interactive Lab
              </Link>
              <Link to="/timeline" className="hover:text-zinc-300 transition-colors">
                Full Timeline
              </Link>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-300 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
};

export default HomePage;
