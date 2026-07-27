import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, Mail, Phone, MapPin, CheckCircle2, MessageSquare, Github, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickSound, playSuccessFanfare, playHoverSound } from '../utils/sound';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    playClickSound();

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      playSuccessFanfare();

      // Launch Confetti Celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 800);
  };

  return (
    <section id="contact" className="py-28 px-6 relative z-10 border-b border-red-900/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <MessageSquare className="w-3.5 h-3.5 text-red-400" />
            <span>[ 09 • INITIATE CONTACT ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Let's Build Something Extraordinary
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Have a project in mind, need a full stack developer, or want to discuss a role?
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start gsap-reveal">
          {/* Contact Details & Socials */}
          <div className="lg:col-span-5 bg-[#0d0205]/90 border border-red-500/30 rounded-3xl p-8 backdrop-blur-2xl space-y-8 relative overflow-hidden shadow-2xl shadow-red-950/50">
            {/* Mont-Fort Corner Crosshairs */}
            <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white font-serif">Direct Communication</h3>
              <p className="text-xs text-rose-200/70 font-mono">// Reach out directly via email, phone, or social platforms.</p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm font-mono text-slate-300">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                data-cursor="EMAIL"
                className="flex items-center gap-3 p-4 rounded-2xl bg-red-950/30 border border-red-500/20 hover:border-red-400/60 transition-colors"
              >
                <div className="p-2.5 rounded-xl bg-red-950/60 text-rose-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-slate-400 block uppercase">[ EMAIL ADDRESS ]</span>
                  <span className="text-white truncate block font-semibold">{PERSONAL_INFO.email}</span>
                </div>
              </a>

              <a
                href={`https://wa.me/${PERSONAL_INFO.whatsapp}?text=Hi%20Lokesh,%20I'd%20like%20to%20discuss%20a%20project!`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WHATSAPP"
                className="flex items-center gap-3 p-4 rounded-2xl bg-red-950/30 border border-red-500/20 hover:border-rose-400/60 transition-colors"
              >
                <div className="p-2.5 rounded-xl bg-red-950/60 text-rose-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-slate-400 block uppercase">[ WHATSAPP / PHONE ]</span>
                  <span className="text-white truncate block font-semibold">{PERSONAL_INFO.phone}</span>
                </div>
              </a>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-950/30 border border-red-500/20">
                <div className="p-2.5 rounded-xl bg-red-950/60 text-rose-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">[ LOCATION ]</span>
                  <span className="text-white font-semibold">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-4 border-t border-red-900/40 space-y-3 font-mono">
              <h4 className="text-xs uppercase tracking-wider text-rose-300 font-semibold">
                [ SOCIAL PROFILES ]
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHoverSound}
                  data-cursor="GITHUB"
                  className="p-3.5 rounded-2xl bg-red-950/40 border border-red-500/20 hover:border-red-400 hover:bg-red-900/30 text-white transition-all flex items-center gap-2 text-xs"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHoverSound}
                  data-cursor="LINKEDIN"
                  className="p-3.5 rounded-2xl bg-red-950/40 border border-red-500/20 hover:border-rose-400 hover:bg-red-900/30 text-white transition-all flex items-center gap-2 text-xs"
                >
                  <Linkedin className="w-4 h-4 text-rose-400" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHoverSound}
                  data-cursor="INSTA"
                  className="p-3.5 rounded-2xl bg-red-950/40 border border-red-500/20 hover:border-red-400 hover:bg-red-900/30 text-white transition-all flex items-center gap-2 text-xs"
                >
                  <Instagram className="w-4 h-4 text-rose-400" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Glass Form */}
          <div className="lg:col-span-7 bg-[#0d0205]/90 border border-red-500/30 rounded-3xl p-8 sm:p-10 backdrop-blur-2xl shadow-2xl shadow-red-950/50 space-y-6 relative overflow-hidden">
            <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-300 font-mono">
                <div className="w-16 h-16 rounded-full bg-red-950/80 border border-red-500/60 text-rose-400 flex items-center justify-center mx-auto shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white font-serif">Message Dispatched!</h3>
                <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto">
                  Thank you for reaching out, {formData.name}. I have received your message and will respond shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-red-950/60 border border-red-500/30 text-white text-xs hover:bg-red-900/50 transition-colors uppercase"
                >
                  [ Send Another Message ]
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs text-rose-200/80 block">[ YOUR NAME * ]</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-red-950/30 border border-red-500/20 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-rose-200/80 block">[ YOUR EMAIL * ]</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-red-950/30 border border-red-500/20 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-rose-200/80 block">[ SUBJECT ]</label>
                  <input
                    type="text"
                    placeholder="Project Inquiry / Job Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-red-950/30 border border-red-500/20 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-rose-200/80 block">[ YOUR MESSAGE * ]</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-red-950/30 border border-red-500/20 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  onMouseEnter={playHoverSound}
                  data-cursor="SEND"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white font-semibold text-xs tracking-wider uppercase shadow-xl shadow-red-600/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>[ TRANSMITTING MESSAGE... ]</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
