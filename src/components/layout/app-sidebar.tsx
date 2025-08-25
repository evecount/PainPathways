"use client";

import {
  BookOpen,
  HeartPulse,
  Home,
  LayoutDashboard,
  MessageSquareHeart,
  Smile,
  Waves,
  Wind,
  Wand,
  BookHeart
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";

const navItems = [
  {
    href: "/",
    label: "AI Assistant",
    icon: MessageSquareHeart,
  },
  {
    href: "/coping-strategies",
    label: "Coping Strategies",
    icon: HeartPulse,
  },
  {
    href: "/mood-tracker",
    label: "Mood Tracker",
    icon: Smile,
  },
  {
    href: "/breathing-exercises",
    label: "Breathing Exercises",
    icon: Wind,
  },
  {
    href: "/guided-meditation",
    label: "Guided Meditation",
    icon: Wand,
  },
  {
    href: "/pain-journal",
    label: "Pain Journal",
    icon: BookHeart,
  },
  {
    href: "/education",
    label: "Pain Education",
    icon: BookOpen,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <Waves className="h-5 w-5 text-accent-foreground" />
          </div>
          <span className="text-lg font-semibold font-headline">Pain Pathways</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
