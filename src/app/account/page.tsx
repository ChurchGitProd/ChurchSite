import { redirect } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AccountDashboardClient from '@/components/member/AccountDashboardClient';
import { getServerSession } from '@/lib/auth';
import { listUserBookmarks, listUserStudyNotes, MemberBookmark, MemberStudyNote } from '@/lib/memberDb';

export const metadata = {
  title: 'My Library & Account',
  description: 'Manage your saved Bible lessons, videos, books, and personal study notes.',
};

export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  const session = await getServerSession();
  if (!session?.user?.id) {
    redirect('/sign-in?redirect=/account');
  }

  let bookmarks: MemberBookmark[] = [];
  let notes: MemberStudyNote[] = [];
  let dbWarning = false;

  try {
    [bookmarks, notes] = await Promise.all([
      listUserBookmarks(session.user.id),
      listUserStudyNotes(session.user.id),
    ]);
  } catch {
    dbWarning = true;
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col relative text-foreground font-sans"
      style={{
        background:
          'radial-gradient(circle at top left, rgba(153,212,224,0.28), transparent 45%), radial-gradient(circle at bottom right, rgba(153,212,224,0.18), transparent 50%), linear-gradient(180deg, #FCFEFE 0%, #F4FBFC 20%, #EAF7FA 45%, #DDF2F6 70%, #C8E8EF 100%)',
      }}
    >
      <Header activePage="account" />

      <main className="flex-1 w-full">
        <AccountDashboardClient
          user={{
            id: session.user.id,
            name: session.user.name || 'Member',
            email: session.user.email,
          }}
          initialBookmarks={bookmarks}
          initialNotes={notes}
          dbWarning={dbWarning}
        />
      </main>

      <Footer />
    </div>
  );
}
