import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { MainDashboard } from '@/components/dashboard/main-dashboard';
import {
  SidebarProvider,
  SidebarInset,
  Sidebar,
} from '@/components/ui/sidebar';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AppSidebar />
        <div className="flex flex-col w-full">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-background">
            <MainDashboard />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
