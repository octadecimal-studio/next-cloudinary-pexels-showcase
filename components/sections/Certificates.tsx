'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { getAssetPath } from '@/lib/paths';
import { FiX } from 'react-icons/fi';
import Thumbnail from '@/components/Thumbnail';
import type { CertificatesSectionData, Certificate } from '@/lib/api';

interface CertificatesProps {
  certificatesSection: CertificatesSectionData;
  certificates: Certificate[];
}

export default function Certificates({ certificatesSection, certificates }: CertificatesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <>
      <section id="certyfikaty" className="py-20 bg-neutral-cream relative overflow-hidden">
        {/* Background decoration */}
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-primary-brown/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 60,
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
              {certificatesSection.title}
            </h2>
            <p className="text-lg text-primary-brown max-w-2xl mx-auto">
              {certificatesSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {certificates.map((certificate, index) => (
              <motion.div
                key={certificate.id}
                initial={{ opacity: 1, y: 0, scale: 1 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  type: 'spring',
                  stiffness: 100,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-neutral-light-beige hover:border-accent-gold/50 relative group cursor-pointer"
                onClick={() => setLightboxImage(getAssetPath(certificate.image))}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full z-20"
                  transition={{ duration: 2.67 }}
                />

                {/* Glow effect */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-accent-gold/20 to-primary-brown/20 rounded-lg opacity-0 group-hover:opacity-100 blur-xl z-0"
                  transition={{ duration: 1.0 }}
                />

                <div className="relative h-48 z-10">
                  <Thumbnail
                    src={certificate.image}
                    alt={certificate.title}
                    preset="certificate"
                    aspectRatio="3/2"
                    radius="rounded-t-xl"
                    vignette
                    vignetteClass="teaser-vignette"
                    hover
                    className="h-full"
                  />
                  {/* Overlay gradient on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
                    transition={{ duration: 1.0 }}
                  />
                  {/* Title on hover */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 pointer-events-none"
                    transition={{ duration: 1.0 }}
                  >
                    <h3 className="text-sm font-semibold text-white mb-1">
                      {certificate.title}
                    </h3>
                    <p className="text-xs text-white/90">{certificate.description}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.button
              className="absolute top-4 right-4 text-white hover:text-accent-gold transition-colors z-10"
              onClick={() => setLightboxImage(null)}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiX size={32} />
            </motion.button>
            <motion.div
              className="relative max-w-4xl max-h-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 1.0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImage}
                alt="Certyfikat"
                width={800}
                height={1200}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
