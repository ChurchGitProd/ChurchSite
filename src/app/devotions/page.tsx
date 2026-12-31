import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/home/AnnouncementBar';
import DevotionsExplorer from '@/components/devotions/DevotionsExplorer';
import { DevotionMonthlyPack, DevotionTabId, DEVOTION_TABS } from '@/lib/devotions';
import { fetchAllConnectionNodes } from '@/lib/tinaHelpers';
import { cachedTinaQuery } from '@/lib/cachedTina';
import { client } from '../../../tina/__generated__/client';

export const metadata = {
  title: 'Devotions',
  description:
    'Daily Heavenly Manna, Songs in the Night, Morning Devotions, and Precious Promise — 365-day multilingual devotional readings.',
};

export const revalidate = 3600;

interface DevotionsPageProps {
  searchParams?: {
    mn?: string;
    dn?: string;
    lang?: string;
    tab?: string;
  };
}

export default async function DevotionsPage({ searchParams }: DevotionsPageProps) {
  const [homeData, zoomInfoData, rawDevotions] = await Promise.all([
    cachedTinaQuery(['devotions-home'], () => client.queries.home({ relativePath: 'index.md' }), 60).catch(() => null),
    cachedTinaQuery(['devotions-zoom'], () => client.queries.zoomInfo({ relativePath: 'index.md' }), 60).catch(() => null),
    cachedTinaQuery(
      ['devotions-all'],
      () => fetchAllConnectionNodes((vars) => (client.queries as any).devotionConnection(vars), 'devotionConnection'),
      60
    ).catch(() => []),
  ]);

  const home = homeData?.data?.home;

  const packs: DevotionMonthlyPack[] = (rawDevotions || [])
    .filter((node): node is NonNullable<typeof node> => Boolean(node))
    .map((node: any) => ({
      devotionType: node.devotionType || 'Daily Heavenly Manna',
      language: node.language || 'English',
      month: Number(node.month) || 1,
      days: Array.isArray(node.days)
        ? node.days
            .filter(Boolean)
            .map((d: any) => ({
              day: Number(d.day) || 1,
              title: d.title || '',
              scripture: d.scripture || null,
              verseText: d.verseText || null,
              content: d.content || '',
            }))
        : [],
    }));

  const parsedMonth = searchParams?.mn ? Number(searchParams.mn) : undefined;
  const parsedDay = searchParams?.dn ? Number(searchParams.dn) : undefined;
  const validTab = DEVOTION_TABS.some((t) => t.id === searchParams?.tab)
    ? (searchParams?.tab as DevotionTabId)
    : 'manna';

  return (
    <div
      className="min-h-screen w-full flex flex-col relative text-foreground font-sans"
      style={{
        background:
          'radial-gradient(circle at top left, rgba(153,212,224,0.28), transparent 45%), radial-gradient(circle at bottom right, rgba(153,212,224,0.18), transparent 50%), linear-gradient(180deg, #FCFEFE 0%, #F4FBFC 20%, #EAF7FA 45%, #DDF2F6 70%, #C8E8EF 100%)',
      }}
    >
      <AnnouncementBar
        text={home?.announcementText}
        subtext={home?.announcementSubtext}
        zoomInfoData={zoomInfoData?.data?.zoomInfo}
      />

      <Header activePage="devotions" />

      {/* Breadcrumb Bar */}
      <div className="bg-muted border-b border-border py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-[10px]">→</span>
            <span className="text-primary font-semibold">Devotions</span>
          </nav>
        </div>
      </div>

      {/* Page Hero */}
      <section className="py-10 bg-gradient-to-b from-muted/30 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2.5">
            <span className="text-xs font-bold tracking-widest text-tertiary uppercase">
              365-Day Devotional Library
            </span>
            <h1 className="text-3xl font-heading font-bold text-primary">
              Daily Devotions
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Read Daily Heavenly Manna, Songs in the Night, Morning Devotions, and Precious Promise for any day of the year in your preferred language.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <DevotionsExplorer
          packs={packs}
          initialMonth={Number.isFinite(parsedMonth) ? parsedMonth : undefined}
          initialDay={Number.isFinite(parsedDay) ? parsedDay : undefined}
          initialLang={searchParams?.lang || 'en'}
          initialTab={validTab}
        />
      </main>

      <Footer />
    </div>
  );
}
