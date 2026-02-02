'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import Dogs from '@/components/sections/Dogs';
import Footer from '@/components/Footer';
import type { SiteData, NavigationData, DogsSectionData, Dog, FooterData, ContactInfoData } from '@/lib/api';

interface NaszePsyClientProps {
  site: SiteData;
  navigation: NavigationData;
  dogsSection: DogsSectionData;
  dogs: Dog[];
  footer: FooterData;
  contactInfo: ContactInfoData;
}

export default function NaszePsyClient({ 
  site, 
  navigation, 
  dogsSection, 
  dogs, 
  footer, 
  contactInfo 
}: NaszePsyClientProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const element = document.getElementById('nasze-psy');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen relative">
      <Header site={site} navigation={navigation} />
      <div id="nasze-psy" className="scroll-mt-20">
        <Dogs dogsSection={dogsSection} dogs={dogs} />
      </div>
      <Footer site={site} footer={footer} contactInfo={contactInfo} />
    </main>
  );
}
