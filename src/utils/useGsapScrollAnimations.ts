import { useEffect } from 'react';
import gsap from 'gsap';

export const useGsapScrollAnimations = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // IntersectionObserver for general reveals
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;

            if (target.classList.contains('gsap-reveal-scale')) {
              gsap.to(target, {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.85,
                ease: 'back.out(1.2)',
              });
            } else if (target.classList.contains('gsap-reveal-left')) {
              gsap.to(target, {
                opacity: 1,
                x: 0,
                duration: 0.85,
                ease: 'power3.out',
              });
            } else if (target.classList.contains('gsap-reveal-right')) {
              gsap.to(target, {
                opacity: 1,
                x: 0,
                duration: 0.85,
                ease: 'power3.out',
              });
            } else if (target.classList.contains('gsap-stagger-container')) {
              const items = target.querySelectorAll('.gsap-stagger-item');
              gsap.to(items, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
              });
            } else {
              // Default .gsap-reveal
              gsap.to(target, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
              });
            }

            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.12 }
    );

    // Initial setup for standard reveals
    document.querySelectorAll('.gsap-reveal').forEach((el) => {
      gsap.set(el, { opacity: 0, y: 40 });
      observer.observe(el);
    });

    // Setup for scale reveals
    document.querySelectorAll('.gsap-reveal-scale').forEach((el) => {
      gsap.set(el, { opacity: 0, scale: 0.88, y: 20 });
      observer.observe(el);
    });

    // Setup for slide left reveals
    document.querySelectorAll('.gsap-reveal-left').forEach((el) => {
      gsap.set(el, { opacity: 0, x: -50 });
      observer.observe(el);
    });

    // Setup for slide right reveals
    document.querySelectorAll('.gsap-reveal-right').forEach((el) => {
      gsap.set(el, { opacity: 0, x: 50 });
      observer.observe(el);
    });

    // Setup for stagger containers
    document.querySelectorAll('.gsap-stagger-container').forEach((container) => {
      const items = container.querySelectorAll('.gsap-stagger-item');
      gsap.set(items, { opacity: 0, y: 35, scale: 0.95 });
      observer.observe(container);
    });

    return () => observer.disconnect();
  }, []);
};
