import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/home/AnnouncementBar';
import LessonsExplorer from '@/components/lessons/LessonsExplorer';
import { LessonCardData } from '@/components/lessons/LessonCard';
import { refTitle } from '@/lib/featured';
import { fetchAllConnectionNodes } from '@/lib/tinaHelpers';
import { client } from '../../../tina/__generated__/client';

import { cachedTinaQuery } from '@/lib/cachedTina';

export const metadata = {
  title: 'Bible Study',
  description: 'Explore Bible Study PDFs, structured studies, and expository guides across multiple languages.',
};

export const revalidate = 3600;

export default async function Lessons() {
  const [lessonsPageData, rawNodes, zoomInfoData, genreNodes] = await Promise.all([
    cachedTinaQuery(['lessons-static'], () => client.queries.lessons({ relativePath: 'index.md' }), 60),
    cachedTinaQuery(
      ['lessons-list'],
      () => fetchAllConnectionNodes((vars) => client.queries.lessonConnection(vars), 'lessonConnection'),
      60
    ),
    cachedTinaQuery(['lessons-zoom'], () => client.queries.zoomInfo({ relativePath: 'index.md' }), 60).catch(() => null),
    cachedTinaQuery(
      ['lessons-genres'],
      () => fetchAllConnectionNodes((vars) => client.queries.genreConnection(vars), 'genreConnection'),
      60
    ).catch(() => []),
  ]);

  const cmsGenres = Array.from(
    new Set(
      (genreNodes || [])
        .filter((g): g is NonNullable<typeof g> => Boolean(g?.title))
        .map((g) => g.title.trim())
        .filter(Boolean)
    )
  ).sort();

  const data = lessonsPageData.data.lessons;

  const allLessons: LessonCardData[] = rawNodes
    .filter((node): node is NonNullable<typeof node> => Boolean(node))
    .map((node) => ({
      slug: node._sys.relativePath.replace(/\.mdx?$/, ''),
      title: node.title,
      reference: [node.book, node.chapters].filter(Boolean).join(' '),
      division: refTitle(node.division),
      genre: refTitle((node as any).genre) || null,
      teacher: node.teacher || '',
      description: node.description,
      pdfFile: (node as any).pdfUrl || node.pdfFile || null,
      thumbnail: (node as any).thumbnail || (node as any).image || null,
      language: (node as any).language || null,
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

      {/* Universal Header with active nav */}
      <Header activePage="lessons" />

      {/* Breadcrumb Bar */}
      <div className="bg-muted border-b border-border py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-[10px]">→</span>
            <span className="text-primary font-semibold">Bible Study</span>
          </nav>
        </div>
      </div>

      {/* Page Intro / Hero Section */}
      <section className="py-12 bg-gradient-to-b from-muted/30 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold tracking-widest text-tertiary uppercase">
              {data.hero?.badge || 'Curriculum & Exegesis'}
            </span>
            <h1 className="text-3xl font-heading font-bold text-primary">
              {data.hero?.headline || 'Bible Study'}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {data.hero?.subheadline ||
                'Structured, text-centered Bible studies and downloadable PDFs across multiple languages.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <LessonsExplorer
          lessons={allLessons}
          genres={cmsGenres}
          searchPlaceholder={data.searchPlaceholder || 'Search Bible Study...'}
        />
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
