import React from 'react';
import { X, ExternalLink, CheckCircle, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectDetailModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden my-4 sm:my-8">
        
        {/* Modal Header */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2 min-w-0 pr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
            <h3 className="text-base sm:text-lg font-bold text-white truncate">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 max-h-[75vh] sm:max-h-[80vh] overflow-y-auto">
          
          {/* Mockup Preview */}
          <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner group">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 sm:h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-4 sm:p-6">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-blue-600/80 text-white backdrop-blur-md">
                  {project.category}
                </span>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">Interactive Demo View</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Project Overview</h4>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm md:text-base">
              {project.fullDescription || project.description}
            </p>
          </div>

          {/* Key Features List */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2.5">Key Built Features</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 p-2.5 sm:p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-200">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2.5">Technologies Used</h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium bg-slate-800 text-blue-300 border border-slate-700/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Links */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center space-x-1.5 text-[11px] sm:text-xs text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Built by Adith P</span>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <a
              href={project.githubUrl || "https://github.com/Ramdonboy"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={project.liveUrl || "#"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-4 py-1.5 sm:px-5 sm:py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs sm:text-sm font-semibold shadow-md transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Launch App</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
