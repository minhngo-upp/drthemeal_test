"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CalendarDays, Users, PhoneCall, RefreshCcw, MessageSquare, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { conversations } from "@/lib/mock-data";

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Lịch làm việc", href: "/schedule", icon: CalendarDays },
  { title: "Bệnh nhân", href: "/patients", icon: Users },
  { title: "Follow-up", href: "/follow-up", icon: PhoneCall },
  { title: "Tái khám", href: "/revisit", icon: RefreshCcw },
  { title: "Tin nhắn", href: "/messages", icon: MessageSquare, badge: true },
];

export function Sidebar({ collapsed = false }: { collapsed?: boolean }) {
  const pathname = usePathname();
  const unreadCount = conversations.reduce((acc, curr) => acc + curr.unreadCount, 0);

  return (
    <div className={cn("hidden md:flex flex-col border-r bg-sidebar h-full text-sm shrink-0 sticky top-0 h-screen", collapsed ? "w-[64px]" : "w-[240px]")}>
      <div className="flex-1 py-4 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors mx-2 rounded-md",
                isActive ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground",
                collapsed ? "justify-center px-0" : ""
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "")} />
              {!collapsed && <span>{item.title}</span>}
              {!collapsed && item.badge && unreadCount > 0 && (
                <span className="ml-auto bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </Link>
          );
        })}
      </div>
      <div className="p-4 border-t border-sidebar-border">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors mx-2 rounded-md",
            pathname.startsWith("/settings") ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground",
            collapsed ? "justify-center px-0" : ""
          )}
        >
          <Settings className={cn("w-5 h-5", pathname.startsWith("/settings") ? "text-primary" : "")} />
          {!collapsed && <span>Cài đặt</span>}
        </Link>
      </div>
    </div>
  );
}
