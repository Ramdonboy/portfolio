import React, { useState } from 'react';
import { ExternalLink, Layers, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon } from './SocialIcons';
import ProjectDetailModal from './ProjectDetailModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('All');

  const projectsData = [
    {
      id: 'car-rent',
      title: 'Rent a Car System',
      category: 'Web App',
      description: 'Comprehensive car rental platform built with React, Node.js, and MySQL. Features full booking workflow, dynamic admin dashboard, and dedicated car owner panel.',
      fullDescription: 'A complete car rental management solution allowing customers to browse available fleets, check pricing, select dates, and finalize bookings. Car owners get a dedicated dashboard to list vehicle specs and track earnings, while administrators gain total overview with interactive analytics and booking status controls.',
      image: '/assets/car-rent.jpg',
      tags: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
      features: ['Real-time Car Booking System', 'Admin Analytics Dashboard', 'Car Owner Fleet Control Panel', 'Automated Revenue Calculation'],
      liveUrl: 'https://github.com/Ramdonboy',
      githubUrl: 'https://github.com/Ramdonboy'
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Website',
      category: 'Web App',
      description: 'Modern full-stack online shopping store powered by Laravel backend and React frontend with MySQL database.',
      fullDescription: 'A high-performance e-commerce marketplace platform featuring sleek product catalog filtering, interactive cart state drawer, secure user authentication with JWT/Sessions, order checkout pipeline, and admin product management system.',
      image: '/assets/ecommerce.jpg',
      tags: ['Laravel', 'React', 'MySQL', 'REST API', 'Tailwind CSS'],
      features: ['Dynamic Product Catalog & Filters', 'Interactive Cart Management', 'Secure User Authentication', 'Order History & Checkout Flow'],
      liveUrl: 'https://github.com/Ramdonboy',
      githubUrl: 'https://github.com/Ramdonboy'
    },
    {
      id: 'flight-app',
      title: 'Flight Booking App',
      category: 'Mobile App',
      description: 'Cross-platform mobile flight reservation app crafted with Flutter & Firebase. Features interactive airplane seat map, instant ticket confirmation, and QR code tickets.',
      fullDescription: 'A modern mobile application designed for smooth airline reservations. Passengers can search routes, view real-time seat maps inside cabin layouts, choose preferred seats, process instant ticket confirmations, and present generated digital boarding passes with scan-ready QR codes.',
      image: '/assets/flight-app.jpg',
      tags: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'QR Generator'],
      features: ['Interactive Airplane Seat Selection Map', 'Instant Booking Confirmation', 'Digital Boarding Pass with QR Code', 'Real-time Flight Status Sync'],
      liveUrl: 'https://github.com/Ramdonboy',
      githubUrl: 'https://github.com/Ramdonboy'
    }
  ];

  const categories = ['All', 'Web App', 'Mobile App'];

  const filteredProjects = activeTab === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400">
            <Layers className="w-4 h-4" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-base">
            Explore recent web & mobile applications I've engineered with modern full-stack technologies.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-8 sm:mb-12 overflow-x-auto no-scrollbar max-w-full px-2">
          <div className="inline-flex p-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 backdrop-blur-md shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === cat
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700/80 shadow-xl overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1.5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Image Header */}
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-slate-900/90 text-blue-400 border border-slate-700 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-1.5 pt-1">
                    {project.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-[11px] sm:text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-medium bg-slate-800/90 text-slate-300 border border-slate-700/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 py-3.5 sm:px-6 sm:py-4 bg-slate-900/90 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center space-x-1"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center space-x-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 sm:p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-semibold shadow-md transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
