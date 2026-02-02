/**
 * API client do komunikacji z Laravel backend
 * Mock implementation - używa lokalnych plików JSON
 */

// Import mock data
import mockContent from '@/data/mock-api-v2.json';
import dogsData from '@/data/dogs.json';
import littersData from '@/data/litters.json';
import certificatesData from '@/data/certificates.json';
import galleryData from '@/data/gallery.json';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || 'http://localhost:8000/api';

// ============================================
// TYPES - Site & Navigation
// ============================================

export interface SiteData {
  name: string;
  tagline: string;
  description: string;
  logo: string;
  favicon: string;
  ogImage: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface NavigationData {
  links: NavLink[];
  ctaButton: {
    label: string;
    href: string;
  };
}

// ============================================
// TYPES - Hero Section
// ============================================

export interface HeroButton {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface HeroData {
  title: string;
  titleHighlight: string;
  subtitle: string;
  backgroundImage: string;
  buttons: HeroButton[];
}

// ============================================
// TYPES - WhyUs Section
// ============================================

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface WhyUsData {
  title: string;
  subtitle: string;
  features: Feature[];
}

// ============================================
// TYPES - About Section
// ============================================

export interface AboutValue {
  icon: string;
  title: string;
  description: string;
}

export interface AboutData {
  title: string;
  subtitle: string;
  image: string;
  paragraphs: string[];
  values: AboutValue[];
  conditions: {
    title: string;
    items: string[];
  };
}

// ============================================
// TYPES - Dogs Section
// ============================================

export interface DogsFilters {
  all: string;
  male: string;
  female: string;
}

export interface DogsSectionData {
  title: string;
  subtitle: string;
  filters: DogsFilters;
  viewProfileButton: string;
}

export interface Dog {
  id: number;
  name: string;
  breed: string | null;
  birthDate: string | null;
  gender: 'male' | 'female';
  pedigree: string | null;
  status: string | null;
  description: string | null;
  achievements: string[];
  images: string[];
  parents: {
    father: string;
    mother: string;
  };
}

export interface DogsResponse {
  data: Dog[];
  meta?: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
  };
}

// ============================================
// TYPES - Litters Section
// ============================================

export interface LittersSectionData {
  title: string;
  subtitle: string;
  statusLabels: {
    available: string;
    reserved: string;
    planned: string;
  };
  labels: {
    birthDate: string;
    plannedDate: string;
    puppiesCount: string;
  };
  askButton: string;
}

export interface Litter {
  id: number;
  parents: {
    father: string;
    mother: string;
  };
  birthDate: string | null;
  plannedDate: string | null;
  puppiesCount: number | null;
  status: 'available' | 'reserved' | 'planned';
  description: string;
  images: string[];
}

// ============================================
// TYPES - Certificates Section
// ============================================

export interface CertificatesSectionData {
  title: string;
  subtitle: string;
}

export interface Certificate {
  id: number;
  title: string;
  description: string;
  image: string;
}

// ============================================
// TYPES - Gallery Section
// ============================================

export interface GallerySectionData {
  title: string;
  subtitle: string;
  categories: string[];
}

export interface GalleryImage {
  src: string;
  category: 'szczenięta' | 'dorośli' | 'wystawy';
  alt: string;
}

// ============================================
// TYPES - Contact Section
// ============================================

export interface ContactFormField {
  label: string;
  required: boolean;
  options?: Array<{ value: string; label: string }>;
}

export interface ContactFormData {
  fields: {
    name: ContactFormField;
    email: ContactFormField;
    phone: ContactFormField;
    topic: ContactFormField;
    message: ContactFormField;
    rodo: ContactFormField;
  };
  submitButton: string;
  successMessage: {
    title: string;
    text: string;
  };
  validation: {
    name: string;
    email: string;
    phone: string;
    topic: string;
    message: string;
    rodo: string;
  };
}

export interface ContactInfoData {
  title: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    zip: string;
  };
  hours: {
    label: string;
    weekdays: string;
    weekend: string;
  };
}

export interface ContactSectionData {
  title: string;
  subtitle: string;
  form: ContactFormData;
  info: ContactInfoData;
}

// ============================================
// TYPES - Footer
// ============================================

export interface FooterData {
  copyright: string;
  creator: {
    name: string;
    url: string;
  };
}

// ============================================
// TYPES - All Content
// ============================================

export interface AllContent {
  site: SiteData;
  navigation: NavigationData;
  hero: HeroData;
  whyUs: WhyUsData;
  about: AboutData;
  dogs: DogsSectionData;
  litters: LittersSectionData;
  certificates: CertificatesSectionData;
  gallery: GallerySectionData;
  contact: ContactSectionData;
  footer: FooterData;
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Generuje URL do Google Maps na podstawie adresu
 */
export function generateMapUrl(address: { street: string; city: string; zip: string }): string {
  const query = encodeURIComponent(`${address.street}, ${address.zip} ${address.city}, Polska`);
  return `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${query}`;
}

/**
 * Generuje URL do Google Maps Search (bez API key)
 */
export function generateMapSearchUrl(address: { street: string; city: string; zip: string }): string {
  const query = encodeURIComponent(`${address.street}, ${address.zip} ${address.city}, Polska`);
  return `https://www.google.com/maps?q=${query}&output=embed`;
}

// ============================================
// CONTENT API - Pobieranie treści strony
// ============================================

export async function getSiteData(): Promise<SiteData> {
  // W przyszłości: fetch z API
  return mockContent.content.site;
}

export async function getNavigationData(): Promise<NavigationData> {
  return mockContent.content.navigation;
}

export async function getHeroData(): Promise<HeroData> {
  return mockContent.content.sections.hero as HeroData;
}

export async function getWhyUsData(): Promise<WhyUsData> {
  return mockContent.content.sections.whyUs;
}

export async function getAboutData(): Promise<AboutData> {
  return mockContent.content.sections.about;
}

export async function getDogsSectionData(): Promise<DogsSectionData> {
  return mockContent.content.sections.dogs;
}

export async function getLittersSectionData(): Promise<LittersSectionData> {
  return mockContent.content.sections.litters;
}

export async function getCertificatesSectionData(): Promise<CertificatesSectionData> {
  return mockContent.content.sections.certificates;
}

export async function getGallerySectionData(): Promise<GallerySectionData> {
  return mockContent.content.sections.gallery;
}

export async function getContactData(): Promise<ContactSectionData> {
  return mockContent.content.sections.contact;
}

export async function getFooterData(): Promise<FooterData> {
  return mockContent.content.footer;
}

/**
 * Pobiera całą zawartość strony w jednym zapytaniu
 */
export async function getAllContent(): Promise<AllContent> {
  return {
    site: mockContent.content.site,
    navigation: mockContent.content.navigation,
    hero: mockContent.content.sections.hero as HeroData,
    whyUs: mockContent.content.sections.whyUs,
    about: mockContent.content.sections.about,
    dogs: mockContent.content.sections.dogs,
    litters: mockContent.content.sections.litters,
    certificates: mockContent.content.sections.certificates,
    gallery: mockContent.content.sections.gallery,
    contact: mockContent.content.sections.contact as ContactSectionData,
    footer: mockContent.content.footer,
  };
}

// ============================================
// COLLECTIONS API - Pobieranie kolekcji
// ============================================

/**
 * Pobiera wszystkie psy (mock)
 */
export async function fetchDogs(websitePath: string = 'hodowla-psow-rasowych'): Promise<Dog[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/dogs?website_path=${websitePath}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const result: DogsResponse = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching dogs from API:', error);
    // Fallback do lokalnego JSON
    return dogsData as Dog[];
  }
}

/**
 * Pobiera wszystkie psy z lokalnego pliku (używane gdy API niedostępne)
 */
export async function getLocalDogs(): Promise<Dog[]> {
  return dogsData as Dog[];
}

/**
 * Pobiera pojedynczego psa po ID
 */
export async function fetchDog(id: number): Promise<Dog | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/dogs/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching dog from API:', error);
    const dogs = dogsData as Dog[];
    return dogs.find(dog => dog.id === id) || null;
  }
}

/**
 * Pobiera wszystkie mioty
 */
export async function fetchLitters(): Promise<Litter[]> {
  // W przyszłości: fetch z API
  return littersData as Litter[];
}

/**
 * Pobiera wszystkie certyfikaty
 */
export async function fetchCertificates(): Promise<Certificate[]> {
  return certificatesData as Certificate[];
}

/**
 * Pobiera wszystkie zdjęcia galerii
 */
export async function fetchGalleryImages(): Promise<GalleryImage[]> {
  return galleryData.images as GalleryImage[];
}

// ============================================
// PARAMS API - Pobieranie parametrów z filtrami
// ============================================

export interface GetDogsParams {
  gender?: 'male' | 'female';
  limit?: number;
}

/**
 * Pobiera psy z filtrami
 */
export async function getDogs(params: GetDogsParams = {}): Promise<Dog[]> {
  let dogs = dogsData as Dog[];
  
  if (params.gender) {
    dogs = dogs.filter(dog => dog.gender === params.gender);
  }
  
  if (params.limit) {
    dogs = dogs.slice(0, params.limit);
  }
  
  return dogs;
}

export interface GetLittersParams {
  status?: 'available' | 'reserved' | 'planned';
  limit?: number;
}

/**
 * Pobiera mioty z filtrami
 */
export async function getLitters(params: GetLittersParams = {}): Promise<Litter[]> {
  let litters = littersData as Litter[];
  
  if (params.status) {
    litters = litters.filter(litter => litter.status === params.status);
  }
  
  if (params.limit) {
    litters = litters.slice(0, params.limit);
  }
  
  return litters;
}

export interface GetGalleryParams {
  category?: 'szczenięta' | 'dorośli' | 'wystawy';
  limit?: number;
}

/**
 * Pobiera zdjęcia galerii z filtrami
 */
export async function getGalleryImages(params: GetGalleryParams = {}): Promise<GalleryImage[]> {
  let images = galleryData.images as GalleryImage[];
  
  if (params.category) {
    images = images.filter(img => img.category === params.category);
  }
  
  if (params.limit) {
    images = images.slice(0, params.limit);
  }
  
  return images;
}
