"use client";

import * as React from "react";

interface SidebarContextValue {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed, mobileOpen, setMobileOpen }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
  return ctx;
}

export function Sidebar({ className = "", children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <aside aria-label="Primary portfolio navigation" className={className} {...props}>
      {children}
    </aside>
  );
}

export function SidebarMenu({ className = "", ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return <ul className={`flex flex-col gap-1.5 ${className}`} {...props} />;
}

export function SidebarMenuItem({ className = "", ...props }: React.HTMLAttributes<HTMLLIElement>) {
  return <li className={className} {...props} />;
}
