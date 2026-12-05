import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/home/AnnouncementBar';
import UpcomingSeminarsCard, { SeminarItem } from '@/components/lessons/UpcomingSeminarsCard';
import LessonCompletionButton from '@/components/lessons/LessonCompletionButton';
import ReadPdfLink from '@/components/common/ReadPdfLink';
import DownloadButton from '@/components/common/DownloadButton';
import { TinaMarkdown } from 'tinacms/dist/rich-text';
import { ArrowLeft, User, Award, FileText, Download, Globe } from 'lucide-react';
import { client } from '../../../../tina/__generated__/client';
import { JsonLd, SITE_URL } from '@/components/common/JsonLd';
import { refTitle } from '@/lib/featured';
import { resolveUpcomingZoomSeminar } from '@/lib/zoom';
import { isValidPdfUrl } from '@/lib/media';
import { fetchAllConnectionNodes } from '@/lib/tinaHelpers';

interface LessonPageProps {
  params: {
    slug: string[] | string;
  };
}

function resolveRelativePath(slug: string[] | string): string {
  const parts = Array.isArray(slug) ? slug : [slug];
  const joined = parts.join('/');
  return joined.endsWith('.mdx') ? joined : `${joined}.mdx`;
}

function resolveSlugString(slug: string[] | string): string {
  return Array.isArray(slug) ? slug.join('/') : slug;
}

export async function generateStaticParams() {
  try {
    const nodes = await fetchAllConnectionNodes(
      (vars) => client.queries.lessonConnection(vars),
      'lessonConnection'
    );
    return nodes
      .map((node) => {
        const rel = node?._sys?.relativePath;
        if (!rel) return null;
        const slug = rel.replace(/\.mdx?$/, '').split('/');
        return { slug };
      })
      .filter((item): item is { slug: string[] } => Boolean(item));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string[] | string };
}) {
  try {
    const relPath = resolveRelativePath(params.slug);
    let d: any;
    try {
      const res = await client.queries.lesson({ relativePath: relPath });
      d = res.data.lesson;
    } catch {
      const targetFilename = Array.isArray(params.slug)
        ? params.slug[params.slug.length - 1]
        : params.slug;
      const nodes = await fetchAllConnectionNodes(
        (vars) => client.queries.lessonConnection(vars),
        'lessonConnection'
      );
      const match = nodes.find((n) => n?._sys?.filename === targetFilename);
      if (match?._sys?.relativePath) {
        const res = await client.queries.lesson({
          relativePath: match._sys.relativePath,
        });
        d = res.data.lesson;
      }
    }
    return {
      title: d?.title,
      description: d?.description,
    };
  } catch {
    return {};
  }
}

export default async function LessonDetailPage({ params }: LessonPageProps) {
  let lessonRes;
  let pageRes;
  let zoomInfoRes;

  const relPath = resolveRelativePath(params.slug);
  const slugPath = resolveSlugString(params.slug);

  try {
    [lessonRes, pageRes, zoomInfoRes] = await Promise.all([
      client.queries
        .lesson(
          { relativePath: relPath },
          { fetchOptions: { cache: 'no-store' } }
        )
        .catch(async () => {
          const targetFilename = Array.isArray(params.slug)
            ? params.slug[params.slug.length - 1]
            : params.slug;
          const nodes = await fetchAllConnectionNodes(
            (vars) =>
              client.queries.lessonConnection(vars, {
                fetchOptions: { cache: 'no-store' },
              }),
            'lessonConnection'
          );
          const match = nodes.find((n) => n?._sys?.filename === targetFilename);
          if (match?._sys?.relativePath) {
            return client.queries.lesson(
              { relativePath: match._sys.relativePath },
              { fetchOptions: { cache: 'no-store' } }
            );
          }
          throw new Error('Lesson not found');
        }),
      client.queries.lessons(
        { relativePath: 'index.md' },
        { fetchOptions: { cache: 'no-store' } }
      ),
      client.queries
        .zoomInfo(
          { relativePath: 'index.md' },
          { fetchOptions: { cache: 'no-store' } }
        )
        .catch(() => null),
    ]);
  } catch {
    notFound();
  }

  const lesson = lessonRes?.data?.lesson;
  const pageData = pageRes?.data?.lessons;

  const seminar = resolveUpcomingZoomSeminar(zoomInfoRes?.data?.zoomInfo);
  const seminarItems: SeminarItem[] = seminar?.title
    ? [
        {
          title: seminar.title,
          schedule: [seminar.dateStr, seminar.timeStr].filter(Boolean).join(' | '),
          link: '/zoom-info',
          isLive: seminar.isLive,
        },
      ]
    : [];

  if (!lesson) {
    notFound();
  }

  const language: string | null = (lesson as any).language || null;
  const pdfTarget: string | null = (lesson as any).pdfUrl || lesson.pdfFile || null;
  const hasPdf = isValidPdfUrl(pdfTarget);
  const referenceText = [lesson.book, lesson.chapters].filter(Boolean).join(' ');
  const safeFilename = `${(slugPath.split('/').pop() || 'lesson').replace(/[^a-zA-Z0-9_-]/g, '-')}.pdf`;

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
        text={pageData?.announcementText}
        subtext={pageData?.announcementSubtext}
      />

      {/* Universal Header with active nav */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: lesson.title,
          description: lesson.description || undefined,
          url: `${SITE_URL}/lessons/${slugPath}`,
          learningResourceType: 'Lesson',
          inLanguage: language || undefined,
          teaches: 'Biblical Studies',
          isPartOf: { '@type': 'Course', name: 'SCRIPTURA Bible Lessons' },
        }}
      />
      <Header activePage="lessons" />

      {/* Breadcrumb Bar */}
      <div className="bg-muted border-b border-border py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-[10px]">→</span>
            <Link href="/lessons" className="hover:text-primary transition-colors">
              Bible Lessons
            </Link>
            <span className="text-[10px]">→</span>
            <span className="text-primary font-semibold truncate max-w-xs sm:max-w-md">
              {lesson.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Expository Content (8 cols) */}
          <article className="lg:col-span-8 space-y-8">
            {/* Back Navigation Link */}
            <Link
              href="/lessons"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-tertiary hover:text-primary transition-colors uppercase tracking-wider"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all lessons</span>
            </Link>

            {/* Lesson Header Card */}
            <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  {language && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-primary text-primary-foreground shadow-sm">
                      <Globe className="w-3 h-3" />
                      <span>{language}</span>
                    </span>
                  )}
                  <span className="text-[10px] font-bold text-tertiary uppercase tracking-widest px-2.5 py-1 bg-tertiary/10 rounded">
                    {refTitle(lesson.division)}
                  </span>
                </div>
                {referenceText && (
                  <span className="text-xs font-semibold text-primary px-2.5 py-0.5 border border-border rounded">
                    {referenceText}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-primary">
                {lesson.title}
              </h1>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {lesson.description}
              </p>

              {/* Action Buttons for Lesson PDF */}
              {hasPdf && (
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <ReadPdfLink
                    pdfFile={pdfTarget}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-bold rounded hover:bg-primary/95 transition-all shadow-sm"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Open Lesson PDF</span>
                  </ReadPdfLink>
                  <DownloadButton
                    file={pdfTarget || undefined}
                    filename={safeFilename}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border text-primary text-xs font-bold rounded hover:bg-muted transition-all"
                  >
                    <Download className="w-4 h-4 text-tertiary" />
                    <span>Download PDF</span>
                  </DownloadButton>
                </div>
              )}

              {(lesson.teacher || lesson.difficulty) && (
                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
                  {lesson.teacher && (
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-tertiary" />
                      <span>
                        Teacher: <strong className="text-primary">{lesson.teacher}</strong>
                      </span>
                    </div>
                  )}
                  {lesson.difficulty && (
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-tertiary" />
                      <span className="capitalize">
                        Level: <strong className="text-primary">{lesson.difficulty}</strong>
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Expository Markdown Content Body */}
            <div className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-sm prose prose-sm sm:prose max-w-none leading-relaxed text-foreground">
              {lesson.content ? (
                <TinaMarkdown content={lesson.content} />
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  No expository body notes recorded for this lesson yet.
                </p>
              )}
            </div>

            {/* Interactive Lesson Completion Tracker */}
            <LessonCompletionButton slug={slugPath} title={lesson.title} />
          </article>

          {/* Right Column: Sidebar Widgets (4 cols) */}
          {seminarItems.length > 0 && (
            <aside className="lg:col-span-4 space-y-8">
              <UpcomingSeminarsCard title={pageData?.seminarTitle} seminars={seminarItems} />
            </aside>
          )}
        </div>
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
