import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "./_components/SiteNav";
import { NewsletterForm } from "./_components/NewsletterForm";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Experiment 4 — Bluepeak Studio",
  description: "Multi-page design studio site with shared navigation, forms, and pure client-side validation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#fafaf8] text-stone-900 antialiased">
        <SiteNav />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-stone-200 bg-[#14332b] text-stone-200">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center">
            <div>
              <p className="text-base font-bold text-white">Bluepeak Studio</p>
              <p className="mt-1 text-xs text-stone-300">
                Brand systems, product interfaces, and accessible front-end engineering.
              </p>
              <div className="mt-3 flex gap-4 text-xs text-stone-300">
                <Link href="/" className="hover:text-white">Home</Link>
                <Link href="/about" className="hover:text-white">About</Link>
                <Link href="/services" className="hover:text-white">Services</Link>
                <Link href="/contact" className="hover:text-white">Contact</Link>
              </div>
            </div>
            <NewsletterForm />
          </div>
        </footer>
      </body>
    </html>
  );
}
