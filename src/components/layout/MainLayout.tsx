"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex w-full bg-background">
      <Sidebar collapsed={collapsed} />
      <div className="flex flex-col flex-1 pb-10 min-w-0">
        <Header onToggleSidebar={() => setCollapsed(!collapsed)} />
        <main className="p-4 md:p-6 lg:p-8 flex-1">
          <div className="mx-auto w-full max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
