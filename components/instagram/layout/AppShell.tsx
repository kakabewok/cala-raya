"use client";

import { ReactNode } from "react";
import TopBar from "./TopBar";
import BottomNav from "./BottomNav";
import SideNav from "./SideNav";

interface AppShellProps {
  children: ReactNode;
  activeTab: "grid" | "reels" | "tagged";
  onTabChange: (tab: "grid" | "reels" | "tagged") => void;
  onHeartClick?: () => void;
  onSectionClick?: (sectionId: string) => void;
}

export default function AppShell({
  children,
  activeTab,
  onTabChange,
  onHeartClick,
  onSectionClick,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col transition-colors selection:bg-[#0095F6]/20">
      {/* Mobile Top Bar */}
      <TopBar onHeartClick={onHeartClick} />

      {/* Desktop Left Sidebar */}
      <SideNav
        activeTab={activeTab}
        onTabChange={onTabChange}
        onSectionClick={onSectionClick}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full lg:ml-[76px] xl:ml-[244px] flex flex-col items-center">
        <div className="w-full max-w-[935px] px-3 sm:px-6 lg:px-8 py-4 sm:py-8 pb-24 lg:pb-12">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={onTabChange}
      />
    </div>
  );
}
