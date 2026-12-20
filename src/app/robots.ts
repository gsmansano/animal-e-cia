import type { MetadataRoute } from 'next';
import { CLINIC_INFO } from '@/constants/clinic-info';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${CLINIC_INFO.siteUrl}/sitemap.xml`,
  };
}
