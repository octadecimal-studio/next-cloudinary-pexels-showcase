'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { getAssetPath } from '@/lib/paths';
import { FiX } from 'react-icons/fi';
import Thumbnail from '@/components/Thumbnail';
import type { GallerySectionData, GalleryImage } from '@/lib/api';

interface GalleryProps {
  gallerySection: GallerySectionData;
  images: GalleryImage[];
}

export default function Gallery({ gallerySection, images }: GalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [selectedCategory, setSelectedCategory] = useState<string>('wszystkie');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredImages = selectedCategory === 'wszystkie'
    ? images
    : images.filter(img => img.category === selectedCategory);

  return (
    <>
      <section id="galeria" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            ref={containerRef}
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary-dark-brown mb-4">
              {gallerySection.title}
            </h2>
            <p className="text-lg text-primary-brown max-w-2xl mx-auto">
              {gallerySection.subtitle}
            </p>
          </motion.div>

          {/* Filtry */}
          <motion.div
            className="flex justify-center gap-4 mb-8 flex-wrap"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {gallerySection.categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-md font-medium transition-colors capitalize ${
                  selectedCategory === category
                    ? 'bg-gray-800 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Grid zdjęć */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.00 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredImages.slice(0, 12).map((image, index) => (
                <motion.div
                  key={`${selectedCategory}-${index}`}
                  initial={{ opacity: 1, scale: 1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="relative group shadow-sm hover:shadow-md transition-shadow"
                >
                  <Thumbnail
                    src={image.src}
                    alt={image.alt}
                    preset="gallery"
                    aspectRatio="4/3"
                    radius="rounded-lg"
                    vignette={false}
                    hover={false}
                    onClick={() => setLightboxImage(getAssetPath(image.src))}
                    className="h-80 md:h-96 w-full"
                    fallbackPosition="center"
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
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
              className="relative max-w-7xl max-h-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 1.00 }}
            >
              <Image
                src={lightboxImage}
                alt="Powiększone zdjęcie"
                width={1200}
                height={800}
                className="max-w-full max-h-[90vh] object-contain rounded-lg gallery-image-filter"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
