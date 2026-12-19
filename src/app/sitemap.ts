import type { MetadataRoute } from 'next';
import { CLINIC_INFO } from '@/constants/clinic-info';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${CLINIC_INFO.siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
