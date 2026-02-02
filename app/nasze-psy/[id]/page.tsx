import dogsData from '@/data/dogs.json';
import { fetchDogs, fetchDog, getAllContent, type Dog } from '@/lib/api';
import DogProfileClient from './DogProfileClient';

// Funkcja wymagana dla static export - generuje wszystkie możliwe ścieżki
export async function generateStaticParams() {
  let dogs: Dog[] = [];
  
  try {
    dogs = await fetchDogs('hodowla-psow-rasowych');
  } catch (error) {
    console.warn('API nie dostępne, używam lokalnego JSON:', error);
    dogs = dogsData as Dog[];
  }
  
  return dogs.map((dog: Dog) => ({
    id: dog.id.toString(),
  }));
}

export const dynamicParams = false;

export default async function DogProfilePage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const dogId = parseInt(resolvedParams.id, 10);
  
  // Pobierz dane strony i psa równolegle
  const [content, dog] = await Promise.all([
    getAllContent(),
    fetchDog(dogId).catch(() => {
      console.warn('API nie dostępne, używam lokalnego JSON');
      return (dogsData as Dog[]).find((d: Dog) => d.id === dogId) || null;
    }),
  ]);
  
  return (
    <DogProfileClient
      dog={dog ? JSON.parse(JSON.stringify(dog)) : undefined}
      dogId={dogId}
      site={content.site}
      navigation={content.navigation}
      footer={content.footer}
      contactInfo={content.contact.info}
    />
  );
}
