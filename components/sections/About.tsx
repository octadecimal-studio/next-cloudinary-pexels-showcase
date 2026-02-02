'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { getAssetPath } from '@/lib/paths';
import type { AboutData } from '@/lib/api';

interface AboutProps {
  about: AboutData;
}

export default function About({ about }: AboutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="o-hodowli" className="py-20 bg-neutral-cream relative overflow-hidden">
      {/* Dekoracyjne tło */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-brown/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-dark-brown mb-4">
            {about.title}
          </h2>
          <p className="text-lg text-primary-brown max-w-2xl mx-auto">
            {about.subtitle}
          </p>
        </motion.div>

        {/* Główna sekcja z obrazem i tekstem */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Obraz */}
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="relative h-[500px] md:h-[650px] lg:h-[700px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={getAssetPath(about.image)}
                alt={about.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/15 pointer-events-none" 
                   style={{
                     background: 'radial-gradient(circle at center, transparent 0%, transparent 60%, rgba(0, 0, 0, 0.15) 100%)'
                   }}
              />
            </div>
          </motion.div>

          {/* Tekst */}
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-lg text-primary-brown leading-relaxed">
                {paragraph}
              </p>
            ))}

            {/* Wartości */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              {about.values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:border-gray-300 transition-all overflow-hidden flex flex-col h-full"
                >
                  <div className="mx-auto mb-4 flex items-center justify-center flex-shrink-0 w-12 h-12">
                    <Image
                      src={getAssetPath(value.icon)}
                      alt={value.title}
                      width={44}
                      height={44}
                      className="opacity-95 w-11 h-11"
                    />
                  </div>
                  <h4 className="font-semibold text-primary-dark-brown mb-3 text-base leading-snug flex-shrink-0 min-h-[2.5rem] flex items-center justify-center">
                    {value.title}
                  </h4>
                  <p className="text-sm text-primary-brown leading-snug mx-auto max-w-[24ch] flex-grow flex items-center justify-center">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Warunki hodowli */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-neutral-light-beige"
        >
          <h3 className="text-2xl md:text-3xl font-semibold text-primary-dark-brown mb-8 text-center">
            {about.conditions.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {about.conditions.items.map((condition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 p-4 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors"
              >
                <span className="flex-shrink-0 w-8 h-8 bg-gray-800/10 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-gray-800" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <span className="text-primary-brown">{condition}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
