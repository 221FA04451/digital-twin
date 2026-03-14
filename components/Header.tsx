import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/50 bg-[#032840]/90 backdrop-blur-xl transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex flex-shrink-0 items-center gap-2 transition-transform hover:scale-105 active:scale-95">
            <div className="relative h-10 w-32">
              <Image 
                src="/logo.png" 
                alt="Logo" 
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>
          <nav className="hidden space-x-6 md:flex">
            <Link href="/" className="text-sm font-medium text-gray-200 transition-colors hover:text-white">Home</Link>
            <Link href="#about" className="text-sm font-medium text-gray-200 transition-colors hover:text-white">About</Link>
            <Link href="#technology" className="text-sm font-medium text-gray-200 transition-colors hover:text-white">Technology</Link>
            <Link href="#applications" className="text-sm font-medium text-gray-200 transition-colors hover:text-white">Applications</Link>
            <Link href="#research" className="text-sm font-medium text-gray-200 transition-colors hover:text-white">Research</Link>
            <Link href="#contact" className="text-sm font-medium text-gray-200 transition-colors hover:text-white">Contact</Link>
          </nav>
          <div className="flex items-center md:hidden">
            {/* Mobile menu button */}
            <button className="text-gray-200 hover:text-white focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
