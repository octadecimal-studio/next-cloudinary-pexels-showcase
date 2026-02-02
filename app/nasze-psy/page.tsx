import { getAllContent, getLocalDogs } from '@/lib/api';
import NaszePsyClient from './NaszePsyClient';

export default async function NaszePsyPage() {
  const [content, dogs] = await Promise.all([
    getAllContent(),
    getLocalDogs(),
  ]);

  return (
    <NaszePsyClient
      site={content.site}
      navigation={content.navigation}
      dogsSection={content.dogs}
      dogs={dogs}
      footer={content.footer}
      contactInfo={content.contact.info}
    />
  );
}
