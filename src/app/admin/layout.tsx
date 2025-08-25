import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Briefcase,
  Users,
  Building,
  BarChart,
  Database,
  LogOut,
  LayoutGrid,
  RadioTower,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <aside className="fixed inset-y-0 left-0 z-10 flex w-60 flex-col border-r bg-card text-card-foreground">
        <div className="flex h-16 shrink-0 items-center border-b px-6">
          <Link href="#" className="flex items-center gap-2 font-semibold">
            <Briefcase className="h-6 w-6 text-primary" />
            <span>TalentFlow</span>
          </Link>
        </div>
        <nav className="flex flex-col gap-2 p-4">
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Main
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 text-primary transition-all"
          >
            <RadioTower className="h-4 w-4" />
            Broadcast
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <Users className="h-4 w-4" />
            Candidates
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <Building className="h-4 w-4" />
            Companies HR
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <BarChart className="h-4 w-4" />
            Analytics
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <Database className="h-4 w-4" />
            Database
          </Link>
        </nav>
        <div className="mt-auto p-4">
           <Button variant="ghost" className="w-full justify-start">
             <LogOut className="mr-2 h-4 w-4" />
             Logout
           </Button>
        </div>
      </aside>
      <div className="flex flex-col sm:pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          </div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <LayoutGrid className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>All Dashboards</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
