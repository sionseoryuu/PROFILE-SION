import { loadSiteData } from '@/lib/data-loader';
import { HomeClient } from '@/components/HomeClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await loadSiteData();
  return <HomeClient data={data} />;
}
