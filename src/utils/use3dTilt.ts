import React from 'react';
import gsap from 'gsap';

/**
 * GSAP-driven 3D magnetic tilt handler for cards
 * Smoothly tilts cards toward the user's cursor with 3D perspective
 */
export const handleCard3dTilt = (
  e: React.MouseEvent<HTMLDivElement>,
  maxTiltAngle = 12
) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();

  // Normalize mouse coordinates from -1 to 1 relative to card center
  const mouseX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
  const mouseY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

  gsap.to(card, {
    rotateY: mouseX * maxTiltAngle,
    rotateX: -mouseY * maxTiltAngle,
    transformPerspective: 1000,
    transformOrigin: 'center center',
    ease: 'power2.out',
    duration: 0.3,
    overwrite: 'auto',
  });
};

export const handleCard3dReset = (e: React.MouseEvent<HTMLDivElement>) => {
  const card = e.currentTarget;
  gsap.to(card, {
    rotateY: 0,
    rotateX: 0,
    ease: 'power3.out',
    duration: 0.6,
    overwrite: 'auto',
  });
};
