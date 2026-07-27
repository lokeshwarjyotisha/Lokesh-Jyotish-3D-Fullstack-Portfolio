import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Cpu, Sparkles, Code2, Layers, CheckCircle2 } from 'lucide-react';
import { SKILLS_DATA, ALL_SKILLS_LIST } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/sound';

interface SkillDetails {
  level: number;
  color: string;
  category: string;
}

const SKILL_DETAILS_MAP: Record<string, SkillDetails> = {
  'HTML': { level: 98, color: '#e34f26', category: 'Frontend' },
  'CSS': { level: 98, color: '#1572b6', category: 'Frontend' },
  'JavaScript': { level: 95, color: '#f7df1e', category: 'Frontend' },
  'React': { level: 92, color: '#61dafb', category: 'Frontend' },
  'PHP': { level: 95, color: '#777bb4', category: 'Backend' },
  'Laravel': { level: 90, color: '#ff2d20', category: 'Backend' },
  'MySQL': { level: 92, color: '#00758f', category: 'Backend' },
  'Tailwind CSS': { level: 95, color: '#38bdf8', category: 'Frontend' },
  'Python': { level: 75, color: '#3776ab', category: 'Backend' },
  'Git': { level: 92, color: '#f05032', category: 'Tools' },
  'GitHub': { level: 92, color: '#f87171', category: 'Tools' },
  'Three.js': { level: 85, color: '#a855f7', category: '3D Graphics' },
  'GSAP': { level: 90, color: '#ec4899', category: 'Animation' },
  'Framer Motion': { level: 88, color: '#f43f5e', category: 'Animation' },
  'REST API': { level: 95, color: '#10b981', category: 'Backend' },
  'Responsive Design': { level: 98, color: '#3b82f6', category: 'Architecture' }
};

const getSkillDetails = (skillName: string): SkillDetails => {
  if (SKILL_DETAILS_MAP[skillName]) {
    return SKILL_DETAILS_MAP[skillName];
  }
  for (const cat of SKILLS_DATA) {
    const matched = cat.skills.find(s => s.name.toLowerCase().includes(skillName.toLowerCase()) || skillName.toLowerCase().includes(s.name.toLowerCase()));
    if (matched) {
      return {
        level: matched.level,
        color: matched.color || '#ef4444',
        category: cat.category.split(' ')[0]
      };
    }
  }
  return { level: 90, color: '#ef4444', category: 'Core Skill' };
};

interface HoveredSkillInfo {
  name: string;
  category: string;
  level: number;
  color: string;
  x: number;
  y: number;
}

export const Skills3DSphere: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(ALL_SKILLS_LIST[0]);
  const [hoveredSkillInfo, setHoveredSkillInfo] = useState<HoveredSkillInfo | null>(null);
  const lastHoveredRef = useRef<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 18;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for 3D Sphere Nodes
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // Glowing Central Wireframe Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(7, 2);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xff1744,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const wireSphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphereGroup.add(wireSphere);

    // Create Canvas Text Sprites for each skill in ALL_SKILLS_LIST
    const skillCount = ALL_SKILLS_LIST.length;
    const radius = 7;

    ALL_SKILLS_LIST.forEach((skillName, i) => {
      // Fibonacci sphere node placement
      const phi = Math.acos(-1 + (2 * i) / skillCount);
      const theta = Math.sqrt(skillCount * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      // Canvas Texture for 3D Label
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'rgba(13, 2, 5, 0.9)';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        
        // Rounded rectangle background
        ctx.beginPath();
        ctx.roundRect(8, 8, 240, 48, 12);
        ctx.fill();
        ctx.stroke();

        // Text
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(skillName, 128, 32);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.generateMipmaps = false;
      texture.minFilter = THREE.LinearFilter;
      
      const spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        blending: THREE.AdditiveBlending
      });

      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(x, y, z);
      sprite.scale.set(3.5, 0.88, 1);
      sprite.userData = { skillName };
      sphereGroup.add(sprite);
    });

    // Raycaster for 3D Node Hover Detection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mouseXNorm = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const mouseYNorm = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      mouseX = mouseXNorm;
      mouseY = mouseYNorm;

      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      // Raycast against sprites
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(sphereGroup.children);

      let foundSprite = false;
      for (const intersect of intersects) {
        if (intersect.object instanceof THREE.Sprite && intersect.object.userData.skillName) {
          const sprite = intersect.object;
          const skillName = sprite.userData.skillName as string;
          foundSprite = true;

          if (lastHoveredRef.current !== skillName) {
            lastHoveredRef.current = skillName;
            playHoverSound();
            setActiveSkill(skillName);
          }

          // Compute 2D position relative to container
          const worldPos = new THREE.Vector3();
          sprite.getWorldPosition(worldPos);
          worldPos.project(camera);

          const screenX = (worldPos.x * 0.5 + 0.5) * container.clientWidth;
          const screenY = (-(worldPos.y * 0.5) + 0.5) * container.clientHeight;

          const details = getSkillDetails(skillName);
          setHoveredSkillInfo({
            name: skillName,
            category: details.category,
            level: details.level,
            color: details.color,
            x: screenX,
            y: screenY
          });
          break;
        }
      }

      if (!foundSprite) {
        if (lastHoveredRef.current !== null) {
          lastHoveredRef.current = null;
          setHoveredSkillInfo(null);
        }
      }
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Animation Loop with 60 FPS Frame Rate Throttling
    let animId: number;
    let clock = new THREE.Clock();
    let deltaAccumulator = 0;
    const targetFpsInterval = 1 / 60; // 60 FPS cap

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      deltaAccumulator += delta;

      if (deltaAccumulator < targetFpsInterval) return;

      deltaAccumulator %= targetFpsInterval;

      // Auto rotation + Mouse momentum
      targetRotationY += 0.005 + mouseX * 0.01;
      targetRotationX += mouseY * 0.01;

      sphereGroup.rotation.y = targetRotationY;
      sphereGroup.rotation.x = targetRotationX;

      // Animate sprite scales for active/hovered node
      sphereGroup.children.forEach((child) => {
        if (child instanceof THREE.Sprite) {
          if (child.userData.skillName === lastHoveredRef.current) {
            child.scale.lerp(new THREE.Vector3(4.3, 1.08, 1), 0.2);
          } else {
            child.scale.lerp(new THREE.Vector3(3.5, 0.88, 1), 0.2);
          }
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
    };
  }, []);

  return (
    <section id="skills" className="py-28 px-6 relative z-10 border-b border-red-900/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <Cpu className="w-3.5 h-3.5 text-red-400" />
            <span>[ 05 • TECHNICAL MATRIX & 3D SPHERE ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Interactive Skill Universe
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Hover over any 3D node to inspect real-time proficiency & tech stack metrics.
          </p>
        </div>

        {/* Grid: 3D Canvas on Left, Skill Categories on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center gsap-reveal">
          {/* 3D Sphere Canvas Container */}
          <div className="lg:col-span-6 bg-[#0d0205]/90 border border-red-500/30 rounded-3xl p-4 backdrop-blur-2xl relative shadow-2xl shadow-red-950/50 overflow-hidden min-h-[420px] flex items-center justify-center">
            {/* Mont-Fort Corner Crosshairs */}
            <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute bottom-3 left-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute bottom-3 right-3 text-red-500/60 font-mono text-xs">+</span>

            <div className="absolute top-4 left-4 z-10 text-[11px] font-mono text-rose-300 flex items-center gap-2 bg-black/70 px-3 py-1 rounded-full border border-red-500/40">
              <Sparkles className="w-3 h-3 text-red-400 animate-pulse" />
              <span>[ 3D WEBGL TAG ORBIT ]</span>
            </div>

            {/* 2D Glass-morphism Tooltip for Hovered Skill Node */}
            {hoveredSkillInfo && (
              <div
                style={{
                  left: `${Math.min(Math.max(hoveredSkillInfo.x, 90), 380)}px`,
                  top: `${Math.min(Math.max(hoveredSkillInfo.y - 70, 45), 330)}px`,
                }}
                className="absolute z-30 pointer-events-none transform -translate-x-1/2 -translate-y-full transition-all duration-150 ease-out animate-in fade-in zoom-in-95"
              >
                <div className="bg-[#0f0307]/90 backdrop-blur-xl border border-red-500/60 p-3.5 rounded-2xl shadow-2xl shadow-red-950/90 w-52 space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2 border-b border-red-900/50 pb-2">
                    <span className="font-bold text-white font-serif flex items-center gap-2 text-sm">
                      <span
                        className="w-2.5 h-2.5 rounded-full animate-pulse inline-block shadow-sm shadow-red-500"
                        style={{ backgroundColor: hoveredSkillInfo.color }}
                      />
                      {hoveredSkillInfo.name}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9px] bg-red-950/90 border border-red-500/40 text-rose-300 font-semibold tracking-wider uppercase">
                      {hoveredSkillInfo.category}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-slate-300 font-semibold">
                      <span>Proficiency</span>
                      <span className="text-rose-300 font-bold">{hoveredSkillInfo.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-red-950/80 rounded-full overflow-hidden border border-red-900/60 p-0.5">
                      <div
                        className="h-full rounded-full transition-all duration-500 shadow-sm"
                        style={{
                          width: `${hoveredSkillInfo.level}%`,
                          backgroundColor: hoveredSkillInfo.color
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={mountRef} data-cursor="ORBIT" className="w-full h-[400px] cursor-grab active:cursor-grabbing" />
          </div>

          {/* Categorized Progress Skill Cards */}
          <div className="lg:col-span-6 space-y-6 font-mono">
            {SKILLS_DATA.map((cat, idx) => (
              <div
                key={idx}
                className="bg-red-950/20 border border-red-500/20 rounded-2xl p-6 backdrop-blur-xl space-y-4 hover:border-red-500/50 transition-colors"
              >
                <div className="flex items-center justify-between border-b border-red-900/40 pb-3">
                  <h3 className="text-base font-bold text-white font-serif flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    [ {cat.category} ]
                  </h3>
                  <span className="text-xs text-rose-300">{cat.skills.length} Mastered</span>
                </div>

                <div className="space-y-3">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      onMouseEnter={() => {
                        playHoverSound();
                        setActiveSkill(skill.name);
                        lastHoveredRef.current = skill.name;
                        const details = getSkillDetails(skill.name);
                        setHoveredSkillInfo({
                          name: skill.name,
                          category: cat.category.split(' ')[0],
                          level: skill.level,
                          color: skill.color || details.color,
                          x: 200,
                          y: 180
                        });
                      }}
                      onMouseLeave={() => {
                        if (lastHoveredRef.current === skill.name) {
                          lastHoveredRef.current = null;
                          setHoveredSkillInfo(null);
                        }
                      }}
                      data-cursor="SKILL"
                      className="space-y-1 group cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-200 group-hover:text-rose-300 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-slate-400">{skill.level}%</span>
                      </div>

                      <div className="w-full h-1.5 bg-red-950/60 rounded-full overflow-hidden border border-red-900/30">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${skill.level}%`,
                            backgroundColor: skill.color && skill.color !== '#8b5cf6' && skill.color !== '#38bdf8' ? skill.color : '#ef4444'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

