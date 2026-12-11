import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuthFormCard from '@/components/auth/AuthFormCard';
import { isGoogleAuthEnabled } from '@/lib/auth';

export const metadata = {
  title: 'Create Member Account',
  description: 'Create a free member account to bookmark Bible studies and save personal study notes.',
};

export const dynamic = 'force-dynamic';

export default function SignUpPage({
  searchParams,
}: {
  searchParams?: { redirect?: string };
}) {
  return (
    <div
      className="min-h-screen w-full flex flex-col relative text-foreground font-sans"
      style={{
        background:
          'radial-gradient(circle at top left, rgba(153,212,224,0.28), transparent 45%), radial-gradient(circle at bottom right, rgba(153,212,224,0.18), transparent 50%), linear-gradient(180deg, #FCFEFE 0%, #F4FBFC 20%, #EAF7FA 45%, #DDF2F6 70%, #C8E8EF 100%)',
      }}
    >
      <Header activePage="sign-up" />

      <main className="flex-1 w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-14">
        <AuthFormCard
          mode="sign-up"
          googleEnabled={isGoogleAuthEnabled()}
          redirectTo={searchParams?.redirect}
        />
      </main>

      <Footer />
    </div>
  );
}
