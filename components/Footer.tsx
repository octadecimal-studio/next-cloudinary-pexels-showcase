'use client';

import Link from 'next/link';
import { FiMail, FiPhone } from 'react-icons/fi';
import type { SiteData, FooterData, ContactInfoData } from '@/lib/api';

interface FooterProps {
  site: SiteData;
  footer: FooterData;
  contactInfo: ContactInfoData;
}

export default function Footer({ site, footer, contactInfo }: FooterProps) {
  return (
    <footer
      id="stopka"
      className="relative bg-primary-dark-brown text-neutral-cream mt-[5px] mb-[5px]"
      style={{ paddingTop: '5px', paddingBottom: '5px' }}
      aria-label="Stopka strony"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="text-center md:text-left">
            <p className="text-xl font-semibold">{site.name}</p>
            <p className="text-sm text-neutral-light-beige">{site.tagline}</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-neutral-light-beige">
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-2 hover:text-accent-gold transition-colors"
            >
              <FiMail aria-hidden="true" />
              {contactInfo.email}
            </a>
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 hover:text-accent-gold transition-colors"
            >
              <FiPhone aria-hidden="true" />
              {contactInfo.phone}
            </a>
          </div>
        </div>

        <div className="mt-[5px] pt-[5px] border-t border-white/10 text-center text-sm text-neutral-light-beige">
          <p>&copy; {new Date().getFullYear()} {footer.copyright}</p>
          <p className="mt-1 text-xs text-white/70">
            Autor strony:{' '}
            <a
              href={footer.creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-accent-gold underline underline-offset-2 transition-colors"
            >
              {footer.creator.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
