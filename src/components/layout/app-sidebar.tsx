'use client';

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
  BookHeart,
  Book,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navItems = [
  {
    href: '/',
    label: 'Coping Strategies',
    icon: HeartPulse,
  },
  {
    href: '/mood-tracker',
    label: 'Mood Tracker',
    icon: Smile,
  },
  {
    href: '/breathing-exercises',
    label: 'Breathing Exercises',
    icon: Wind,
  },
  {
    href: '/guided-meditation',
    label: 'Guided Meditation',
    icon: Wand,
  },
  {
    href: '/pain-journal',
    label: 'Pain Journal',
    icon: BookHeart,
  },
  {
    href: '/resilience-story',
    label: 'Resilience Story',
    icon: Book,
  },
  {
    href: '/education',
    label: 'Pain Education',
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
          <span className="text-lg font-semibold font-headline">
            Pain Pathways
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
