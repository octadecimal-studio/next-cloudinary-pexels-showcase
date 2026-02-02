'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowLeft } from 'react-icons/fi';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Thumbnail from '@/components/Thumbnail';
import { getAssetPath } from '@/lib/paths';
import dogsData from '@/data/dogs.json';
import type { Dog, SiteData, NavigationData, FooterData, ContactInfoData } from '@/lib/api';

interface DogProfileClientProps {
  dog?: Dog;
  dogId?: number;
  site: SiteData;
  navigation: NavigationData;
  footer: FooterData;
  contactInfo: ContactInfoData;
}

export default function DogProfileClient({ 
  dog, 
  dogId, 
  site, 
  navigation, 
  footer, 
  contactInfo 
}: DogProfileClientProps) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  
  // Użyj przekazanego psa lub znajdź po dogId
  const foundDog = dog || (dogId !== undefined ? (dogsData as Dog[]).find((d) => d.id === dogId) : null);

  if (!foundDog) {
    return (
      <main className="min-h-screen relative">
        <Header site={site} navigation={navigation} />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold text-primary-dark-brown mb-4">
            Pies nie został znaleziony
          </h1>
          <Link
            href="/nasze-psy"
            className="inline-block bg-accent-gold text-primary-dark-brown px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
          >
            Wróć do listy psów
          </Link>
        </div>
        <Footer site={site} footer={footer} contactInfo={contactInfo} />
      </main>
    );
  }
  
  // Pomijamy pierwszy obrazek (indeks 0), drugi jako główny, galeria ze wszystkich poza pierwszym
  const mainImage = foundDog.images.length > 1 ? foundDog.images[1] : (foundDog.images[0] || '/img/dogs/dog-1.jpeg');
  // Galeria: wszystkie obrazy poza pierwszym (od images[1] wzwyż)
  const galleryImages = foundDog.images.length > 1 ? foundDog.images.slice(1) : [];

  return (
    <main className="min-h-screen relative bg-neutral-cream">
      <Header site={site} navigation={navigation} />
      
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Przycisk powrotu */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Link
            href="/nasze-psy"
            className="inline-flex items-center gap-2 text-primary-brown hover:text-primary-dark-brown transition-colors"
          >
            <FiArrowLeft size={20} />
            <span>Wróć do listy psów</span>
          </Link>
        </motion.div>

        {/* Główna sekcja z informacjami i zdjęciem */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-lg shadow-lg overflow-hidden mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Główne zdjęcie */}
            <div className="relative h-96 lg:h-[600px] bg-gray-100">
              <Thumbnail
                src={mainImage}
                alt={foundDog.name}
                preset="dogCard"
                aspectRatio="1/1"
                radius="rounded-none"
                vignette={false}
                hover={false}
                className="h-full w-full"
                fallbackPosition="center"
              />
            </div>

            {/* Informacje o psie */}
            <div className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
              <h1 className="text-4xl md:text-5xl font-bold text-primary-dark-brown mb-4">
                {foundDog.name}
              </h1>
              
              <div className="space-y-4 mb-6">
                <div>
                  <span className="text-primary-brown font-semibold">Rasa: </span>
                  <span className="text-primary-dark-brown">{foundDog.breed}</span>
                </div>
                
                <div>
                  <span className="text-primary-brown font-semibold">Data urodzenia: </span>
                  <span className="text-primary-dark-brown">{foundDog.birthDate}</span>
                </div>
                
                <div>
                  <span className="text-primary-brown font-semibold">Płeć: </span>
                  <span className="text-primary-dark-brown">
                    {foundDog.gender === 'male' ? 'Samiec' : 'Samica'}
                  </span>
                </div>
                
                {foundDog.pedigree && (
                  <div>
                    <span className="text-primary-brown font-semibold">Rodowód: </span>
                    <span className="text-primary-dark-brown">{foundDog.pedigree}</span>
                  </div>
                )}
                
                {foundDog.status && (
                  <div>
                    <span className="text-primary-brown font-semibold">Status: </span>
                    <span className="text-primary-dark-brown">
                      {foundDog.status === 'reproducer' ? 'Reproduktor' : foundDog.status}
                    </span>
                  </div>
                )}
              </div>

              {foundDog.description && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-primary-dark-brown mb-2">
                    Opis
                  </h2>
                  <p className="text-primary-brown leading-relaxed">
                    {foundDog.description}
                  </p>
                </div>
              )}

              {foundDog.achievements && foundDog.achievements.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-primary-dark-brown mb-2">
                    Osiągnięcia
                  </h2>
                  <ul className="list-disc list-inside text-primary-brown space-y-1">
                    {foundDog.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              )}

              {foundDog.parents && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-primary-dark-brown mb-2">
                    Rodzice
                  </h2>
                  <div className="text-primary-brown space-y-1">
                    <div>
                      <span className="font-semibold">Ojciec: </span>
                      {foundDog.parents.father}
                    </div>
                    <div>
                      <span className="font-semibold">Matka: </span>
                      {foundDog.parents.mother}
                    </div>
                  </div>
                </div>
              )}

              <Link
                href="#kontakt"
                className="inline-block bg-accent-gold text-primary-dark-brown px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-center mt-4"
              >
                Zapytaj o szczenięta
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Galeria zdjęć */}
        {galleryImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-lg shadow-lg p-6 md:p-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark-brown mb-6 text-center">
              Galeria zdjęć
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
                  onClick={() => setLightboxImage(getAssetPath(image))}
                >
                  <Thumbnail
                    src={image}
                    alt={`${foundDog.name} - zdjęcie ${index + 2}`}
                    preset="gallery"
                    aspectRatio="1/1"
                    radius="rounded-lg"
                    vignette={false}
                    hover={false}
                    className="h-48 md:h-64 w-full"
                    fallbackPosition="center"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-2xl font-bold">
                      👁️
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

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
              transition={{ duration: 0.5 }}
            >
              <Image
                src={lightboxImage}
                alt={`${foundDog.name} - powiększone zdjęcie`}
                width={1200}
                height={800}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer site={site} footer={footer} contactInfo={contactInfo} />
    </main>
  );
}
