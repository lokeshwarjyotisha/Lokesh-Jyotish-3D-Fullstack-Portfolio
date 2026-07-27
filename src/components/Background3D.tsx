import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Background3DProps {
  currentSection: string;
}

const SECTION_THEME_COLORS: Record<string, { primary: number; secondary: number }> = {
  hero: { primary: 0xff1744, secondary: 0xdc2626 },
  about: { primary: 0xef4444, secondary: 0xf43f5e },
  education: { primary: 0xdc2626, secondary: 0x9f1239 },
  experience: { primary: 0xe11d48, secondary: 0xff1744 },
  skills: { primary: 0xf43f5e, secondary: 0xef4444 },
  projects: { primary: 0xff1744, secondary: 0xb91c1c },
  services: { primary: 0xef4444, secondary: 0xfca5a5 },
  achievements: { primary: 0xdc2626, secondary: 0x9f1239 },
  contact: { primary: 0xff1744, secondary: 0xf43f5e },
};

export const Background3D: React.FC<Background3DProps> = ({ currentSection }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const primaryLightRef = useRef<THREE.PointLight | null>(null);
  const secondaryLightRef = useRef<THREE.PointLight | null>(null);

  // Transition theme lights smoothly on section change
  useEffect(() => {
    const theme = SECTION_THEME_COLORS[currentSection] || SECTION_THEME_COLORS.hero;
    if (primaryLightRef.current && secondaryLightRef.current) {
      primaryLightRef.current.color.setHex(theme.primary);
      secondaryLightRef.current.color.setHex(theme.secondary);
    }
  }, [currentSection]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0104, 0.015);

    // Camera Setup
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 30);

    // Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Particle Starfield System
    const particleCount = 2400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const crimsonColor = new THREE.Color('#ff1744');
    const rubyColor = new THREE.Color('#dc2626');
    const roseColor = new THREE.Color('#f43f5e');
    const whiteColor = new THREE.Color('#ffffff');

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 140;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 140;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 140;

      const rand = Math.random();
      let color = whiteColor;
      if (rand < 0.45) color = crimsonColor;
      else if (rand < 0.75) color = rubyColor;
      else if (rand < 0.90) color = roseColor;

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const basePositions = new Float32Array(positions);

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Texture Canvas
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.5, 'rgba(255,23,68,0.5)');
      grad.addColorStop(1, 'rgba(255,23,68,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(8, 8, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    const pTexture = new THREE.CanvasTexture(canvas);

    const pMaterial = new THREE.PointsMaterial({
      size: 1.2,
      vertexColors: true,
      map: pTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const starParticles = new THREE.Points(geometry, pMaterial);
    scene.add(starParticles);

    // Floating Polyhedron Structures
    const polyGroup = new THREE.Group();

    // Main Torus Knot
    const torusGeo = new THREE.TorusKnotGeometry(4.5, 1.3, 120, 16);
    const torusMat = new THREE.MeshPhysicalMaterial({
      color: 0xff1744,
      emissive: 0x881337,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: true
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    torusMesh.position.set(-20, 6, -18);
    polyGroup.add(torusMesh);

    // Floating Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(4, 1);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.1,
      metalness: 0.9,
      wireframe: true
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    icoMesh.position.set(20, -10, -12);
    polyGroup.add(icoMesh);

    // Additional floating 3D Wireframe Orbs
    for (let i = 0; i < 20; i++) {
      const octGeo = new THREE.OctahedronGeometry(Math.random() * 1.8 + 0.6);
      const octMat = new THREE.MeshStandardMaterial({
        color: Math.random() > 0.5 ? 0xff1744 : 0xf43f5e,
        wireframe: true
      });
      const octMesh = new THREE.Mesh(octGeo, octMat);
      octMesh.position.set(
        (Math.random() - 0.5) * 90,
        (Math.random() - 0.5) * 90,
        (Math.random() - 0.5) * 50 - 20
      );
      polyGroup.add(octMesh);
    }

    scene.add(polyGroup);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(140, 48, 0xff1744, 0x3b0712);
    gridHelper.position.y = -24;
    scene.add(gridHelper);

    // Dynamic Lights: Global Red-Tinted Ambient Light Layer + Soft Fill
    const redAmbientLight = new THREE.AmbientLight(0x5a0b18, 1.2); // Subtle global crimson-tinted ambient glow
    scene.add(redAmbientLight);

    const whiteAmbientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(whiteAmbientLight);

    const primaryLight = new THREE.PointLight(0xff1744, 3.5, 90);
    primaryLight.position.set(-12, 22, 12);
    scene.add(primaryLight);
    primaryLightRef.current = primaryLight;

    const secondaryLight = new THREE.PointLight(0xdc2626, 3.5, 90);
    secondaryLight.position.set(12, -22, 12);
    scene.add(secondaryLight);
    secondaryLightRef.current = secondaryLight;

    // Mouse Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop with 60 FPS Frame Rate Throttling
    let animationFrameId: number;
    let clock = new THREE.Clock();
    let deltaAccumulator = 0;
    const targetFpsInterval = 1 / 60; // 60 FPS cap

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      deltaAccumulator += delta;

      if (deltaAccumulator < targetFpsInterval) return;

      const elapsedTime = clock.getElapsedTime();
      deltaAccumulator %= targetFpsInterval;

      // Rotate particle field
      starParticles.rotation.y = elapsedTime * 0.02;
      starParticles.rotation.x = elapsedTime * 0.01;

      // Mouse Proximity Particle Attraction
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const currentPos = posAttr.array as Float32Array;
      const mouseWorldX = mouseX * 45;
      const mouseWorldY = -mouseY * 45;
      const attractionRadius = 38;
      const radiusSq = attractionRadius * attractionRadius;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const bx = basePositions[i3];
        const by = basePositions[i3 + 1];
        const bz = basePositions[i3 + 2];

        const dx = mouseWorldX - bx;
        const dy = mouseWorldY - by;
        const distSq = dx * dx + dy * dy;

        if (distSq < radiusSq && distSq > 0.1) {
          const dist = Math.sqrt(distSq);
          const pullForce = (1 - dist / attractionRadius) * 7.5;
          const targetPx = bx + (dx / dist) * pullForce;
          const targetPy = by + (dy / dist) * pullForce;

          currentPos[i3] += (targetPx - currentPos[i3]) * 0.12;
          currentPos[i3 + 1] += (targetPy - currentPos[i3 + 1]) * 0.12;
        } else {
          currentPos[i3] += (bx - currentPos[i3]) * 0.08;
          currentPos[i3 + 1] += (by - currentPos[i3 + 1]) * 0.08;
        }
      }
      posAttr.needsUpdate = true;

      // Rotate polyhedrons
      torusMesh.rotation.x = elapsedTime * 0.25;
      torusMesh.rotation.y = elapsedTime * 0.35;

      icoMesh.rotation.x = elapsedTime * 0.2;
      icoMesh.rotation.z = elapsedTime * 0.25;

      polyGroup.children.forEach((child, idx) => {
        if (child !== torusMesh && child !== icoMesh) {
          child.rotation.x += 0.01;
          child.rotation.y += 0.01;
          child.position.y += Math.sin(elapsedTime + idx) * 0.012;
        }
      });

      // Smooth camera interpolation based on mouse
      targetX += (mouseX * 5 - targetX) * 0.05;
      targetY += (-mouseY * 5 - targetY) * 0.05;

      camera.position.x = targetX;
      camera.position.y = targetY;
      camera.lookAt(0, 0, 0);

      // Light intensity subtle pulsing
      if (primaryLightRef.current) {
        primaryLightRef.current.intensity = 3.0 + Math.sin(elapsedTime * 2.5) * 0.8;
      }
      if (secondaryLightRef.current) {
        secondaryLightRef.current.intensity = 3.0 + Math.cos(elapsedTime * 2.5) * 0.8;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      pMaterial.dispose();
      pTexture.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#060103]"
      aria-hidden="true"
    />
  );
};
