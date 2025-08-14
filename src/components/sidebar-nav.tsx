
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, BotMessageSquare, FileQuestion, LogOut, Settings, FolderUp } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Icons } from './icons';

const navItems = [
  { href: '/tutor', icon: BotMessageSquare, label: 'AI Tutor' },
  { href: '/quiz', icon: FileQuestion, label: 'Quizzes' },
  { href: '/dashboard', icon: BarChart3, label: 'Dashboard' },
  { href: '/documents', icon: FolderUp, label: 'Documents' },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const { appUser, logout } = useAuth();

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-col border-r bg-card p-4">
      <div className="mb-8 flex items-center gap-2 px-2">
        <Icons.logo className="h-8 w-auto" />
        <h1 className="text-xl font-bold text-primary">QuantSage</h1>
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Button
            key={item.href}
            variant={pathname.startsWith(item.href) ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            asChild
          >
            <Link href={item.href}>
              <item.icon className="mr-2 h-4 w-4" />
              {item.label}
            </Link>
          </Button>
        ))}
      </nav>
      <div className="mt-auto">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-auto w-full justify-start p-2">
                 <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={appUser?.photoURL || ''} alt={appUser?.displayName || 'User'} />
                        <AvatarFallback>{getInitials(appUser?.displayName)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start">
                        <p className="font-medium">{appUser?.displayName || 'User'}</p>
                        <p className="text-xs text-muted-foreground">{appUser?.email}</p>
                    </div>
                </div>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{appUser?.displayName}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                    {appUser?.email}
                    </p>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
            </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      </div>
    </aside>
  );
}
