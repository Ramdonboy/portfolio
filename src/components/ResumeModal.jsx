import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle2, GraduationCap, Briefcase, Code2, Mail, MapPin } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloaded(true);
    const element = document.createElement("a");
    const file = new Blob([
      `ADITH P - RESUME\nEmail: adithkannur123@gmail.com\nTitle: Full Stack Developer | Flutter Developer\nEducation: B.Tech IT at CUSAT\n\nEXPERIENCE:\n- Full Stack Developer Intern at Mindlabs Systems\n- Flutter Developer Intern at Strokx Technologies\n- Learning Coordinator at Tinkerhub\n\nPROJECTS:\n1. Rent a Car System (React, Node.js, MySQL)\n2. E-commerce Website (Laravel, React, MySQL)\n3. Flight Booking App (Flutter, Firebase)\n\nSKILLS:\nLanguages: C++, Java, JavaScript, Dart\nFrameworks: React, Node.js, Flutter, Laravel\nTools: Git, Firebase, MySQL, Postman`
    ], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "Adith_P_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden my-4 sm:my-8">
        
        {/* Modal Header */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
            <h3 className="text-sm sm:text-lg font-bold text-white">Curriculum Vitae - Adith P</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Resume Body */}
        <div className="p-4 sm:p-8 space-y-6 sm:space-y-8 max-h-[75vh] overflow-y-auto bg-slate-950/60">
          
          {/* Header Profile Info */}
          <div className="border-b border-slate-800 pb-5 sm:pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">Adith P</h2>
              <p className="text-blue-400 font-semibold text-xs sm:text-sm mt-0.5">Full Stack Developer | Flutter Developer</p>
              <div className="flex flex-wrap items-center gap-3 mt-2.5 text-[11px] sm:text-xs text-slate-400">
                <span className="flex items-center space-x-1"><Mail className="w-3.5 h-3.5 text-purple-400 shrink-0" /><span className="break-all">adithkannur123@gmail.com</span></span>
                <span className="flex items-center space-x-1"><MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" /><span>Kerala, India</span></span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
              B.Tech IT '26 @ CUSAT
            </span>
          </div>

          {/* Education */}
          <div className="space-y-2.5 sm:space-y-3">
            <h3 className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-2">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              <span>Education</span>
            </h3>
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 border border-slate-800">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-1 sm:gap-4">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white">B.Tech in Information Technology</h4>
                  <p className="text-xs sm:text-sm text-slate-300">Cochin University of Science and Technology (CUSAT)</p>
                </div>
                <span className="text-[10px] sm:text-xs font-medium text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-md border border-purple-500/20 shrink-0 mt-1 sm:mt-0">
                  2023 - 2027 (3rd Year)
                </span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-2.5 sm:space-y-3">
            <h3 className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-2">
              <Briefcase className="w-4 h-4 text-purple-400" />
              <span>Internship Experience</span>
            </h3>

            <div className="space-y-2.5 sm:space-y-3">
              <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs sm:text-sm font-bold text-white">Full Stack Developer Intern</h4>
                  <span className="text-[10px] sm:text-xs text-slate-400">Mindlabs Systems</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">Built scalable web applications, designed MySQL schema, developed REST APIs with Node.js & React.</p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs sm:text-sm font-bold text-white">Flutter Developer Intern</h4>
                  <span className="text-[10px] sm:text-xs text-slate-400">Strokx Technologies</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">Created cross-platform Flutter mobile applications with Firebase auth, real-time database, and seat selection UI.</p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs sm:text-sm font-bold text-white">Learning Coordinator</h4>
                  <span className="text-[10px] sm:text-xs text-slate-400">Tinkerhub</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">Organized technical workshops and peer learning programs in web development & mobile apps.</p>
              </div>
            </div>
          </div>

          {/* Tech Skills */}
          <div className="space-y-2.5 sm:space-y-3">
            <h3 className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>Core Skills</span>
            </h3>
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1.5 text-slate-300">
              <div><strong className="text-slate-100">Languages:</strong> C++, Java, JavaScript, Dart</div>
              <div><strong className="text-slate-100">Frameworks:</strong> React, Node.js, Flutter, Laravel, Express</div>
              <div><strong className="text-slate-100">Tools & DBs:</strong> Git, Firebase, MySQL, Postman</div>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[11px] sm:text-xs text-slate-400 truncate pr-2">Adith_P_Resume.pdf</span>
          <button
            onClick={handleDownload}
            className="inline-flex items-center space-x-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all shrink-0"
          >
            {downloaded ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
