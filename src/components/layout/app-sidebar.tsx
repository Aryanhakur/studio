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
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { OmniAiLogo } from "@/components/icons";

export function AppSidebar() {
  return (
    <Sidebar
      className="border-r max-w-[280px]"
      collapsible="icon"
      variant="sidebar"
    >
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <OmniAiLogo className="w-8 h-8 text-primary" />
          <span className="text-lg font-semibold">OmniAI</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Dashboard" isActive>
              <Home />
              Dashboard
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Automation">
              <Bot />
              Automation
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Data Analysis">
              <BarChart2 />
              Data Analysis
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Predictive Models">
              <BrainCircuit />
              Models
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Code Execution">
              <Code2 />
              Code Execution
            </SidebarMenuButton>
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
