'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import ContactForm from '@/components/sections/ContactForm';
import Footer from '@/components/Footer';
import type { SiteData, NavigationData, ContactSectionData, FooterData } from '@/lib/api';

interface KontaktClientProps {
  site: SiteData;
  navigation: NavigationData;
  contact: ContactSectionData;
  footer: FooterData;
}

export default function KontaktClient({ site, navigation, contact, footer }: KontaktClientProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const element = document.getElementById('kontakt');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen relative">
      <Header site={site} navigation={navigation} />
      <div id="kontakt" className="scroll-mt-20">
        <ContactForm contact={contact} />
      </div>
      <Footer site={site} footer={footer} contactInfo={contact.info} />
    </main>
  );
}
