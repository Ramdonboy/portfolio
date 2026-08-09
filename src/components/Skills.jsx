import React, { useState } from 'react';
import { Cpu, Code, Wrench, Server } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const skillsCategories = [
    {
      name: 'Languages',
      icon: Code,
      color: 'text-blue-400',
      skills: [
        { name: 'JavaScript', level: 90, icon: '⚡' },
        { name: 'Dart', level: 85, icon: '🎯' },
        { name: 'C++', level: 80, icon: '⚙️' },
        { name: 'Java', level: 78, icon: '☕' },
      ]
    },
    {
      name: 'Frameworks',
      icon: Server,
      color: 'text-purple-400',
      skills: [
        { name: 'React', level: 92, icon: '⚛️' },
        { name: 'Flutter', level: 88, icon: '📱' },
        { name: 'Node.js', level: 85, icon: '🟢' },
        { name: 'Express', level: 84, icon: '🚀' },
        { name: 'Laravel', level: 75, icon: '🔥' },
      ]
    },
    {
      name: 'Tools & Databases',
      icon: Wrench,
      color: 'text-emerald-400',
      skills: [
        { name: 'Git & GitHub', level: 90, icon: '🐙' },
        { name: 'Firebase', level: 86, icon: '🔥' },
        { name: 'MySQL', level: 85, icon: '🐬' },
        { name: 'Postman', level: 82, icon: '📬' },
        { name: 'VS Code', level: 95, icon: '💻' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-16 sm:py-24 relative bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
            <Cpu className="w-4 h-4" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-base">
            Core technologies and tools I utilize to craft scalable web applications and mobile software.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Category Tab Buttons */}
        <div className="flex justify-center mb-8 sm:mb-12 overflow-x-auto no-scrollbar max-w-full px-2">
          <div className="inline-flex p-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 backdrop-blur-md shrink-0">
            <button
              onClick={() => setActiveCategory('All')}
              className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === 'All'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              All Skills
            </button>
            {skillsCategories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.name
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {skillsCategories
            .filter((cat) => activeCategory === 'All' || activeCategory === cat.name)
            .map((cat, idx) => {
              const CategoryIcon = cat.icon;
              return (
                <motion.div
                  key={cat.name}
                  className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 space-y-5 sm:space-y-6 shadow-xl hover:border-slate-700 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {/* Category Header */}
                  <div className="flex items-center space-x-3 pb-3.5 border-b border-slate-800">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-slate-800 border border-slate-700">
                      <CategoryIcon className={`w-5 h-5 sm:w-6 sm:h-6 ${cat.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">{cat.name}</h3>
                      <p className="text-xs text-slate-400">{cat.skills.length} competencies</p>
                    </div>
                  </div>

                  {/* Skills Items */}
                  <div className="space-y-3.5 sm:space-y-4">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs sm:text-sm font-medium">
                          <span className="flex items-center space-x-2 text-slate-200">
                            <span className="text-sm sm:text-base">{skill.icon}</span>
                            <span>{skill.name}</span>
                          </span>
                          <span className="text-[11px] sm:text-xs text-slate-400 font-mono">{skill.level}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
                          <motion.div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                </motion.div>
              );
            })}
        </div>

      </div>
    </section>
  );
}
