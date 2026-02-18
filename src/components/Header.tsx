import Link from 'next/link';
import { Brain } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-slate-900 transition-colors hover:text-teal-600">
          <Brain className="h-6 w-6 text-teal-600" />
          <span>MyMonkMindset</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors">
            Features
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors">
            How it Works
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors">
            Pricing
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden text-sm font-medium text-slate-600 hover:text-teal-600 md:block transition-colors">
            Log in
          </Link>
          <button className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-teal-700 hover:shadow-lg active:scale-95">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
