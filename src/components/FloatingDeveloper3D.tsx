import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, MessageSquare, Volume2, VolumeX, Minimize2, Maximize2, User, Compass, ChevronRight, X, HelpCircle, Code2, Award, Zap, Cpu, Globe, MapPin } from 'lucide-react';
import { speakText, toggleSpeech, isSpeechEnabled } from '../utils/speech';
import { playClickSound, playHoverSound } from '../utils/sound';
import { loadDracoCharacterModel, createProceduralMaleDeveloper } from '../utils/dracoModelLoader';
import { REGION_CONTENT, getCurrentRegionDetails, setUserRegion, subscribeRegionChange, Region } from '../utils/localization';

interface FloatingDeveloper3DProps {
  currentSection: string;
  onNavigate: (sectionId: string) => void;
}

const SECTION_KEYS = ['hero', 'about', 'education', 'experience', 'skills', 'projects', 'services', 'achievements', 'contact'];

export const FloatingDeveloper3D: React.FC<FloatingDeveloper3DProps> = ({ currentSection, onNavigate }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMuted, setIsMuted] = useState(!isSpeechEnabled());
  const [showNavMenu, setShowNavMenu] = useState(false);
  const [showGuideCallout, setShowGuideCallout] = useState(true);
  const [developerState, setDeveloperState] = useState<'idle' | 'waving' | 'talking'>('idle');
  const developerStateRef = useRef(developerState);
  const [touchHint, setTouchHint] = useState<string | null>('👈 Swipe character 👉');

  // Location & Region Localization State
  const [regionDetails, setRegionDetails] = useState(getCurrentRegionDetails());

  useEffect(() => {
    developerStateRef.current = developerState;
  }, [developerState]);

  const armRef = useRef<THREE.Group | null>(null);
  const headRef = useRef<THREE.Group | null>(null);
  const devGroupRef = useRef<THREE.Group | null>(null);

  // Listen for region preference changes
  useEffect(() => {
    return subscribeRegionChange((newRegion, details) => {
      setRegionDetails({ region: newRegion, ...details });
    });
  }, []);

  const region = regionDetails.region;
  const currentData = REGION_CONTENT[region][currentSection] || REGION_CONTENT[region].hero;

  // React to section change or region change
  useEffect(() => {
    setDeveloperState('waving');
    const timer = setTimeout(() => setDeveloperState('idle'), 2200);

    // Speak commentary with region voice profile if voice unmuted
    speakText(currentData.speech, region);

    return () => clearTimeout(timer);
  }, [currentSection, currentData.speech, region]);

  // Three.js Floating 3D Male Developer Scene
  useEffect(() => {
    if (!mountRef.current || !isExpanded) return;

    const container = mountRef.current;
    const width = container.clientWidth || 160;
    const height = container.clientHeight || 180;

    const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.2, 3.2);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.0 : 1.5));
    container.appendChild(renderer.domElement);

    // Ambient & Point Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const redLight = new THREE.PointLight(0xff1744, 3, 10);
    redLight.position.set(1.5, 2, 2);
    scene.add(redLight);

    const rimLight = new THREE.PointLight(0xf43f5e, 2, 8);
    rimLight.position.set(-1.5, -1, 1);
    scene.add(rimLight);

    // Holographic Base Ring
    const ringGeo = new THREE.TorusGeometry(0.85, 0.03, 12, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff1744, wireframe: true });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.2;
    ring.position.y = -0.7;
    scene.add(ring);

    // ---------------- 3D MALE DEVELOPER AVATAR (DRACO READY) ----------------
    const devGroup = createProceduralMaleDeveloper();
    devGroup.position.y = -0.2;

    const headGroup = devGroup.getObjectByName('headGroup') as THREE.Group;
    if (headGroup) {
      headRef.current = headGroup;
    }

    const armGroup = devGroup.getObjectByName('armGroup') as THREE.Group;
    if (armGroup) {
      armRef.current = armGroup;
    }

    scene.add(devGroup);
    devGroupRef.current = devGroup;

    // Touch & Mouse tracking variables
    let mouseX = 0;
    let mouseY = 0;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let isSwiping = false;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
        isSwiping = true;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isSwiping || e.touches.length !== 1) return;
      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const diffX = currentX - touchStartX;
      const diffY = currentY - touchStartY;

      // Rotate 3D avatar directly with touch movement
      if (devGroupRef.current) {
        devGroupRef.current.rotation.y = targetRotationY + diffX * 0.02;
      }

      // Prevent window scroll when interacting with the 3D character
      if (Math.abs(diffX) > Math.abs(diffY)) {
        if (e.cancelable) e.preventDefault();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isSwiping) return;
      isSwiping = false;

      const touchEndX = e.changedTouches[0]?.clientX || touchStartX;
      const touchEndY = e.changedTouches[0]?.clientY || touchStartY;
      const diffX = touchEndX - touchStartX;
      const diffY = touchEndY - touchStartY;
      const duration = Date.now() - touchStartTime;

      if (devGroupRef.current) {
        targetRotationY = devGroupRef.current.rotation.y;
      }

      // Detect quick swipes (duration < 500ms and distance > 30px)
      if (duration < 500) {
        const absX = Math.abs(diffX);
        const absY = Math.abs(diffY);

        if (absX > absY && absX > 35) {
          // Horizontal Swipe -> Rotate Character & Navigate Sections
          playClickSound();
          const currentIndex = SECTION_KEYS.indexOf(currentSection);
          if (diffX < 0) {
            // Swipe Left -> Next Section
            const nextIdx = (currentIndex + 1) % SECTION_KEYS.length;
            onNavigate(SECTION_KEYS[nextIdx]);
            setTouchHint('Swiped Left ⏩');
          } else {
            // Swipe Right -> Previous Section
            const prevIdx = (currentIndex - 1 + SECTION_KEYS.length) % SECTION_KEYS.length;
            onNavigate(SECTION_KEYS[prevIdx]);
            setTouchHint('Swiped Right ⏪');
          }
          setDeveloperState('waving');
          setTimeout(() => setDeveloperState('idle'), 1800);
        } else if (absY > absX && absY > 35) {
          if (diffY < 0) {
            // Swipe Up -> Wave & Speak
            playClickSound();
            setDeveloperState('waving');
            setTouchHint('Hello! 👋');
            speakText(currentData.speech);
            setTimeout(() => setDeveloperState('idle'), 2200);
          } else {
            // Swipe Down -> Minimize panel
            playClickSound();
            setTouchHint('Minimized 🔽');
            setIsExpanded(false);
          }
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);

    // ---------------- ANIMATION LOOP (60 FPS THROTTLED) ----------------
    let animId: number;
    let clock = new THREE.Clock();
    let deltaAccumulator = 0;
    const targetInterval = 1 / 60;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      deltaAccumulator += delta;

      if (deltaAccumulator < targetInterval) return;

      const elapsedTime = clock.getElapsedTime();
      deltaAccumulator %= targetInterval;

      // Floating bobbing motion
      devGroup.position.y = -0.2 + Math.sin(elapsedTime * 2.5) * 0.08;
      ring.rotation.z = elapsedTime * 0.5;

      // Head turn tracking
      if (headRef.current) {
        headRef.current.rotation.y = mouseX * 0.35 + Math.sin(elapsedTime * 1.5) * 0.08;
        headRef.current.rotation.x = mouseY * 0.2 + Math.cos(elapsedTime * 1.2) * 0.04;
      }

      // Waving hand arm animation
      if (armRef.current) {
        if (developerStateRef.current === 'waving') {
          armRef.current.rotation.z = -2.2 + Math.sin(elapsedTime * 10) * 0.4;
          armRef.current.rotation.x = Math.cos(elapsedTime * 8) * 0.2;
        } else {
          armRef.current.rotation.z = -Math.PI / 8 + Math.sin(elapsedTime * 2) * 0.05;
          armRef.current.rotation.x = 0;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      if (devGroupRef.current) {
        devGroupRef.current.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const m = child as THREE.Mesh;
            if (m.geometry) m.geometry.dispose();
          }
        });
      }
    };
  }, [isExpanded]);

  const handleToggleSpeech = () => {
    playClickSound();
    const muted = !toggleSpeech();
    setIsMuted(muted);
    if (!muted) {
      speakText(currentData.speech);
    }
  };

  const handleWave = () => {
    playClickSound();
    setDeveloperState('waving');
    setTimeout(() => setDeveloperState('idle'), 2200);
    speakText(currentData.speech);
  };

  return (
    <aside aria-label="3D Floating Developer Companion" className="fixed bottom-6 left-6 z-40 font-mono select-none">
      {/* Minimized Pill Badge */}
      {!isExpanded ? (
        <button
          onClick={() => {
            playClickSound();
            setIsExpanded(true);
          }}
          onMouseEnter={playHoverSound}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0d0205]/90 border border-red-500/50 text-white shadow-2xl shadow-red-950/80 hover:border-red-400 hover:scale-105 active:scale-95 transition-all backdrop-blur-xl group"
        >
          <div className="relative w-8 h-8 rounded-full bg-red-950 border border-red-500/60 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-rose-400" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          </div>
          <div className="text-left">
            <span className="text-[10px] text-rose-300 block uppercase leading-none font-bold">LOKESH 3D GUIDE</span>
            <span className="text-xs text-slate-200 font-semibold truncate max-w-[120px] block">
              {currentData.title}
            </span>
          </div>
          <Maximize2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors ml-1" />
        </button>
      ) : (
        /* Expanded Floating 3D Developer Companion Panel */
        <div className="w-[300px] sm:w-[340px] bg-[#0c0205]/95 border border-red-500/40 rounded-3xl p-4 backdrop-blur-2xl shadow-2xl shadow-red-950/90 space-y-3 relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between pb-2 border-b border-red-900/40">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">LOKESH • 3D COMPANION</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  playClickSound();
                  setUserRegion(region === 'IN' ? 'GLOBAL' : 'IN');
                }}
                onMouseEnter={playHoverSound}
                className="px-2 py-1 rounded-lg bg-red-950/70 hover:bg-red-900/70 text-rose-200 border border-red-500/40 transition-all flex items-center gap-1 text-[10px] font-mono font-bold shadow-sm cursor-pointer"
                title={region === 'IN' ? "Switch to Global English Voice & Text" : "Switch to India Hinglish Voice & Text"}
              >
                <Globe className="w-3 h-3 text-red-400" />
                <span>{region === 'IN' ? '🇮🇳 Hinglish' : '🌐 English'}</span>
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  setShowGuideCallout(!showGuideCallout);
                }}
                onMouseEnter={playHoverSound}
                className={`p-1.5 rounded-lg border transition-colors flex items-center gap-1 text-[10px] font-semibold ${
                  showGuideCallout
                    ? 'bg-red-600 border-red-400 text-white shadow-sm shadow-red-500/40'
                    : 'bg-red-950/50 hover:bg-red-900/50 text-rose-300 border-red-500/30'
                }`}
                title="Toggle Context Help & Tech Highlights"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{showGuideCallout ? "Guide On" : "Guide"}</span>
              </button>
              <button
                onClick={handleToggleSpeech}
                onMouseEnter={playHoverSound}
                className="p-1.5 rounded-lg bg-red-950/50 hover:bg-red-900/50 text-rose-300 border border-red-500/30 transition-colors"
                title={isMuted ? "Enable Voice Narration" : "Mute Voice"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-slate-400" /> : <Volume2 className="w-3.5 h-3.5 text-red-400 animate-pulse" />}
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  setIsExpanded(false);
                }}
                onMouseEnter={playHoverSound}
                className="p-1.5 rounded-lg bg-red-950/50 hover:bg-red-900/50 text-slate-300 border border-red-500/30 transition-colors"
                title="Minimize Guide"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Context-Aware Collapsible Technical Help/Guide Bubble */}
          {showGuideCallout && (
            <div className="p-2.5 rounded-2xl bg-gradient-to-r from-red-950/80 to-[#1e050c]/90 border border-red-500/40 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200 shadow-lg shadow-red-950/50 relative group">
              <div className="flex items-center justify-between text-[10px] font-bold text-rose-300 uppercase tracking-wide border-b border-red-900/40 pb-1">
                <div className="flex items-center gap-1.5">
                  <Zap className="w-3 h-3 text-red-400 animate-pulse" />
                  <span>KEY TECH HIGHLIGHT</span>
                </div>
                <button
                  onClick={() => setShowGuideCallout(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                  title="Close Guide Bubble"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>

              <p className="text-[11px] text-slate-200 leading-snug font-sans">
                {currentData.keyHighlight}
              </p>

              {/* Contextual Technical Skill Tags */}
              <div className="flex flex-wrap gap-1 pt-0.5">
                {currentData.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-red-900/40 border border-red-500/30 text-[9px] font-mono text-rose-200 font-semibold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 3D Render & Hologram Speech Bubble */}
          <div className="grid grid-cols-12 gap-2 items-center bg-red-950/20 border border-red-500/20 rounded-2xl p-2 relative overflow-hidden">
            {/* 3D Male Developer Canvas */}
            <div
              onClick={handleWave}
              title="Click Lokesh to wave and speak!"
              className="col-span-5 h-[130px] w-full cursor-pointer relative group flex items-center justify-center"
            >
              <div ref={mountRef} className="w-full h-full touch-none" />
              <div className="absolute bottom-1 px-2 py-0.5 rounded-full bg-black/80 text-[9px] text-rose-300 border border-red-500/40 opacity-90 group-hover:opacity-100 transition-opacity font-mono font-semibold tracking-tight shadow-md">
                {touchHint || '👈 Swipe to Navigate 👉'}
              </div>
            </div>

            {/* Speech Commentary */}
            <div className="col-span-7 space-y-1.5 pl-1">
              <div className="flex items-center gap-1 text-[10px] text-rose-300 font-semibold uppercase">
                <Sparkles className="w-3 h-3 text-red-400 shrink-0" />
                <span className="truncate">{currentData.title}</span>
              </div>
              <p className="text-xs text-slate-200 leading-snug font-sans line-clamp-4">
                "{currentData.hint}"
              </p>
            </div>
          </div>

          {/* Navigation Shortcuts & Actions */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-[11px]">
              <button
                onClick={() => setShowNavMenu(!showNavMenu)}
                onMouseEnter={playHoverSound}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/60 border border-red-500/30 text-rose-200 hover:text-white hover:bg-red-900/50 transition-all"
              >
                <Compass className="w-3.5 h-3.5 text-red-400" />
                <span>Quick Tour</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                onMouseEnter={playHoverSound}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-semibold text-[10px] tracking-wide uppercase hover:opacity-90 transition-opacity shadow-md shadow-red-600/30"
              >
                <span>Hire Lokesh</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Tour Popover Menu */}
            {showNavMenu && (
              <div className="p-2 rounded-2xl bg-[#140308] border border-red-500/40 space-y-1 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between px-2 py-1 text-[10px] text-rose-300 border-b border-red-900/40">
                  <span>SELECT SECTION TO JUMP:</span>
                  <button onClick={() => setShowNavMenu(false)}>
                    <X className="w-3.5 h-3.5 text-slate-400 hover:text-white" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1 text-[11px] pt-1">
                  {[
                    { id: 'hero', label: '01 • Hero' },
                    { id: 'about', label: '02 • About' },
                    { id: 'experience', label: '04 • Experience' },
                    { id: 'skills', label: '05 • Skills 3D' },
                    { id: 'projects', label: '06 • Projects' },
                    { id: 'contact', label: '09 • Contact' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        playClickSound();
                        onNavigate(s.id);
                        setShowNavMenu(false);
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-left truncate transition-all ${
                        currentSection === s.id
                          ? 'bg-red-600 text-white font-bold'
                          : 'bg-red-950/40 text-slate-300 hover:bg-red-900/40 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
