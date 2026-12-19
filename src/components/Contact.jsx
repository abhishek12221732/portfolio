import { useState } from 'react';
import { FiMail, FiGithub, FiLinkedin, FiCode, FiFileText, FiCopy, FiCheck, FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../data/portfolioData';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    {
      label: 'GitHub',
      href: profile.socials.github,
      icon: <FiGithub className="w-4 h-4" aria-hidden="true" />,
      handle: '@abhishek12221732',
    },
    {
      label: 'LinkedIn',
      href: profile.socials.linkedin,
      icon: <FiLinkedin className="w-4 h-4" aria-hidden="true" />,
      handle: '/in/abhishekkumar1732',
    },
    {
      label: 'LeetCode',
      href: profile.socials.leetcode,
      icon: <FiCode className="w-4 h-4" aria-hidden="true" />,
      handle: '@abhishek1732',
    },
    {
      label: 'Resume',
      href: profile.resumeUrl,
      icon: <FiFileText className="w-4 h-4" aria-hidden="true" />,
      handle: 'View CV (PDF)',
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 border-t border-white/[0.06] scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="surface-card p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="section-kicker mb-3">Get in Touch</p>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 tracking-tight mb-4">
                Let&apos;s build something ambitious.
              </h2>
              <p className="text-zinc-400 text-base leading-relaxed mb-7">
                Open to high-ownership AI Product Engineer and Full-Stack / Mobile SDE roles where I can ship across the stack — from mobile UI to backend &amp; operations.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-colors"
                >
                  <FiMail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Me</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-zinc-200 text-sm font-mono hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                      <span>{profile.email}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="visually-hidden" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.15] hover:bg-white/[0.05] transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-zinc-300 group-hover:text-sky-300 transition-colors shrink-0">
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-zinc-100">{item.label}</div>
                      <div className="text-xs font-mono text-zinc-400 truncate">{item.handle}</div>
                    </div>
                  </div>
                  <FiArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 transition-colors shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
