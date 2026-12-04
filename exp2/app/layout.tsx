import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./exp2.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Experiment 2 — Nebula Analytics (Bootstrap 5)",
  description: "Responsive B2B startup landing page built with Bootstrap 5.3 and scoped CSS.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <div className="exp2">{children}</div>
      </body>
    </html>
  );
}
