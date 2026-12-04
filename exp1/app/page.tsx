import { SidebarProvider } from "@/components/ui/sidebar";
import "./exp1.css";
import { SkyParallax } from "@/components/SkyParallax";
import { SidebarNav } from "@/components/SidebarNav";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";

export default function Experiment1Page() {
  return (
    <div className="exp1-root">
      <SkyParallax />
      <SidebarProvider>
        <div className="relative z-10 mx-auto flex max-w-6xl gap-6 px-4 pb-16 pt-16 md:pt-6">
          <SidebarNav />
          <main className="min-w-0 flex-1 space-y-8">
            <HeroSection />
            <ProjectsSection />
            <AboutSection />
            <ContactSection />
            <footer className="pb-4 text-center font-mono text-xs text-slate-200/80">
              Experiment 1 • Responsive Personal Portfolio
            </footer>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
