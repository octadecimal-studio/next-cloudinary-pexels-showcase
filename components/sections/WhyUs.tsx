'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { getAssetPath } from '@/lib/paths';
import type { WhyUsData } from '@/lib/api';

interface WhyUsProps {
  whyUs: WhyUsData;
}

export default function WhyUs({ whyUs }: WhyUsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="dlaczego-my" className="py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 33.33,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-primary-brown/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={containerRef}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-dark-brown mb-4">
            {whyUs.title}
          </h2>
          <p className="text-lg text-primary-brown max-w-2xl mx-auto">
            {whyUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyUs.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 1, y: 0, scale: 1 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100,
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.03,
              }}
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-gray-300 relative"
            >
              <motion.div
                className="flex items-center gap-4 mb-4 relative z-10"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <div className="w-12 h-12 relative z-10 flex items-center justify-center">
                    <Image
                      src={getAssetPath(feature.icon)}
                      alt={feature.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                      unoptimized
                    />
                  </div>
                </motion.div>
                <h3 className="text-xl font-semibold text-primary-dark-brown">
                  {feature.title}
                </h3>
              </motion.div>
              <p className="text-primary-brown relative z-10">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
