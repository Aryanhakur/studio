"use client";

import {
  BarChart2,
  Bot,
  BrainCircuit,
  Code2,
  Home,
  Settings,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { NexusLogo } from "@/components/icons";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      className="border-r max-w-[280px]"
      collapsible="icon"
      variant="sidebar"
    >
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <NexusLogo className="w-8 h-8 text-primary" />
          <span className="text-lg font-semibold">Nexus</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/">
              <SidebarMenuButton
                tooltip="Dashboard"
                isActive={pathname === '/'}
              >
                <Home />
                Dashboard
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/automation">
              <SidebarMenuButton
                tooltip="Automation"
                isActive={pathname === '/automation'}
              >
                <Bot />
                Automation
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/analysis">
              <SidebarMenuButton 
                tooltip="Data Analysis"
                isActive={pathname === '/analysis'}
              >
                <BarChart2 />
                Data Analysis
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/models">
              <SidebarMenuButton 
                tooltip="Predictive Models"
                isActive={pathname === '/models'}
              >
                <BrainCircuit />
                Models
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/code-execution">
              <SidebarMenuButton 
                tooltip="Code Execution"
                isActive={pathname === '/code-execution'}
              >
                <Code2 />
                Code Execution
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <Settings />
              Settings
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
