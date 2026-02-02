'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { getAssetPath } from '@/lib/paths';
import type { SiteData, NavigationData } from '@/lib/api';

interface HeaderProps {
  site: SiteData;
  navigation: NavigationData;
}

export default function Header({ site, navigation }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const checkMenuFit = () => {
      if (!menuRef.current || !containerRef.current) return;
      
      if (window.innerWidth < 768) {
        setShowMobileMenu(true);
        return;
      }

      const menu = menuRef.current;
      const container = containerRef.current;
      const menuWidth = menu.scrollWidth;
      const availableWidth = container.offsetWidth - 420;
      
      setShowMobileMenu(menuWidth > availableWidth);
    };

    checkMenuFit();
    window.addEventListener('resize', checkMenuFit);
    return () => window.removeEventListener('resize', checkMenuFit);
  }, []);

  const shouldShowBurger = isMobileViewport || showMobileMenu;

  return (
    <motion.header
      ref={containerRef}
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral-cream/85 backdrop-blur-md shadow-md border-b border-primary-brown/10'
          : 'bg-neutral-cream/70 backdrop-blur-md border-b border-primary-brown/10'
      }`}
    >
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between relative">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-shrink-0"
        >
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-transparent relative z-10 flex items-center">
              <Image
                src={getAssetPath(site.logo)}
                alt={site.name}
                width={300}
                height={90}
                className="bg-transparent next-image-logo w-[135px] sm:w-[165px] md:w-[210px] h-auto"
                style={{ 
                  backgroundColor: 'transparent', 
                  background: 'transparent', 
                  objectFit: 'contain',
                  display: 'block',
                }}
                unoptimized
                priority
              />
            </div>
          </Link>
        </motion.div>

        {/* Desktop Menu */}
        <div 
          ref={menuRef}
          className={`${showMobileMenu ? 'hidden' : 'hidden md:flex'} items-center gap-6 flex-shrink-0 ml-8`}
        >
          {navigation.links.map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center"
            >
              <Link
                href={item.href}
                className="text-primary-dark-brown hover:text-accent-gold transition-colors relative group whitespace-nowrap"
              >
                {item.label}
                <motion.span
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-gold group-hover:w-full transition-all duration-300"
                />
              </Link>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)',
            }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center ml-2"
          >
            <Link
              href={navigation.ctaButton.href}
              className="bg-accent-gold text-primary-dark-brown px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-colors relative overflow-hidden group whitespace-nowrap"
            >
              <span className="relative z-10">{navigation.ctaButton.label}</span>
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full"
                transition={{ duration: 2.00 }}
              />
            </Link>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className={`${shouldShowBurger ? 'flex' : 'hidden'} text-primary-dark-brown flex-shrink-0`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
          transition={{ duration: 1.00 }}
        >
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </motion.button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && shouldShowBurger && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 1.00 }}
              className="absolute top-full left-0 right-0 mt-2 pb-4 border-t border-primary-brown/20 overflow-hidden bg-neutral-cream/95 backdrop-blur-md shadow-lg rounded-b-xl"
            >
              <div className="flex flex-col gap-4 pt-4 px-4">
                {navigation.links.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className="text-primary-dark-brown hover:text-accent-gold transition-colors block"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.67 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    href={navigation.ctaButton.href}
                    className="bg-accent-gold text-primary-dark-brown px-6 py-2 rounded-lg font-semibold text-center block"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {navigation.ctaButton.label}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
