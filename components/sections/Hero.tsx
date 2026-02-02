'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { getAssetPath } from '@/lib/paths';
import type { HeroData } from '@/lib/api';

interface HeroProps {
  hero: HeroData;
}

export default function Hero({ hero }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const backgroundScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);

  const [particles, setParticles] = useState<
    Array<{
      left: number;
      top: number;
      size: number;
      opacity: number;
      delay: number;
      duration: number;
      driftX: number;
      rotate: number;
      type: 'dandelion' | 'insect';
    }>
  >([]);
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const particlesContainerRef = useRef<HTMLDivElement>(null);
  const [windEffects, setWindEffects] = useState<Array<{ x: number; y: number }>>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const getBaseSize = () => {
      const vw = window.innerWidth;
      if (vw < 640) return { min: 80, max: 160 };
      if (vw < 1024) return { min: 120, max: 240 };
      return { min: 160, max: 320 };
    };
    
    const { min, max } = getBaseSize();
    const particleCount = window.innerWidth < 640 ? 54 : 84;
    
    const particleTypes: Array<'dandelion' | 'insect'> = ['dandelion', 'insect'];
    const nextParticles = Array.from({ length: particleCount }, () => {
      const zone = Math.random();
      let left: number;
      let top: number;
      
      if (zone < 0.5) {
        left = Math.random() * 40 + 60;
        top = Math.random() * 100;
      } else if (zone < 0.8) {
        left = Math.random() * 100;
        top = Math.random() * 40;
      } else {
        left = Math.random() * 40 + 60;
        top = Math.random() * 40;
      }
      
      return {
        left,
        top,
        size: Math.random() * (max - min) + min,
        opacity: 0.23275,
        delay: Math.random() * 4,
        duration: Math.random() * 18 + 18,
        driftX: (Math.random() - 0.5) * 280,
        rotate: (Math.random() - 0.5) * 240,
        type: particleTypes[Math.floor(Math.random() * particleTypes.length)] as 'dandelion' | 'insect',
      };
    });
    setParticles(nextParticles);
  }, []);

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      setMousePosition({ x, y });
    };

    const container = containerRef.current;
    container.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
    };
  }, [prefersReducedMotion]);

  const scrollValue = useTransform(scrollYProgress, (latest) => latest);
  const [currentScrollValue, setCurrentScrollValue] = useState(0);
  
  useEffect(() => {
    const unsubscribe = scrollValue.on('change', (latest) => {
      setCurrentScrollValue(latest);
    });
    return () => unsubscribe();
  }, [scrollValue]);
  
  useEffect(() => {
    if (particles.length === 0 || !containerRef.current) return;
    
    const updateWindEffects = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      
      const newWindEffects = particles.map((particle) => {
        const particleX = (particle.left / 100) * rect.width;
        const particleY = (particle.top / 100) * rect.height;
        
        const dx = mousePosition.x - particleX;
        const dy = mousePosition.y - particleY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        const maxWindDistance = 400 + particle.size;
        
        let windX = 0;
        let windY = 0;
        
        if (distance > 0 && distance <= maxWindDistance) {
          const strength = 1 - (distance / maxWindDistance);
          const windForce = strength * strength * 4500;
          
          const angle = Math.atan2(dy, dx);
          windX = Math.cos(angle + Math.PI) * windForce;
          windY = Math.sin(angle + Math.PI) * windForce;
        }
        
        const scrollEffect = currentScrollValue * 20;
        windY -= scrollEffect;
        
        return { x: windX, y: windY };
      });
      
      setWindEffects(newWindEffects);
    };
    
    updateWindEffects();
  }, [particles, mousePosition, currentScrollValue]);

  const DandelionSeed = () => (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="w-full h-full">
      <path
        d="M32 56V22"
        stroke="rgba(255, 255, 255, 1)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M32 22c-6 0-10 4-14 8M32 22c6 0 10 4 14 8M32 22c-4-4-8-6-12-6M32 22c4-4 8-6 12-6"
        stroke="rgba(255, 255, 255, 1)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="18" r="5" fill="rgba(255, 255, 255, 1)" />
    </svg>
  );

  const InsectParticle = () => (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="w-full h-full">
      <ellipse cx="16" cy="16" rx="6" ry="4" fill="rgba(255, 255, 255, 1)" />
      <circle cx="14" cy="15" r="2" fill="rgba(255, 255, 255, 1)" />
      <circle cx="18" cy="15" r="2" fill="rgba(255, 255, 255, 1)" />
      <path d="M12 16 Q16 14 20 16" stroke="rgba(255, 255, 255, 1)" strokeWidth="2" fill="none" />
      <path d="M12 18 Q16 20 20 18" stroke="rgba(255, 255, 255, 1)" strokeWidth="2" fill="none" />
    </svg>
  );

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Layer */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ 
          y: backgroundScrollY,
        }}
        animate={prefersReducedMotion ? {} : { scale: [1, 1.03, 1] }}
        transition={{
          duration: 36,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Image
          src={getAssetPath(hero.backgroundImage)}
          alt={`${hero.title} ${hero.titleHighlight}`}
          fill
          className="object-cover object-[center_30%]"
          priority
          quality={85}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-cream/30 via-neutral-cream/10 to-neutral-cream/25" />
        <div className="absolute inset-0 hero-vignette" />
      </motion.div>

      {/* Foreground Layer */}
      <motion.div
        className="absolute inset-0 z-[1]"
        animate={prefersReducedMotion ? {} : {
          scale: [1, 1.02, 1],
          y: [0, -5, 0],
        }}
        transition={{
          scale: {
            duration: 26.67,
            repeat: Infinity,
            ease: 'linear',
          },
          y: {
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          },
        }}
      >
        <Image
          src={getAssetPath(hero.backgroundImage)}
          alt={`${hero.title} ${hero.titleHighlight}`}
          fill
          className="object-cover object-[center_30%]"
          priority
          quality={90}
          sizes="100vw"
        />
      </motion.div>

      {/* Particles */}
      {!prefersReducedMotion && particles.length > 0 && (
        <div 
          ref={particlesContainerRef}
          className="absolute inset-0 z-[3] overflow-hidden pointer-events-none"
          style={{ isolation: 'isolate' }}
        >
          {particles.map((particle, idx) => {
            const windEffect = windEffects[idx] || { x: 0, y: 0 };
            
            return (
              <motion.div
                key={`particle-${idx}-${particle.type}`}
                className="absolute"
                style={
                  {
                    left: `${particle.left}%`,
                    top: `${particle.top}%`,
                    width: `${particle.size}px`,
                    height: `${particle.size}px`,
                    zIndex: 1,
                  } as CSSProperties
                }
                animate={{
                  x: windEffect.x,
                  y: windEffect.y,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 50,
                  damping: 20,
                  mass: 0.5,
                }}
              >
                <div
                  className={`particle-${particle.type}`}
                  style={
                    {
                      width: '100%',
                      height: '100%',
                      opacity: particle.opacity,
                      ['--dx' as any]: `${particle.driftX}px`,
                      ['--rot' as any]: `${particle.rotate}deg`,
                      animationDelay: `${particle.delay}s`,
                      animationDuration: `${particle.duration}s`,
                    } as CSSProperties
                  }
                >
                  {particle.type === 'dandelion' && <DandelionSeed />}
                  {particle.type === 'insect' && <InsectParticle />}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Content Layer */}
      <motion.div
        className="relative z-10 container mx-auto px-4 text-center"
        style={{ y: contentY }}
      >
        <div className="mx-auto max-w-3xl rounded-2xl bg-neutral-cream/65 backdrop-blur-md border border-white/30 shadow-xl px-6 py-8 md:px-10 md:py-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-dark-brown mb-5 leading-tight">
            {hero.title}
            <br />
            {hero.titleHighlight}
          </h1>
          <p className="text-lg md:text-2xl text-primary-dark-brown mb-8 mx-auto font-semibold">
            {hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {hero.buttons.map((button, index) => (
              <Link
                key={index}
                href={button.href}
                className={`px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg ${
                  button.variant === 'primary'
                    ? 'bg-accent-gold text-primary-dark-brown hover:bg-yellow-500'
                    : 'bg-primary-brown text-white hover:bg-primary-dark-brown'
                }`}
              >
                {button.label}
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
