"use client";

import {
  FolderKanban,
  Home,
  Mail,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  X,
} from "lucide-react";
import { Sidebar, SidebarMenu, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import { PORTFOLIO_DATA } from "@/app/data";

const ICONS = {
  hero: Home,
  projects: FolderKanban,
  about: User,
  contact: Mail,
} as const;

export function SidebarNav() {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();

  const renderLinks = (compact: boolean, onNavigate?: () => void) => (
    <SidebarMenu>
      {PORTFOLIO_DATA.navLinks.map((item) => {
        const Icon = ICONS[item.id as keyof typeof ICONS];
        return (
          <SidebarMenuItem key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              title={compact ? item.label : undefined}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Icon className="h-4 w-4 shrink-0 text-teal-200" aria-hidden="true" />
              {!compact && <span>{item.label}</span>}
            </a>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation menu"
        className="exp1-glass fixed left-4 top-4 z-40 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 md:hidden"
      >
        <Menu className="h-4 w-4" aria-hidden="true" />
        <span>Menu</span>
      </button>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true" aria-label="Portfolio menu">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={() => setMobileOpen(false)} />
          <Sidebar className="exp1-glass relative z-10 flex h-full w-64 flex-col justify-between p-4">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-3">
                <span className="font-mono text-sm font-semibold tracking-wide">
                  {PORTFOLIO_DATA.profile.name}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-lg p-1.5 text-slate-200 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {renderLinks(false, () => setMobileOpen(false))}
            </div>
            <p className="px-3 font-mono text-[11px] text-slate-300">Experiment 1</p>
          </Sidebar>
        </div>
      )}

      <Sidebar
        className={`exp1-glass sticky top-4 z-30 hidden h-[calc(100vh-2rem)] shrink-0 flex-col justify-between rounded-2xl p-3 transition-all duration-200 md:flex ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        <div>
          <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-3">
            {!collapsed && (
              <span className="truncate font-mono text-sm font-semibold">
                {PORTFOLIO_DATA.profile.name}
              </span>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="mx-auto rounded-lg p-1.5 text-slate-200 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {!collapsed && (
            <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-widest text-teal-200/80">
              Menu
            </p>
          )}
          {renderLinks(collapsed)}
        </div>

        {!collapsed && (
          <p className="px-3 font-mono text-[11px] text-slate-300">Experiment 1 • Portfolio</p>
        )}
      </Sidebar>
    </>
  );
}
