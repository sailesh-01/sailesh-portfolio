import React, { useState, useEffect } from 'react';
import { ArrowDown, Terminal, Sparkles, FolderGit2, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const roles = personalInfo.roles;
    const currentRole = roles[roleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }, 40);
    } else {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          timer = setTimeout(() => setIsDeleting(true), 2200);
        }
      }, 90);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const techChips = ['React', 'Node.js', 'Python', 'TypeScript', 'Docker'];

  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-16 flex items-center justify-center relative z-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline, Typewriter & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left relative">
          {/* Soft radial backdrop mask to keep paragraph clearly legible over background lines */}
          <div
            className="absolute -top-12 -left-12 w-full max-w-2xl h-[120%] pointer-events-none -z-10 rounded-full blur-3xl opacity-80"
            style={{
              background: 'radial-gradient(circle at 40% 40%, rgba(10,15,29,0.98) 0%, rgba(10,15,29,0.75) 60%, transparent 100%)'
            }}
          />

          {/* System Status Pill / Top Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 mb-6 backdrop-blur-sm shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            <span className="relative flex h-2 w-2">
              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-slate-200 tracking-wider font-semibold">
              Open to internships
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-3">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber via-slate-100 to-emerald-400">Sailesh S</span>
          </h1>

          {/* Typewriter Subtitle */}
          <div className="h-10 flex items-center mb-6">
            <h2 className="font-mono text-lg sm:text-2xl text-slate-200 font-medium flex items-center">
              <span className="text-cyber mr-2">&gt;</span>
              <span>{displayText}</span>
              <span className="w-2 h-6 bg-neural ml-1 animate-pulse" />
            </h2>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
            Undergraduate in <strong className="text-slate-100 font-semibold">Artificial Intelligence &amp; Data Science</strong> at{' '}
            <span className="text-cyber font-medium">Erode Sengunthar Engineering College</span> (2024–2028).
            Building intelligent software, data pipelines, and scalable full-stack applications.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-cyber text-canvas font-mono font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>Explore Projects</span>
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/80 border border-slate-700 hover:border-neural text-slate-200 hover:text-neural font-mono font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:bg-neural/10"
            >
              <Mail className="w-4 h-4" />
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Tech Stack Chips Row */}
          <div className="mt-10 pt-6 border-t border-slate-800/80 w-full max-w-lg">
            <div className="flex flex-wrap items-center gap-2">
              {techChips.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-700/80 hover:border-cyber/50 text-slate-200 font-mono text-xs transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual / Profile Card */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-sm aspect-[4/5]">
            {/* Animated Orbiting Rings */}
            <div className="absolute inset-0 rounded-3xl border border-cyber/20 animate-pulse pointer-events-none" />
            <div className="absolute -inset-2 rounded-3xl border border-neural/20 animate-pulse-slow pointer-events-none" />

            {/* Glowing Corner Accents */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyber z-20 pointer-events-none" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyber z-20 pointer-events-none" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-cyber z-20 pointer-events-none" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-cyber z-20 pointer-events-none" />

            {/* Main Visual Container */}
            <div className="w-full h-full rounded-3xl border border-cyber/30 bg-slate-950 flex flex-col relative overflow-hidden shadow-2xl shadow-cyan-950/40">
              {/* Card Terminal Header */}
              <div className="w-full flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-slate-900/90 z-10 shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs text-slate-300 font-medium">avatar_module.bin</span>
                <Sparkles className="w-3.5 h-3.5 text-cyber animate-pulse" />
              </div>

              {/* Profile Photo Area - fills the card body */}
              <div className="relative flex-1 w-full overflow-hidden bg-slate-900 border border-cyber/20 shadow-[0_0_15px_rgba(56,189,248,0.12)]">
                {!imgError ? (
                  <img
                    src="/assets/my-photo.png"
                    alt="Sailesh S"
                    className="w-full h-full object-cover object-[center_top]"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full bg-slate-900/95 flex flex-col items-center justify-center text-cyber font-mono p-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-cyber/10 border border-cyber/30 flex items-center justify-center text-cyber text-2xl font-bold mb-3 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                      SS
                    </div>
                    <span className="text-sm font-bold tracking-wider text-slate-200">Sailesh S</span>
                    <span className="text-xs text-emerald-400 mt-1 font-mono">AVAILABLE_FOR_HIRE</span>
                  </div>
                )}

                {/* Dark gradient overlay at bottom of photo so status bar stays readable */}
                <div
                  className="absolute inset-x-0 bottom-0 pt-20 pb-4 px-4 pointer-events-none flex items-end"
                  style={{
                    background: 'linear-gradient(to top, rgba(11, 17, 32, 0.92) 0%, rgba(11, 17, 32, 0.6) 60%, transparent 100%)'
                  }}
                >
                  {/* Status Bar */}
                  <div className="w-full bg-slate-900/85 backdrop-blur-md rounded-xl py-2 px-3 border border-slate-700/60 flex items-center justify-between text-xs font-mono shadow-lg pointer-events-auto">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-slate-100 font-medium">Open to internships</span>
                    </div>
                    <span className="text-slate-300">Tamil Nadu, IN</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Down Indicator - WCAG AA compliant text-slate-300 */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-300 hover:text-cyber transition-colors p-2 flex flex-col items-center gap-1 font-mono text-xs tracking-wider"
        aria-label="Scroll down to About"
      >
        <span>DISCOVER</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
