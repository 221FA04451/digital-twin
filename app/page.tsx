"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {


  return (
    <div className="flex flex-col flex-1 w-full bg-[#f4f7fa]">
      {/* Premium Hero Section */}
      <div className="relative flex flex-col md:flex-row w-full bg-[#032840] min-h-[calc(100vh-4rem)] overflow-hidden">
        
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00cdeb]/10 blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#15e577]/10 blur-[150px]"></div>
        </div>

        {/* Left Content Half */}
        <div className="relative z-10 flex flex-col justify-center w-full md:w-1/2 p-6 sm:p-10 md:p-16 lg:p-24 text-white">
          <div className="space-y-6 max-w-2xl">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-[#15e577] mr-3"></span>
              <span className="text-xs font-medium tracking-wide text-gray-300 uppercase">Healthcare Innovation</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-[#00cdeb] leading-tight font-sans tracking-tight pb-2">
              Digital Twin <br/> Revolution
            </h1>
            
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-gray-300 font-sans backdrop-blur-sm">
              Intelligent virtual models representing individuals or populations using biological, clinical, and environmental data. Our platform powers predictive analytics, personalized treatments, and proactive patient care.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <a 
                href="#solutions"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-[#032840] bg-[#15e577] rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(21,229,119,0.5)] cursor-pointer"
              >
                <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
                <span className="relative">Explore Solutions</span>
                <svg className="w-5 h-5 ml-2 -mr-1 transition-transform duration-300 group-hover:translate-x-1 relative" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </a>
              
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-transparent border border-white/20 rounded-lg hover:bg-white/5 transition-all duration-300"
              >
                Book a Demo
              </a>
            </div>
          </div>
        </div>

        {/* Right Image Half */}
        <div className="relative w-full md:w-1/2 min-h-[50vh] md:min-h-full z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-[#032840] via-transparent to-transparent z-20"></div>
          <Image 
            src="/img-3.jpg" 
            alt="Digital twins in health illustration" 
            fill
            className="object-cover object-center transform transition-transform duration-1000 hover:scale-105"
            priority
          />
        </div>
      </div>

      {/* Solutions Section */}
      <section id="solutions" className="w-full pt-10 pb-20 bg-[#f4f7fa]">
        <div className="mx-[15%] mb-12">
          <div className="relative mb-6 md:mb-8 text-center max-w-3xl mx-auto">
            <span className="text-[#15e577] font-bold tracking-widest uppercase text-xs mb-3 block">Features & Capabilities</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#032840] mb-6 tracking-tight">
              Digital Twin Solutions
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#15e577] to-[#00cdeb] mx-auto mb-8 rounded-full"></div>
            <p className="text-gray-600 text-lg leading-relaxed font-light">
              Digital twins enable doctors to create individualized virtual models of patients. These models combine data from genomics, medical imaging, wearable devices, and electronic health records.
              <br/><br/>
              Using these digital representations, healthcare professionals can simulate treatments, predict possible side effects, and determine the most effective therapy before applying it to real patients.
            </p>
          </div>
        </div>

          {/* ADME Premium Section - Full Width */}
          <div className="w-full bg-white shadow-sm border-y border-gray-100 py-12 px-[5%] lg:px-[10%]">
            <div className="flex flex-col md:flex-row items-baseline gap-4 mb-10 max-w-7xl mx-auto">
              <h3 className="text-3xl font-bold text-[#032840] tracking-tight">Pharmacokinetics Parameters</h3>
              <div className="h-1 flex-grow bg-gradient-to-r from-[#15e577]/50 to-transparent rounded-full max-w-md hidden md:block"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
              {/* Absorption Card */}
              <div className="bg-[#f4f7fa] rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 group hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6 border-b border-gray-200 pb-4">
                  <span className="text-4xl font-extrabold text-[#032840] group-hover:text-[#15e577] transition-colors">A</span>
                  <span className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Absorption</span>
                </div>
                <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden bg-white">
                  <Image src="/A.png" alt="Absorption Process" fill className="object-cover transform group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>

              {/* Distribution Card */}
              <div className="bg-[#f4f7fa] rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 group hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6 border-b border-gray-200 pb-4">
                  <span className="text-4xl font-extrabold text-[#032840] group-hover:text-[#15e577] transition-colors">D</span>
                  <span className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Distribution</span>
                </div>
                <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden bg-white">
                  <Image src="/DI.png" alt="Distribution Process" fill className="object-cover transform group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>

              {/* Metabolism Card */}
              <div className="bg-[#f4f7fa] rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 group hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6 border-b border-gray-200 pb-4">
                  <span className="text-4xl font-extrabold text-[#032840] group-hover:text-[#15e577] transition-colors">M</span>
                  <span className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Metabolism</span>
                </div>
                <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden bg-white">
                  <Image src="/MI.png" alt="Metabolism Process" fill className="object-cover transform group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>

              {/* Excretion Card */}
              <div className="bg-[#f4f7fa] rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 group hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6 border-b border-gray-200 pb-4">
                  <span className="text-4xl font-extrabold text-[#032840] group-hover:text-[#15e577] transition-colors">E</span>
                  <span className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Excretion</span>
                </div>
                <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden bg-white">
                  <Image src="/EI.png" alt="Excretion Process" fill className="object-cover transform group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </div>
      </section>
    </div>
  );
}
