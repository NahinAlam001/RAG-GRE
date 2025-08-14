
'use client';

import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import SidebarNav from '@/components/sidebar-nav';
import { Skeleton } from '@/components/ui/skeleton';
import { Icons } from '@/components/icons';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading || !user) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <div className="flex items-center gap-4">
          <Icons.logo className="h-12 w-auto animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <SidebarNav />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
