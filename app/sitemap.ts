import { MetadataRoute } from 'next';
import { toolsData } from '@/lib/tools-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://omshreesalescorporation.in'; // Update with proper production URL if known

  // Static Pages
  const staticPages = [
    '',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/disclaimer',
    '/tools',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Tool Pages
  const toolPages = toolsData.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Hypothetical/Upcoming Blog Posts (as requested 20 posts)
  // Since we haven't built the blog data yet, we can't map real posts, 
  // but we can simulate the structure if they were there or just include the ones known.
  // For now, let's just use what we have and maybe a few placeholders if absolutely necessary.
  
  return [...staticPages, ...toolPages];
}
