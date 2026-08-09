import React from 'react';
import { ArrowRight, FileText, Mail, Sparkles, GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Hero({ onOpenResume }) {
  const techBadges = [
    { name: 'React', color: 'from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30', pos: 'top-1 -left-2 sm:-left-6' },
    { name: 'Flutter', color: 'from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30', pos: 'top-1/4 -right-2 sm:-right-6' },
    { name: 'Node.js', color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30', pos: 'bottom-14 -left-2 sm:-left-6' },
    { name: 'Firebase', color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30', pos: 'bottom-1 -right-2 sm:-right-4' },
  ];

  return (
    <section id="hero" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Ambient Glow Background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-blue-600/15 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-1/3 right-4 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-purple-600/15 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Text Content Left */}
          <motion.div
            className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs sm:text-sm text-slate-300 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-medium text-emerald-400">Available for Roles</span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center space-x-1 text-slate-300">
                <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                <span className="truncate">CUSAT IT Student</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Hi, I'm <span className="gradient-text">Adith P</span>
            </h1>

            {/* Subtitle */}
            <div className="text-lg sm:text-2xl font-semibold text-slate-300 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="text-blue-400">Full Stack Developer</span>
              <span className="text-slate-600 hidden xs:inline">|</span>
              <span className="text-purple-400">Flutter Developer</span>
            </div>

            {/* Intro Bio */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Passionate 3rd-year B.Tech IT student at Cochin University of Science and Technology (CUSAT). 
              Crafting robust web platforms with React & Node.js, and high-performance cross-platform mobile apps with Flutter & Firebase.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 border border-slate-700/80 font-semibold text-sm sm:text-base transition-all hover:border-slate-600 hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-purple-400" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links & Info */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-sm text-slate-400">
              <div className="flex items-center space-x-3">
                <a
                  href="https://github.com/Ramdonboy"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 hover:border-slate-600 transition-all"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/adith-p-755a88349?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-blue-400 hover:bg-slate-700 hover:border-slate-600 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a
                  href="mailto:adithkannur123@gmail.com"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-purple-400 hover:bg-slate-700 hover:border-slate-600 transition-all"
                  aria-label="Email Adith"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </div>

              <div className="h-4 w-px bg-slate-800 hidden sm:block" />

              <div className="flex items-center space-x-1.5 text-xs sm:text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>Kerala, India</span>
              </div>
            </div>

          </motion.div>

          {/* Right Visual Image */}
          <motion.div
            className="lg:col-span-5 flex justify-center relative px-2 sm:px-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              
              {/* Outer Glowing Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-600 via-purple-600 to-indigo-500 blur-xl opacity-50 animate-pulse-glow" />
              
              {/* Image Frame */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-slate-700/60 bg-slate-900 shadow-2xl">
                <img
                  src="/assets/profile.jpg"
                  alt="Adith P - Developer Profile"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-2.5 sm:p-3 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-xs flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-semibold text-white">Adith P</span>
                  </div>
                  <span className="text-slate-400 text-[11px] sm:text-xs">B.Tech IT @ CUSAT</span>
                </div>
              </div>

              {/* Floating Tech Chips */}
              {techBadges.map((badge, idx) => (
                <motion.div
                  key={badge.name}
                  className={`absolute ${badge.pos} z-20 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-xl bg-slate-900/95 backdrop-blur-md border ${badge.color} text-[10px] sm:text-xs font-semibold shadow-lg flex items-center space-x-1 sm:space-x-1.5`}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + idx, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  <span>{badge.name}</span>
                </motion.div>
              ))}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
