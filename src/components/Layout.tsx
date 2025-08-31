import Navbar from "./Navbar";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
      <footer className="gradient-bg border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-slate-300">
            <p className="text-sm">
              © {new Date().getFullYear()} Me-API Playground • Built with Next.js & MongoDB
            </p>
            <p className="text-xs mt-1 text-slate-400">
              Backend & AI Intern Assessment Project
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}