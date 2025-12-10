import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '../../../supabase/server';
import AppSidebar from '@/components/app-sidebar';
import AppNavbar from '@/components/app-navbar';
import { PageLoader } from '@/components/loading-states';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect('/sign-in');
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <div className="flex flex-1 flex-col overflow-hidden pl-64 transition-all duration-300">
        <AppNavbar />
        <main className="flex-1 overflow-y-auto bg-background">
          <Suspense fallback={<PageLoader />}>
            {children}
          </Suspense>
        </main>
      </div>
    </div>
  );
}
