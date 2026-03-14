"use client";

import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#032840] border-t border-white/5 pt-16 pb-8 text-sm w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8 border-b border-white/10 pb-12 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-block mb-6 transition-transform hover:scale-105 active:scale-95">
              <div className="relative h-14 w-48">
                <Image 
                  src="/logo.png" 
                  alt="Logo" 
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="mt-2 text-gray-400 leading-relaxed font-light">
              Pioneering the future of predictive healthcare with advanced digital twin simulations and AI analytics.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-base font-bold text-white tracking-wide">Solutions</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-gray-400 transition-colors hover:text-[#15e577]">Healthcare Digital Twins</Link></li>
              <li><Link href="#" className="text-gray-400 transition-colors hover:text-[#15e577]">Drug Simulation</Link></li>
              <li><Link href="#" className="text-gray-400 transition-colors hover:text-[#15e577]">Patient Dashboards</Link></li>
              <li><Link href="#" className="text-gray-400 transition-colors hover:text-[#15e577]">AI Predictions</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-base font-bold text-white tracking-wide">Company</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-gray-400 transition-colors hover:text-[#15e577]">About Us</Link></li>
              <li><Link href="#" className="text-gray-400 transition-colors hover:text-[#15e577]">Research & Publications</Link></li>
              <li><Link href="#" className="text-gray-400 transition-colors hover:text-[#15e577]">Careers</Link></li>
              <li><Link href="#" className="text-gray-400 transition-colors hover:text-[#15e577]">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-base font-bold text-white tracking-wide">Connect With Us</h3>
            <div className="flex items-center gap-4 mt-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#15e577] hover:text-[#032840] hover:scale-110 transition-all duration-300">
                <FaLinkedinIn className="h-5 w-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#15e577] hover:text-[#032840] hover:scale-110 transition-all duration-300">
                <FaFacebookF className="h-5 w-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#15e577] hover:text-[#032840] hover:scale-110 transition-all duration-300">
                <FaInstagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#15e577] hover:text-[#032840] hover:scale-110 transition-all duration-300">
                <FaYoutube className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-gray-500 font-light">
            &copy; {new Date().getFullYear()} Digital Twin Healthcare. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
