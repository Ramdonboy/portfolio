import React, { useState } from 'react';
import { Mail, Send, Copy, Check, MapPin, MessageSquare, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { sendContactMessage } from '../services/emailService';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', message: '' }
  const [copied, setCopied] = useState(false);
  const emailAddress = 'adithkannur123@gmail.com';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    const result = await sendContactMessage(formData);

    setIsSubmitting(false);

    if (result.success) {
      setSubmitStatus({
        type: 'success',
        message: `Thank you, ${formData.name}! Your message has been sent to Adith (${emailAddress}). A thank-you confirmation email has also been sent to ${formData.email}.`,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setSubmitStatus({
        type: 'error',
        message: result.error || 'Failed to send message. Please try again or copy Adith\'s email address directly.',
      });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400">
            <MessageSquare className="w-4 h-4" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-base">
            Have a project in mind or interested in hiring? Drop a message below or reach out directly!
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <motion.div
            className="lg:col-span-5 space-y-4 sm:space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Contact Card 1: Email */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 sm:p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-400">Direct Email</h4>
                  <p className="text-xs xs:text-sm sm:text-base font-bold text-white font-mono break-all">{emailAddress}</p>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Contact Card 2: Location & Education */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 sm:space-y-4 shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 sm:p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-400">Location & University</h4>
                  <p className="text-sm sm:text-base font-bold text-white">CUSAT, Kochi / Kannur, Kerala</p>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                3rd Year B.Tech Information Technology student at Cochin University of Science and Technology.
              </p>
            </div>

            {/* Social Accounts */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 sm:space-y-4 shadow-xl">
              <h4 className="text-xs sm:text-sm font-semibold text-slate-400">Connect Online</h4>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <a
                  href="https://github.com/Ramdonboy"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3 p-2.5 sm:p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition-all"
                >
                  <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/adith-p-755a88349?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3 p-2.5 sm:p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition-all"
                >
                  <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="p-5 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4 sm:space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Name */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-[11px] sm:text-xs font-semibold text-slate-300 uppercase tracking-wider">Your Name *</label>
                  <input
                    type="text"
                    required
                    disabled={isSubmitting}
                    placeholder="Adithya Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-xs sm:text-sm disabled:opacity-50"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-[11px] sm:text-xs font-semibold text-slate-300 uppercase tracking-wider">Your Email *</label>
                  <input
                    type="email"
                    required
                    disabled={isSubmitting}
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-xs sm:text-sm disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-300 uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  disabled={isSubmitting}
                  placeholder="Internship opportunity / Project inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-xs sm:text-sm disabled:opacity-50"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-300 uppercase tracking-wider">Message *</label>
                <textarea
                  required
                  rows="4"
                  disabled={isSubmitting}
                  placeholder="Hi Adith, I would love to connect with you regarding..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-xs sm:text-sm disabled:opacity-50"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {/* Success / Error Status Banner */}
              {submitStatus && (
                <motion.div
                  className={`p-4 rounded-xl border text-xs sm:text-sm font-semibold flex items-start space-x-3 ${
                    submitStatus.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {submitStatus.type === 'success' ? (
                    <Check className="w-5 h-5 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  <span>{submitStatus.message}</span>
                </motion.div>
              )}

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

