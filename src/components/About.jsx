import { motion as Motion } from 'framer-motion';
import { FiArrowUpRight, FiLayers, FiZap, FiServer, FiDollarSign } from 'react-icons/fi';
import hazelnutLogo from '../assets/images/hazelnut.png';
import { profile } from '../data/portfolioData';

const principles = [
  {
    icon: <FiZap className="w-4 h-4" aria-hidden="true" />,
    title: 'Perceived Speed First',
    description:
      'Optimistic UI, isolate-safe parsing, and native SwiftUI platform views so apps feel instant under real-world network conditions.',
  },
  {
    icon: <FiLayers className="w-4 h-4" aria-hidden="true" />,
    title: 'Clean, Maintainable Architecture',
    description:
      'Modular Provider + Repository patterns, code deduplication, and strict separation of state from presentation.',
  },
  {
    icon: <FiServer className="w-4 h-4" aria-hidden="true" />,
    title: 'Full-Lifecycle Ownership',
    description:
      'Beyond frontend polish: Firebase serverless functions, PostgreSQL/Supabase, Docker/Kubernetes, and Play Store/App Store releases.',
  },
  {
    icon: <FiDollarSign className="w-4 h-4" aria-hidden="true" />,
    title: 'Product & Monetization Mindset',
    description:
      'Hands-on experience shipping credit estimation, v2 billing, paywalls, and RevenueCat dynamic pricing that drive real revenue.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 border-t border-white/[0.06] scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="section-kicker mb-3">Engineering Philosophy</p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 tracking-tight">
            Builder mentality, production standards.
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {/* Team Hazelnut Founder Card */}
          <Motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="surface-card-hover p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <img
                  src={hazelnutLogo}
                  alt="Team Hazelnut logo"
                  className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] p-1.5 object-contain"
                />
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">Team Hazelnut</h3>
                  <p className="text-xs font-mono text-zinc-400">Founder · Indie App Studio</p>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                Building focused, privacy-first consumer utilities and real-time social apps from zero to Play Store scale.
              </p>

              <div className="space-y-2 py-3 border-y border-white/[0.06] text-xs font-mono text-zinc-400">
                <div className="flex justify-between">
                  <span>Chat to PDF Converter</span>
                  <span className="text-zinc-200 tabular-nums">7,000+ · 5.0★</span>
                </div>
                <div className="flex justify-between">
                  <span>Feelings</span>
                  <span className="text-zinc-200 tabular-nums">3,000+ · PWA</span>
                </div>
              </div>
            </div>

            <a
              href={profile.socials.teamHazelnut}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-sky-200 transition-colors mt-5"
            >
              <span>Visit Team Hazelnut</span>
              <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Motion.div>

          {/* 2x2 Engineering Principles */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {principles.map((item, index) => (
              <Motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="surface-card p-6"
              >
                <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-sky-300 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-zinc-100 mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
              </Motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
