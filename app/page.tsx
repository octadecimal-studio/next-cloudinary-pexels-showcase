import { 
  getAllContent, 
  getLocalDogs, 
  fetchLitters, 
  fetchCertificates, 
  fetchGalleryImages 
} from '@/lib/api';
import HomeClient from './HomeClient';

export default async function Home() {
  // Pobierz wszystkie dane równolegle
  const [content, dogs, litters, certificates, galleryImages] = await Promise.all([
    getAllContent(),
    getLocalDogs(),
    fetchLitters(),
    fetchCertificates(),
    fetchGalleryImages(),
  ]);

  return (
    <HomeClient
      content={content}
      dogs={dogs}
      litters={litters}
      certificates={certificates}
      galleryImages={galleryImages}
    />
  );
}
