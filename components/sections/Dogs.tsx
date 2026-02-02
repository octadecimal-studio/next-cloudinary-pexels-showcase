'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Thumbnail from '@/components/Thumbnail';
import type { DogsSectionData, Dog } from '@/lib/api';

interface DogsProps {
  dogsSection: DogsSectionData;
  dogs: Dog[];
}

export default function Dogs({ dogsSection, dogs }: DogsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState<'all' | 'male' | 'female'>('all');

  const filteredDogs = dogs.filter((dog) => {
    if (filter === 'all') return true;
    return dog.gender === filter;
  });

  return (
    <section id="nasze-psy" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={containerRef}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-dark-brown mb-4">
            {dogsSection.title}
          </h2>
          <p className="text-lg text-primary-brown max-w-2xl mx-auto">
            {dogsSection.subtitle}
          </p>
        </div>

        {/* Filtry */}
        <motion.div
          className="flex justify-center gap-4 mb-8 flex-wrap"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {(['all', 'male', 'female'] as const).map((filterType, index) => (
            <motion.button
              key={filterType}
              onClick={() => setFilter(filterType)}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-md font-medium transition-all relative overflow-hidden ${
                filter === filterType
                  ? 'bg-gray-800 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="relative z-10">
                {dogsSection.filters[filterType]}
              </span>
              {filter === filterType && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20"
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 6.67, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid psów */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredDogs.slice(0, 12).map((dog, index) => (
              <motion.div
                key={dog.id}
                initial={{ opacity: 1, y: 0, scale: 1 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.1,
                  type: 'spring',
                  stiffness: 100,
                }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                }}
                className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-gray-300 relative group"
              >
                {dog.images.length > 1 && (
                  <div className="relative h-80 md:h-96 z-10 overflow-hidden">
                    <Thumbnail
                      src={dog.images[1]}
                      alt={dog.name}
                      preset="dogCard"
                      aspectRatio="1/1"
                      radius="rounded-t-lg"
                      vignette={false}
                      hover={false}
                      className="h-full w-full"
                      fallbackPosition="center"
                    />
                  </div>
                )}
                <div className="p-6 relative z-10">
                  <h3 className="text-xl font-semibold text-primary-dark-brown mb-2">
                    {dog.name}
                  </h3>
                  <p className="text-sm text-neutral-medium-gray mb-4">{dog.description}</p>
                  <Link
                    href={`/nasze-psy/${dog.id}`}
                    className="inline-block bg-gray-800 text-white px-6 py-2 rounded-md font-medium hover:bg-gray-900 transition-colors"
                  >
                    {dogsSection.viewProfileButton}
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
