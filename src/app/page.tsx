import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/home/AnnouncementBar';
import HomeHero from '@/components/home/HomeHero';
import ScriptureOfTheDay from '@/components/home/ScriptureOfTheDay';
import FeaturedLessonsSection from '@/components/home/FeaturedLessonsSection';
import LatestReferencesSection from '@/components/home/LatestReferencesSection';
import FeaturedVideosSection from '@/components/home/FeaturedVideosSection';
import ESwordSection from '@/components/home/ESwordSection';
import GalleryPreviewSection from '@/components/home/GalleryPreviewSection';
import FeaturedPublicationsSection from '@/components/home/FeaturedPublicationsSection';
import ZoomMeetingCard from '@/components/home/ZoomMeetingCard';
import { resolveUpcomingZoomSeminar } from '@/lib/zoom';
import { resolveFeaturedVideos } from '@/lib/featuredVideos';
import { resolveFeaturedLessons } from '@/lib/featuredLessons';
import { resolveLatestReferences } from '@/lib/latestReferences';
import { resolveLatestImages } from '@/lib/latestImages';
import { resolveFeaturedBooks } from '@/lib/featuredPublications';
import { fetchAllConnectionNodes } from '@/lib/tinaHelpers';
import { cachedTinaQuery } from '@/lib/cachedTina';
import { client } from "../../tina/__generated__/client";

export const revalidate = 60;

export default async function Home() {
  const [homeData, zoomInfoData, videoNodes, lessonNodes, bibleReferenceNodes, bibleImageNodes, bookNodes] =
    await Promise.all([
      cachedTinaQuery(['home-static'], () => client.queries.home({ relativePath: "index.md" }), 60),
      cachedTinaQuery(['home-zoom'], () => client.queries.zoomInfo({ relativePath: "index.md" }), 60).catch(() => null),
      cachedTinaQuery(
        ['home-videos'],
        () => fetchAllConnectionNodes((vars) => client.queries.videoConnection(vars), "videoConnection"),
        60
      ).catch(() => []),
      cachedTinaQuery(
        ['home-lessons'],
        () => fetchAllConnectionNodes((vars) => client.queries.lessonConnection(vars), "lessonConnection"),
        60
      ).catch(() => []),
      cachedTinaQuery(
        ['home-refs'],
        () => fetchAllConnectionNodes((vars) => client.queries.bibleReferenceConnection(vars), "bibleReferenceConnection"),
        60
      ).catch(() => []),
      cachedTinaQuery(
        ['home-images'],
        () => fetchAllConnectionNodes((vars) => client.queries.bibleImageConnection(vars), "bibleImageConnection"),
        60
      ).catch(() => []),
      cachedTinaQuery(
        ['home-books'],
        () => fetchAllConnectionNodes((vars) => client.queries.bookConnection(vars), "bookConnection"),
        60
      ).catch(() => []),
    ]);
  const data = homeData.data.home as any;
  const seminar = resolveUpcomingZoomSeminar(zoomInfoData?.data?.zoomInfo);

  const pickHomeItems = <
    T extends { _sys?: { relativePath?: string | null; filename?: string | null } | null; title?: string | null }
  >(
    items: any[] | null | undefined,
    refKey: string,
    allNodes: T[],
    limit: number,
    decorate: (node: T, idx: number) => T
  ): T[] => {
    if (!Array.isArray(items) || items.length === 0) return [];
    const picked: T[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < items.length && picked.length < limit; i++) {
      const refVal = items[i]?.[refKey];
      if (!refVal) continue;
      const rawRel =
        typeof refVal === 'string'
          ? refVal.replace(/^content\/[^/]+\//, '')
          : refVal?._sys?.relativePath || refVal?._sys?.filename || '';
      const cleanRel = rawRel.replace(/^\/+/, '');
      const match = allNodes.find((n) => {
        const nRel = (n._sys?.relativePath || '').replace(/^\/+/, '');
        const nFile = (n._sys?.filename || '').replace(/^\/+/, '');
        return (
          (cleanRel && (nRel === cleanRel || nFile === cleanRel)) ||
          (refVal?.title && n.title === refVal.title)
        );
      });
      if (match) {
        const key = match._sys?.relativePath || match._sys?.filename || match.title || String(i);
        if (!seen.has(key)) {
          seen.add(key);
          picked.push(decorate(match, picked.length));
        }
      }
    }
    return picked;
  };

  const nowMs = Date.now();
  const manualVideos = pickHomeItems(data.featuredVideos?.items, 'video', videoNodes as any[], 3, (n, i) => ({
    ...n,
    featured: 'yes',
    featuredPosition: String(i + 1),
  }));
  const manualLessons = pickHomeItems(data.featuredLessons?.items, 'lesson', lessonNodes as any[], 3, (n, i) => ({
    ...n,
    featured: 'yes',
    featuredPosition: String(i + 1),
  }));
  const manualRefs = pickHomeItems(
    data.latestReferences?.items,
    'reference',
    bibleReferenceNodes as any[],
    2,
    (n, i) => ({ ...n, addedDate: new Date(nowMs - i * 1000).toISOString() })
  );
  const manualImages = pickHomeItems(
    data.galleryPreview?.items,
    'image',
    bibleImageNodes as any[],
    4,
    (n, i) => ({ ...n, dateAdded: new Date(nowMs - i * 1000).toISOString() })
  );
  const manualBooks = pickHomeItems(data.featuredPublications?.items, 'book', bookNodes as any[], 2, (n, i) => ({
    ...n,
    featured: 'yes',
    featuredPosition: String(i + 1),
  }));

  const featuredVideos = resolveFeaturedVideos(manualVideos.length > 0 ? manualVideos : videoNodes);
  const featuredLessons = resolveFeaturedLessons(manualLessons.length > 0 ? manualLessons : lessonNodes);
  const latestReferences = resolveLatestReferences(manualRefs.length > 0 ? manualRefs : bibleReferenceNodes);
  const galleryImages = resolveLatestImages(manualImages.length > 0 ? manualImages : bibleImageNodes);
  const featuredBooks = resolveFeaturedBooks(manualBooks.length > 0 ? manualBooks : bookNodes).map((b) => ({
    badge: 'Book Highlight',
    title: b.title,
    author: b.author as string,
    description: b.description as string,
    coverImage: b.coverImage as string,
    downloadLink: ((b as any).pdfUrl as string) || (b.pdfFile as string) || null,
    detailLink: `/books/${b._sys?.filename}`,
  }));

  return (
    <div
      className="min-h-screen w-full flex flex-col relative text-foreground font-sans"
      style={{
        background:
          'radial-gradient(circle at top left, rgba(153,212,224,0.28), transparent 45%), radial-gradient(circle at bottom right, rgba(153,212,224,0.18), transparent 50%), linear-gradient(180deg, #FCFEFE 0%, #F4FBFC 20%, #EAF7FA 45%, #DDF2F6 70%, #C8E8EF 100%)',
      }}
    >
      {/* Top Announcement Bar */}
      <AnnouncementBar
        text={data.announcementText}
        subtext={data.announcementSubtext}
        zoomInfoData={zoomInfoData?.data?.zoomInfo}
      />

      {/* Universal Header (Sticky) */}
      <Header activePage="home" />

      {/* Rich Hero Section with Bible-Based Identity Statement */}
      <HomeHero data={data.hero} />

      {/* Featured Verse / Scripture of the Day */}
      <ScriptureOfTheDay data={data.scriptureOfTheDay} />

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-16">
        <FeaturedLessonsSection
          sectionTitle={data.featuredLessons?.sectionTitle}
          lessons={featuredLessons}
        />
        <LatestReferencesSection
          sectionTitle={data.latestReferences?.sectionTitle}
          items={latestReferences}
        />
        <FeaturedVideosSection
          sectionTitle={data.featuredVideos?.sectionTitle}
          videos={featuredVideos}
        />
        <ESwordSection />
        <GalleryPreviewSection
          sectionTitle={data.galleryPreview?.sectionTitle}
          items={galleryImages}
        />
        <FeaturedPublicationsSection
          data={{ ...data.featuredPublications, books: featuredBooks }}
        />
        <ZoomMeetingCard seminar={seminar} />
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
