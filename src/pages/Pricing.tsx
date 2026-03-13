import React from 'react';
import { CheckCircle2} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const Pricing = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen font-sans text-slate-900 bg-[#fffdfa] selection:bg-[#a65d53] selection:text-white">
        
        {/* ========================================
            PRICING HERO SECTION (Dark Theme)
            ======================================== */}
        <section className="relative px-6 py-20 overflow-hidden border-b bg-slate-900 md:py-32 border-slate-800">
          {/* Decorative background effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#a65d53] rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none"></div>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('/images/Pricing-background.jpg')", backgroundSize: "cover", backgroundPosition: "center", mixBlendMode: "overlay" }}></div>
          
          <div className="relative z-10 mx-auto max-w-7xl">
            
            {/* Header matching screenshot content */}
            <div className="max-w-3xl mx-auto mb-16 text-center">
              <div className="inline-block mb-4 text-xs font-bold tracking-widest text-[#a65d53] uppercase">
                Pricing & Plans
              </div>
              <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
                Simple & flexible
              </h1>
              <p className="text-lg font-medium text-slate-400">
                Each plan comes with a 3-day Free Trial
              </p>
            </div>

            {/* 3-Column Pricing Grid */}
            <div className="grid max-w-6xl grid-cols-1 gap-8 mx-auto lg:grid-cols-3 lg:items-center">
              
              {/* Basic Plan */}
              <div className="flex flex-col p-8 transition-transform duration-300 border bg-slate-800/40 backdrop-blur-md border-slate-700/50 rounded-3xl hover:-translate-y-2">
                <h3 className="mb-6 text-2xl font-bold text-center text-white">Basic</h3>
                
                <div className="pb-8 mb-8 text-center border-b border-slate-700/50">
                  <span className="text-5xl font-extrabold text-white">€29</span>
                  <span className="ml-1 text-sm font-medium text-slate-400">/Per Month</span>
                </div>
                
                <ul className="mb-8 space-y-4 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Access to Basic Courses
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Access on any device
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Cancel Anytime
                  </li>
                </ul>

                <Link to="/signup" className="text-center w-full py-4 mt-auto text-sm font-bold text-white transition-colors border rounded-xl border-slate-600 bg-slate-700/50 hover:bg-slate-700">
                  Sign up now
                </Link>
              </div>

              {/* Premium Plan (Center, Highlighted) */}
              <div className="relative flex flex-col p-10 transition-transform duration-300 border shadow-2xl bg-slate-800/80 backdrop-blur-md border-[#a65d53]/50 rounded-3xl hover:-translate-y-2 shadow-[#a65d53]/10 transform lg:-translate-y-4">
                {/* Subtle glow behind center card */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#a65d53]/10 to-transparent rounded-3xl pointer-events-none"></div>
                
                <h3 className="mb-6 text-2xl font-bold text-center text-[#a65d53]">Premium</h3>
                
                <div className="mb-8 text-center pb-8 border-b border-[#a65d53]/30">
                  <span className="text-5xl font-extrabold text-white">€99</span>
                  <span className="ml-1 text-sm font-medium text-slate-400">/Per Month</span>
                </div>
                
                <ul className="mb-8 space-y-4 text-sm font-medium text-slate-200">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Access to All Courses
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Access On Any Device
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Unlimited Downloads
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Unlimited Transcripts
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Cancel Anytime
                  </li>
                </ul>

                <Link to="/signup" className="text-center w-full py-4 mt-auto text-sm font-bold text-white transition-all bg-[#a65d53] rounded-xl hover:bg-[#8c4e45] shadow-[0_4px_14px_0_rgba(166,93,83,0.39)]">
                  Sign up now
                </Link>
              </div>

              {/* Standard Plan */}
              <div className="flex flex-col p-8 transition-transform duration-300 border bg-slate-800/40 backdrop-blur-md border-slate-700/50 rounded-3xl hover:-translate-y-2">
                <h3 className="mb-6 text-2xl font-bold text-center text-white">Standard</h3>
                
                <div className="pb-8 mb-8 text-center border-b border-slate-700/50">
                  <span className="text-5xl font-extrabold text-white">€59</span>
                  <span className="ml-1 text-sm font-medium text-slate-400">/Per Month</span>
                </div>
                
                <ul className="mb-8 space-y-4 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Access to Advanced Courses
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Access on any device
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Limited Downloads
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Limited Transcripts
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#a65d53] shrink-0" /> Cancel Anytime
                  </li>
                </ul>

                <Link to="/signup" className="text-center w-full py-4 mt-auto text-sm font-bold text-white transition-colors border rounded-xl border-slate-600 bg-slate-700/50 hover:bg-slate-700">
                  Sign up now
                </Link>
              </div>

            </div>

            {/* Trust Signal */}
            
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
};

export default Pricing;

