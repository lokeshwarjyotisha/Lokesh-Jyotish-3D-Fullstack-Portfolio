import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { Volume2, VolumeX, Sparkles, MessageSquare } from 'lucide-react';
import { speakText, toggleSpeech, isSpeechEnabled } from '../utils/speech';
import { playClickSound } from '../utils/sound';
import { getDracoGLTFLoader } from '../utils/dracoModelLoader';
import { REGION_CONTENT, getCurrentRegionDetails, subscribeRegionChange } from '../utils/localization';

interface DeveloperWorkstation3DProps {
  currentSection: string;
}

export const DeveloperWorkstation3D: React.FC<DeveloperWorkstation3DProps> = ({ currentSection }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [speechMuted, setSpeechMuted] = useState(!isSpeechEnabled());
  const [regionDetails, setRegionDetails] = useState(getCurrentRegionDetails());

  useEffect(() => {
    return subscribeRegionChange((newRegion, details) => {
      setRegionDetails({ region: newRegion, ...details });
    });
  }, []);

  const region = regionDetails.region;
  const currentData = REGION_CONTENT[region][currentSection] || REGION_CONTENT[region].hero;
  const [speechBubbleText, setSpeechBubbleText] = useState(currentData.hint);
  const [isWaving, setIsWaving] = useState(false);
  const isWavingRef = useRef(false);
  const currentSectionRef = useRef(currentSection);

  useEffect(() => {
    currentSectionRef.current = currentSection;
  }, [currentSection]);

  useEffect(() => {
    setSpeechBubbleText(currentData.hint);
  }, [currentData.hint]);

  const rightArmRef = useRef<THREE.Group | null>(null);
  const leftArmRef = useRef<THREE.Group | null>(null);
  const headRef = useRef<THREE.Group | null>(null);
  const monitorTextTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Helper to draw monitor code screen only when section changes or cursor blinks
  const updateScreenContent = useCallback((sectionKey: string, blinkCursor: boolean = false) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#080204';
    ctx.fillRect(0, 0, 512, 256);

    // Code editor header
    ctx.fillStyle = '#1c080d';
    ctx.fillRect(0, 0, 512, 32);
    ctx.fillStyle = '#ff1744'; ctx.beginPath(); ctx.arc(16, 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff8800'; ctx.beginPath(); ctx.arc(32, 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#27c93f'; ctx.beginPath(); ctx.arc(48, 16, 5, 0, Math.PI * 2); ctx.fill();

    // File name
    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('⚡ LOKESH_WORKSTATION.TSX', 65, 22);

    // Code lines
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('const developer = {', 24, 70);

    ctx.fillStyle = '#fca5a5';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('  name: "Hi, I am Lokesh Jyotish",', 24, 105);

    ctx.fillStyle = '#f43f5e';
    ctx.font = '18px monospace';
    ctx.fillText('  role: "Full Stack Web Developer",', 24, 140);

    ctx.fillStyle = '#dc2626';
    ctx.font = '18px monospace';
    ctx.fillText(`  section: "${sectionKey.toUpperCase()}",`, 24, 175);

    ctx.fillStyle = '#fbbf24';
    ctx.font = '18px monospace';
    ctx.fillText(`  status: "60FPS Optimized ${blinkCursor ? '|' : ' '}"`, 24, 210);

    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('};', 24, 240);

    if (monitorTextTextureRef.current) {
      monitorTextTextureRef.current.needsUpdate = true;
    }
  }, []);

  // Trigger voice narration and hand animation on section change
  useEffect(() => {
    setSpeechBubbleText(currentData.hint);
    
    setIsWaving(true);
    isWavingRef.current = true;
    const timer = setTimeout(() => {
      setIsWaving(false);
      isWavingRef.current = false;
    }, 2500);

    speakText(currentData.speech, region);
    updateScreenContent(currentSection, true);

    return () => clearTimeout(timer);
  }, [currentSection, currentData, region, updateScreenContent]);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Detect mobile / low-power hardware
    const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent);

    // Pre-warm Draco GLTF WASM Decoder Engine
    getDracoGLTFLoader();

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 3.8);
    camera.lookAt(0, 0.9, 0);

    // Renderer Setup with DPR clamping & performance hints
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.0 : 1.5));
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const deskLight = new THREE.PointLight(0xef4444, 2.5, 8);
    deskLight.position.set(0, 2, 0.5);
    scene.add(deskLight);

    const redSpot = new THREE.SpotLight(0xdc2626, 3.5, 10, Math.PI / 4, 0.5);
    redSpot.position.set(-2, 3, 2);
    if (!isMobile) {
      redSpot.castShadow = true;
      redSpot.shadow.mapSize.width = 512;
      redSpot.shadow.mapSize.height = 512;
      redSpot.shadow.bias = -0.0005;
    }
    scene.add(redSpot);

    // Screen Canvas Texture - Power of two size (512x256) for GPU compression
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    canvasRef.current = canvas;

    const screenTexture = new THREE.CanvasTexture(canvas);
    screenTexture.generateMipmaps = false;
    screenTexture.minFilter = THREE.LinearFilter;
    monitorTextTextureRef.current = screenTexture;

    // Initial draw
    updateScreenContent(currentSection, true);

    // ---------------- WORKSTATION FURNITURE (STATIC OPTIMIZED) ----------------
    // Desk Surface
    const deskGeo = new THREE.BoxGeometry(2.4, 0.08, 1.2);
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x180509, roughness: 0.3, metalness: 0.8 });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(0, 0.75, 0);
    desk.receiveShadow = !isMobile;
    desk.matrixAutoUpdate = false;
    desk.updateMatrix();
    scene.add(desk);

    // Desk Legs
    const legGeo = new THREE.BoxGeometry(0.08, 0.75, 1.1);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x2e080f, metalness: 0.9 });
    
    const legLeft = new THREE.Mesh(legGeo, legMat);
    legLeft.position.set(-1.1, 0.375, 0);
    legLeft.matrixAutoUpdate = false;
    legLeft.updateMatrix();
    scene.add(legLeft);

    const legRight = new THREE.Mesh(legGeo, legMat);
    legRight.position.set(1.1, 0.375, 0);
    legRight.matrixAutoUpdate = false;
    legRight.updateMatrix();
    scene.add(legRight);

    // Monitor Display
    const monitorGeo = new THREE.BoxGeometry(1.4, 0.8, 0.04);
    const monitorMat = new THREE.MeshStandardMaterial({ color: 0x1f060b });
    const screenGeo = new THREE.PlaneGeometry(1.34, 0.74);
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTexture });

    const monitor = new THREE.Mesh(monitorGeo, monitorMat);
    monitor.position.set(0, 1.3, -0.3);
    monitor.matrixAutoUpdate = false;
    monitor.updateMatrix();
    scene.add(monitor);

    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.3, -0.27);
    scene.add(screenMesh);

    // Monitor Stand
    const standGeo = new THREE.CylinderGeometry(0.04, 0.06, 0.25, 12);
    const standMat = new THREE.MeshStandardMaterial({ color: 0x3d0b13, metalness: 0.8 });
    const stand = new THREE.Mesh(standGeo, standMat);
    stand.position.set(0, 0.875, -0.3);
    stand.matrixAutoUpdate = false;
    stand.updateMatrix();
    scene.add(stand);

    // RGB Keyboard
    const kbGeo = new THREE.BoxGeometry(0.7, 0.02, 0.24);
    const kbMat = new THREE.MeshStandardMaterial({ color: 0x1c060a, roughness: 0.4 });
    const keyboard = new THREE.Mesh(kbGeo, kbMat);
    keyboard.position.set(0, 0.8, 0.2);
    keyboard.matrixAutoUpdate = false;
    keyboard.updateMatrix();
    scene.add(keyboard);

    // RGB Light Strip on Keyboard
    const rgbStripGeo = new THREE.BoxGeometry(0.68, 0.005, 0.22);
    const rgbMat = new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true });
    const rgbStrip = new THREE.Mesh(rgbStripGeo, rgbMat);
    rgbStrip.position.set(0, 0.81, 0.2);
    scene.add(rgbStrip);

    // Coffee Mug
    const mugGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.12, 12);
    const mugMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.2 });
    const mug = new THREE.Mesh(mugGeo, mugMat);
    mug.position.set(0.7, 0.85, 0.1);
    mug.matrixAutoUpdate = false;
    mug.updateMatrix();
    scene.add(mug);

    // ---------------- DEVELOPER 3D MALE CHARACTER ----------------
    const charGroup = new THREE.Group();
    charGroup.position.set(0, 0, 0.65);

    // Chair
    const chairSeat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.35, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: 0x2a080f })
    );
    chairSeat.position.set(0, 0.5, 0);
    chairSeat.matrixAutoUpdate = false;
    chairSeat.updateMatrix();
    charGroup.add(chairSeat);

    const chairBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.8, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x1f060b })
    );
    chairBack.position.set(0, 0.9, 0.3);
    chairBack.matrixAutoUpdate = false;
    chairBack.updateMatrix();
    charGroup.add(chairBack);

    // Developer Torso (Hoodie)
    const torsoGeo = new THREE.BoxGeometry(0.55, 0.65, 0.3);
    const hoodieMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.7 });
    const torso = new THREE.Mesh(torsoGeo, hoodieMat);
    torso.position.set(0, 0.9, 0);
    torso.matrixAutoUpdate = false;
    torso.updateMatrix();
    charGroup.add(torso);

    // Head Group (Head + Hair + Glasses)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.35, 0);
    headRef.current = headGroup;

    const headGeo = new THREE.SphereGeometry(0.18, 24, 24);
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffdbac, roughness: 0.8 });
    const head = new THREE.Mesh(headGeo, skinMat);
    headGroup.add(head);

    // Hair
    const hairGeo = new THREE.SphereGeometry(0.19, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 });
    const hair = new THREE.Mesh(hairGeo, hairMat);
    hair.position.set(0, 0.02, 0);
    headGroup.add(hair);

    // Glasses
    const glassFrameGeo = new THREE.TorusGeometry(0.06, 0.01, 8, 16);
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x000000, metalness: 0.9 });
    const glassL = new THREE.Mesh(glassFrameGeo, glassMat);
    glassL.position.set(-0.07, 0.02, -0.17);
    headGroup.add(glassL);

    const glassR = new THREE.Mesh(glassFrameGeo, glassMat);
    glassR.position.set(0.07, 0.02, -0.17);
    headGroup.add(glassR);

    charGroup.add(headGroup);

    // Left Arm (Typing on Keyboard)
    const armGeo = new THREE.CylinderGeometry(0.05, 0.04, 0.45, 12);
    const armMat = new THREE.MeshStandardMaterial({ color: 0x9f1239 });
    
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.3, 1.1, 0);
    const leftArm = new THREE.Mesh(armGeo, armMat);
    leftArm.rotation.z = Math.PI / 4;
    leftArm.rotation.x = -Math.PI / 3;
    leftArmGroup.add(leftArm);
    charGroup.add(leftArmGroup);
    leftArmRef.current = leftArmGroup;

    // Right Arm (Typing / Waving)
    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.3, 1.1, 0);
    const rightArm = new THREE.Mesh(armGeo, armMat);
    rightArm.rotation.z = -Math.PI / 4;
    rightArm.rotation.x = -Math.PI / 3;
    rightArmGroup.add(rightArm);
    charGroup.add(rightArmGroup);
    rightArmRef.current = rightArmGroup;

    scene.add(charGroup);

    // Touch gesture variables
    let touchStartX = 0;
    let touchStartY = 0;
    let isTouchSwiping = false;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        isTouchSwiping = true;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouchSwiping || e.touches.length !== 1) return;
      const diffX = e.touches[0].clientX - touchStartX;
      // Gently orbit scene with touch drag
      scene.rotation.y = diffX * 0.005;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isTouchSwiping) return;
      isTouchSwiping = false;
      const endX = e.changedTouches[0]?.clientX || touchStartX;
      const diffX = endX - touchStartX;
      if (Math.abs(diffX) > 40) {
        setIsWaving(true);
        setTimeout(() => setIsWaving(false), 2000);
      }
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchend', handleTouchEnd);

    // ---------------- ANIMATION LOOP WITH 60FPS FRAME RATE THROTTLING ----------------
    let animationFrameId: number;
    let clock = new THREE.Clock();
    let deltaAccumulator = 0;
    const targetFpsInterval = 1 / 60; // Target 60 FPS cap
    let blinkTimer = 0;
    let cursorState = true;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      deltaAccumulator += delta;

      // Throttle rendering to ~60 FPS budget
      if (deltaAccumulator < targetFpsInterval) return;

      const elapsedTime = clock.getElapsedTime();

      // Periodically toggle screen cursor blink every 600ms without heavy redraw
      blinkTimer += deltaAccumulator;
      if (blinkTimer > 0.6) {
        blinkTimer = 0;
        cursorState = !cursorState;
        updateScreenContent(currentSectionRef.current, cursorState);
      }

      deltaAccumulator %= targetFpsInterval;

      // Typing animation (arms jiggle over keyboard)
      if (leftArmRef.current && rightArmRef.current && !isWavingRef.current) {
        leftArmRef.current.position.y = 1.1 + Math.sin(elapsedTime * 10) * 0.012;
        rightArmRef.current.position.y = 1.1 + Math.cos(elapsedTime * 10) * 0.012;
      }

      // Waving hand gesture
      if (rightArmRef.current && isWavingRef.current) {
        rightArmRef.current.rotation.x = Math.sin(elapsedTime * 8) * 0.25;
        rightArmRef.current.rotation.z = -1.2 + Math.cos(elapsedTime * 8) * 0.35;
      } else if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -Math.PI / 3;
        rightArmRef.current.rotation.z = -Math.PI / 4;
      }

      // Gentle head wobble
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(elapsedTime * 1.8) * 0.12;
        headRef.current.rotation.x = Math.cos(elapsedTime * 1.2) * 0.04;
      }

      // RGB keyboard color cycle
      rgbMat.color.setHSL((elapsedTime * 0.15) % 1, 0.8, 0.5);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      screenTexture.dispose();
      deskGeo.dispose();
      deskMat.dispose();
      legGeo.dispose();
      legMat.dispose();
      monitorGeo.dispose();
      monitorMat.dispose();
      screenGeo.dispose();
      screenMat.dispose();
      standGeo.dispose();
      standMat.dispose();
      kbGeo.dispose();
      kbMat.dispose();
      rgbStripGeo.dispose();
      rgbMat.dispose();
      mugGeo.dispose();
      mugMat.dispose();
      headGeo.dispose();
      skinMat.dispose();
      hairGeo.dispose();
      hairMat.dispose();
      glassFrameGeo.dispose();
      glassMat.dispose();
      armGeo.dispose();
      armMat.dispose();
    };
  }, [updateScreenContent]);

  const handleToggleSpeech = () => {
    playClickSound();
    const isMuted = !toggleSpeech();
    setSpeechMuted(isMuted);
    if (!isMuted) {
      speakText(currentData.speech, region);
    }
  };

  return (
    <div className="relative w-full h-[320px] sm:h-[400px] bg-gradient-to-b from-[#18040a]/90 to-[#070204]/95 border border-red-500/40 rounded-3xl overflow-hidden shadow-2xl shadow-red-950/50 backdrop-blur-xl group">
      {/* 3D WebGL Canvas Mounting Point */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Hologram Speech Bubble */}
      <div className="absolute top-4 left-4 right-4 sm:left-6 sm:right-[180px] bg-[#0d0205]/85 border border-rose-500/50 rounded-2xl p-3 sm:p-4 backdrop-blur-md shadow-2xl shadow-red-950/60 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
        <div className="p-2 rounded-xl bg-red-500/20 text-red-400 shrink-0 mt-0.5 border border-red-500/30">
          <MessageSquare className="w-4 h-4 animate-bounce" />
        </div>
        <div className="min-w-0 flex-1 space-y-0.5">
          <span className="text-[10px] font-mono tracking-wider text-rose-300 uppercase font-semibold flex items-center gap-1">
            <span>AI Voice Companion</span>
            <Sparkles className="w-3 h-3 text-red-400" />
          </span>
          <p className="text-xs sm:text-sm font-medium text-white italic leading-snug">
            "{speechBubbleText}"
          </p>
        </div>
      </div>

      {/* Audio Mute/Voice Control Button */}
      <button
        onClick={handleToggleSpeech}
        className="absolute top-4 right-4 p-3 rounded-2xl bg-red-950/60 hover:bg-red-900/60 border border-red-500/50 text-white transition-all shadow-lg backdrop-blur-md flex items-center gap-2 text-xs font-mono"
        title={speechMuted ? "Unmute Voice Narration" : "Mute Voice Narration"}
      >
        {speechMuted ? (
          <>
            <VolumeX className="w-4 h-4 text-slate-400" />
            <span className="hidden sm:inline">Voice Off</span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-red-400 animate-pulse" />
            <span className="hidden sm:inline text-rose-300">Speaking</span>
          </>
        )}
      </button>

      {/* Screen Overlay Badge */}
      <div className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full bg-red-950/70 border border-red-500/40 text-[11px] font-mono text-rose-200 backdrop-blur-md flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
        <span>Live 3D Workstation (60 FPS Mode)</span>
      </div>
    </div>
  );
};

