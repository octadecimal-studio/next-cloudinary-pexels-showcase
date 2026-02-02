import { getAllContent } from '@/lib/api';
import KontaktClient from './KontaktClient';

export default async function KontaktPage() {
  const content = await getAllContent();

  return (
    <KontaktClient
      site={content.site}
      navigation={content.navigation}
      contact={content.contact}
      footer={content.footer}
    />
  );
}
