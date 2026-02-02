'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Thumbnail from '@/components/Thumbnail';
import type { LittersSectionData, Litter } from '@/lib/api';

interface LittersProps {
  littersSection: LittersSectionData;
  litters: Litter[];
}

export default function Litters({ littersSection, litters }: LittersProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const getStatusLabel = (status: string) => {
    return littersSection.statusLabels[status as keyof typeof littersSection.statusLabels] || status;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500';
      case 'reserved':
        return 'bg-yellow-500';
      case 'planned':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <section id="szczenieta" className="py-20 bg-neutral-cream">
      <div className="container mx-auto px-4">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-dark-brown mb-4">
            {littersSection.title}
          </h2>
          <p className="text-lg text-primary-brown max-w-2xl mx-auto">
            {littersSection.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {litters.slice(0, 4).map((litter, index) => (
            <motion.div
              key={litter.id}
              initial={{ opacity: 1, y: 0, scale: 1 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-gray-300"
            >
              {litter.images.length > 0 && (
                <motion.div
                  className="relative h-64"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.00 }}
                >
                  <Thumbnail
                    src={litter.images[0]}
                    alt={`Miot ${litter.parents.father} x ${litter.parents.mother}`}
                    preset="litter"
                    aspectRatio="16/9"
                    radius="rounded-t-lg"
                    vignette={false}
                    hover={false}
                    className="h-full w-full"
                    fallbackPosition="center"
                  />
                </motion.div>
              )}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-primary-dark-brown">
                    {litter.parents.father} x {litter.parents.mother}
                  </h3>
                  <span
                    className={`${getStatusColor(litter.status)} text-white px-3 py-1 rounded text-sm font-medium`}
                  >
                    {getStatusLabel(litter.status)}
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  {litter.birthDate && (
                    <p className="text-primary-brown">
                      <strong>{littersSection.labels.birthDate}:</strong> {new Date(litter.birthDate).toLocaleDateString('pl-PL')}
                    </p>
                  )}
                  {litter.plannedDate && (
                    <p className="text-primary-brown">
                      <strong>{littersSection.labels.plannedDate}:</strong> {new Date(litter.plannedDate).toLocaleDateString('pl-PL')}
                    </p>
                  )}
                  {litter.puppiesCount && (
                    <p className="text-primary-brown">
                      <strong>{littersSection.labels.puppiesCount}:</strong> {litter.puppiesCount}
                    </p>
                  )}
                </div>
                <p className="text-neutral-medium-gray mb-4">{litter.description}</p>
                <a
                  href="#kontakt"
                  className="inline-block bg-gray-800 text-white px-6 py-2 rounded-md font-medium hover:bg-gray-900 transition-colors"
                >
                  {littersSection.askButton}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
