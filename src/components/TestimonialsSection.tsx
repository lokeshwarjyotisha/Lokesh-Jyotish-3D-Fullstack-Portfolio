import React, { useState, useEffect, useRef } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, Pause, Play, ExternalLink, Sparkles, UserCheck, MapPin } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';
import { handleCard3dTilt, handleCard3dReset } from '../utils/use3dTilt';
import { playHoverSound, playClickSound } from '../utils/sound';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = TESTIMONIALS_DATA.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-play interval effect
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handleCard3dTilt(e, 14);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    handleCard3dReset(e);
  };

  const currentTestimonial = TESTIMONIALS_DATA[currentIndex];

  return (
    <section id="testimonials" className="py-28 px-6 relative z-10 border-b border-red-900/40 bg-[#080104]/80">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <Sparkles className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>[ 09 • CLIENT FEEDBACK & TESTIMONIALS ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            What Clients Say
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Endorsements from marine directors, logistics heads, and business leaders.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative perspective-1000">
          {/* Main 3D Tilt Card */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => {
              playHoverSound();
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="group relative bg-[#0d0205]/95 border border-red-500/40 hover:border-red-500/80 rounded-3xl p-8 sm:p-12 shadow-2xl shadow-red-950/90 backdrop-blur-2xl transition-shadow duration-500 overflow-hidden cursor-grab active:cursor-grabbing"
          >
            {/* Dynamic Specular Spotlight Effect */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              style={{
                background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(244, 63, 94, 0.12), transparent 40%)`,
              }}
            />

            {/* Corner Decorative Crosshairs */}
            <span className="absolute top-4 left-4 text-red-500/60 font-mono text-xs select-none">+</span>
            <span className="absolute top-4 right-4 text-red-500/60 font-mono text-xs select-none">+</span>
            <span className="absolute bottom-4 left-4 text-red-500/60 font-mono text-xs select-none">+</span>
            <span className="absolute bottom-4 right-4 text-red-500/60 font-mono text-xs select-none">+</span>

            {/* Background Giant Quote Watermark */}
            <Quote className="absolute top-6 right-8 w-28 h-28 text-red-950/30 pointer-events-none transform translate-z-10" />

            <div className="relative z-10 space-y-8" style={{ transform: 'translateZ(30px)' }}>
              {/* Top Rating & Verified Badge */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-2 text-xs font-mono text-amber-300/90 font-bold">5.0 / 5.0</span>
                </div>

                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-[11px] font-mono text-emerald-300">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Client Partner</span>
                </div>
              </div>

              {/* Quote Content */}
              <blockquote className="text-lg sm:text-2xl text-slate-100 font-serif leading-relaxed italic">
                "{currentTestimonial.content}"
              </blockquote>

              {/* Client Info & Project Link */}
              <div className="pt-6 border-t border-red-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-red-500/60 shadow-lg shadow-red-950 shrink-0">
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-serif tracking-wide">{currentTestimonial.name}</h3>
                    <p className="text-xs font-mono text-rose-300">{currentTestimonial.role}</p>
                    <p className="text-xs font-mono text-slate-400">{currentTestimonial.company}</p>
                    {currentTestimonial.location && (
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 mt-0.5">
                        <MapPin className="w-3 h-3 text-red-400" />
                        <span>{currentTestimonial.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Live Project Associated Badge */}
                {currentTestimonial.projectTitle && (
                  <div className="sm:text-right shrink-0">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Project Delivered</span>
                    {currentTestimonial.projectLink ? (
                      <a
                        href={currentTestimonial.projectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClickSound}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-rose-300 hover:text-white transition-colors underline decoration-red-500/50 mt-1"
                      >
                        <span>{currentTestimonial.projectTitle}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-slate-300 mt-1 block">
                        {currentTestimonial.projectTitle}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Carousel Controls Bar */}
          <div className="mt-8 flex items-center justify-between gap-4 font-mono">
            {/* Play/Pause Control */}
            <button
              onClick={() => {
                playClickSound();
                setIsPlaying(!isPlaying);
              }}
              className="p-3 rounded-2xl bg-red-950/50 border border-red-500/30 text-rose-300 hover:text-white hover:bg-red-900/60 transition-colors flex items-center gap-2 text-xs cursor-pointer"
              title={isPlaying ? 'Pause Auto-slide' : 'Resume Auto-slide'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="hidden sm:inline">{isPlaying ? 'Autoplay On' : 'Paused'}</span>
            </button>

            {/* Pagination Indicators */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    playClickSound();
                    goToSlide(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx
                      ? 'w-8 bg-red-500 shadow-md shadow-red-500/50'
                      : 'w-2.5 bg-red-950/80 border border-red-500/30 hover:bg-red-800'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Next / Previous Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  playClickSound();
                  prevSlide();
                }}
                className="p-3 rounded-2xl bg-red-950/50 border border-red-500/30 text-rose-300 hover:text-white hover:bg-red-900/60 transition-colors cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  nextSlide();
                }}
                className="p-3 rounded-2xl bg-red-950/50 border border-red-500/30 text-rose-300 hover:text-white hover:bg-red-900/60 transition-colors cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
