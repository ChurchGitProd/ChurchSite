import { MetadataRoute } from 'next';
import { fetchAllConnectionNodes } from '@/lib/tinaHelpers';
import { cachedTinaQuery } from '@/lib/cachedTina';
import { client } from '../../tina/__generated__/client';

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://jesuslovesministries.co.in';

const STATIC_ROUTES = [
  '',
  '/about',
  '/lessons',
  '/references',
  '/images',
  '/videos',
  '/books',
  '/contact',
  '/zoom-info',
];

const COLLECTIONS: Array<[string, string]> = [
  ['lessonConnection', '/lessons'],
  ['bibleReferenceConnection', '/references'],
  ['bibleImageConnection', '/images'],
  ['videoConnection', '/videos'],
  ['bookConnection', '/books'],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const routes: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority:
      route === '' ? 1.0 : route === '/lessons' || route === '/books' ? 0.9 : 0.8,
  }));

  const collectionResults = await Promise.all(
    COLLECTIONS.map(async ([connection, base]) => {
      try {
        const nodes = await cachedTinaQuery(
          ['sitemap', connection],
          () =>
            fetchAllConnectionNodes(
              (vars) => (client.queries as any)[connection](vars),
              connection
            ),
          300
        );
        return nodes
          .map((node) => {
            const rel = node?._sys?.relativePath;
            const slug = rel ? rel.replace(/\.mdx?$/, '') : node?._sys?.filename;
            if (!slug) return null;
            return {
              url: `${BASE_URL}${base}/${slug}`,
              lastModified: now,
              changeFrequency: 'monthly' as const,
              priority: 0.7,
            };
          })
          .filter((item): item is NonNullable<typeof item> => Boolean(item));
      } catch {
        return [];
      }
    })
  );

  for (const entries of collectionResults) {
    routes.push(...entries);
  }

  return routes;
}
