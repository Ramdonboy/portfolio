import React from 'react';
import { GraduationCap, Briefcase, Award, Code, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const experiences = [
    {
      role: 'Full Stack Developer Intern',
      company: 'Mindlabs Systems',
      period: 'Internship',
      description: 'Worked on full-stack web applications, designing RESTful APIs, implementing authentication, and optimizing MySQL database queries.',
      tags: ['React', 'Node.js', 'Express', 'MySQL'],
      icon: Code,
      color: 'text-blue-400 border-blue-500/30 bg-blue-500/10'
    },
    {
      role: 'Flutter Developer Intern',
      company: 'Strokx Technologies',
      period: 'Internship',
      description: 'Developed cross-platform mobile apps with Flutter and Firebase. Built interactive UI components, state management, and real-time database sync.',
      tags: ['Flutter', 'Dart', 'Firebase', 'REST API'],
      icon: Briefcase,
      color: 'text-purple-400 border-purple-500/30 bg-purple-500/10'
    },
    {
      role: 'Learning Coordinator',
      company: 'Tinkerhub',
      period: 'Leadership',
      description: 'Coordinated tech workshops, peer learning sessions, and hackathons to empower students in web & mobile app development skills.',
      tags: ['Mentorship', 'Community', 'Event Mgmt'],
      icon: Award,
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10'
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 relative bg-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400">
            <GraduationCap className="w-4 h-4" />
            <span>BACKGROUND & EXPERIENCE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          
          {/* Left Column: Code Window & Quick Stats */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Terminal Window Mockup */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
                  <Terminal className="w-3.5 h-3.5 text-blue-400" />
                  <span>adith_profile.json</span>
                </div>
                <div className="w-10" />
              </div>

              <div className="p-4 sm:p-5 font-mono text-[11px] xs:text-xs sm:text-sm text-slate-300 space-y-1.5 overflow-x-auto">
                <div><span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = &#123;</div>
                <div className="pl-3 sm:pl-4"><span className="text-slate-400">name:</span> <span className="text-emerald-300">'Adith P'</span>,</div>
                <div className="pl-3 sm:pl-4"><span className="text-slate-400">education:</span> <span className="text-emerald-300">'3rd Year B.Tech IT @ CUSAT'</span>,</div>
                <div className="pl-3 sm:pl-4"><span className="text-slate-400">university:</span> <span className="text-emerald-300">'Cochin Univ of Sci & Tech'</span>,</div>
                <div className="pl-3 sm:pl-4"><span className="text-slate-400">primaryFocus:</span> [<span className="text-amber-300">'Full Stack Web'</span>, <span className="text-amber-300">'Flutter Apps'</span>],</div>
                <div className="pl-3 sm:pl-4"><span className="text-slate-400">internships:</span> <span className="text-cyan-400">2</span>,</div>
                <div className="pl-3 sm:pl-4"><span className="text-slate-400">location:</span> <span className="text-emerald-300">'Kerala, India'</span></div>
                <div>&#125;;</div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <div className="p-3 sm:p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 text-center">
                <p className="text-lg sm:text-2xl font-bold text-blue-400">3rd Year</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">B.Tech IT CUSAT</p>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 text-center">
                <p className="text-lg sm:text-2xl font-bold text-purple-400">2 Roles</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Web & Mobile</p>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 text-center">
                <p className="text-lg sm:text-2xl font-bold text-emerald-400">3+ Apps</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Built & Tested</p>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Bio Paragraph & Experience Timeline */}
          <motion.div
            className="lg:col-span-7 space-y-6 sm:space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Bio */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Passionate IT Student & Multidisciplinary Engineer
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                I am currently pursuing my B.Tech degree in Information Technology at Cochin University of Science and Technology (CUSAT). 
                I have a strong drive for building efficient web services and intuitive mobile experiences that provide real value to users.
              </p>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Over the course of my academic journey and internship experiences at <strong className="text-slate-200">Mindlabs Systems</strong> and <strong className="text-slate-200">Strokx Technologies</strong>, 
                I have mastered building full-stack applications with React, Node.js, MySQL, and cross-platform apps with Flutter and Firebase.
              </p>
            </div>

            {/* Experience Cards */}
            <div className="space-y-3 sm:space-y-4 pt-1">
              <h4 className="text-base sm:text-lg font-semibold text-slate-200 flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-blue-400" />
                <span>Experience & Leadership</span>
              </h4>

              <div className="space-y-3 sm:space-y-4">
                {experiences.map((exp, idx) => {
                  const Icon = exp.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-2xl bg-glass-card transition-all hover:translate-x-1"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                        <div className="flex items-start space-x-3 sm:space-x-4">
                          <div className={`p-2.5 sm:p-3 rounded-xl border ${exp.color} shrink-0 mt-0.5`}>
                            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between sm:justify-start gap-2">
                              <h5 className="text-sm sm:text-base font-bold text-white">{exp.role}</h5>
                              <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 sm:hidden">
                                {exp.period}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-medium text-blue-400 mt-0.5">{exp.company}</p>
                            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                              {exp.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3">
                              {exp.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 sm:px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700/60 shrink-0 hidden sm:block">
                          {exp.period}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
