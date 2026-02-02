'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/sections/Hero';
import WhyUs from '@/components/sections/WhyUs';
import About from '@/components/sections/About';
import Dogs from '@/components/sections/Dogs';
import Litters from '@/components/sections/Litters';
import Certificates from '@/components/sections/Certificates';
import Gallery from '@/components/sections/Gallery';
import ContactForm from '@/components/sections/ContactForm';
import type { 
  AllContent, 
  Dog, 
  Litter, 
  Certificate, 
  GalleryImage 
} from '@/lib/api';

interface HomeClientProps {
  content: AllContent;
  dogs: Dog[];
  litters: Litter[];
  certificates: Certificate[];
  galleryImages: GalleryImage[];
}

export default function HomeClient({ 
  content, 
  dogs, 
  litters, 
  certificates, 
  galleryImages 
}: HomeClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Plan 2 - tło przesuwa się bardzo wolno
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <main ref={containerRef} className="min-h-screen relative">
      {/* Plan 2 - Tło 2 planowe przesuwające się wolno */}
      <motion.div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-cream via-neutral-light-beige to-neutral-cream opacity-30" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-brown/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Plan 1 - Zawartość z przodu */}
      <div className="relative z-10">
        <Header site={content.site} navigation={content.navigation} />
        <Hero hero={content.hero} />
        <WhyUs whyUs={content.whyUs} />
        <About about={content.about} />
        <Dogs dogsSection={content.dogs} dogs={dogs} />
        <Litters littersSection={content.litters} litters={litters} />
        <Certificates certificatesSection={content.certificates} certificates={certificates} />
        <Gallery gallerySection={content.gallery} images={galleryImages} />
        <ContactForm contact={content.contact} />
        <Footer 
          site={content.site} 
          footer={content.footer} 
          contactInfo={content.contact.info} 
        />
      </div>
    </main>
  );
}
