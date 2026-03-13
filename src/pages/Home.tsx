import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  CheckCircle2,
  BookOpen,
  Layers,
  Trophy 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const LearnWebAcademyLightMode = () => {
  return (
    <>
     <Header />
    <div className="min-h-screen font-sans text-slate-900 bg-white selection:bg-[#a65d53] selection:text-white">
      
     
   

      {/* Add top padding to account for fixed header */}
   
        
        {/* ========================================
            HERO SECTION
            ======================================== */}
        <section className="relative pt-16 pb-24 md:pt-28 md:pb-36 overflow-hidden bg-[#fffdfa]">
          {/* Background decorative blob */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#a65d53] rounded-full mix-blend-multiply filter blur-[120px] opacity-10 transform translate-x-1/2 -translate-y-1/4"></div>
          
          <div className="relative z-10 grid items-center gap-16 px-6 mx-auto max-w-7xl lg:grid-cols-2" >
            
            {/* Hero Content - Exact LearnWebAcademy Text */}
            <div className="max-w-xl">
              <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.1] mb-6 tracking-tight text-slate-900">
                Learn To Make Websites With Confidence.
              </h1>
              <p className="mb-8 text-lg font-medium leading-relaxed md:text-xl text-slate-600">
                LearnWebAcademy was built to help beginners and intermediate users break through learning plateaus. Our bite-sized lessons and progressive curriculum make tough concepts feel manageable.
              </p>
              
              <div className="flex flex-col gap-4 mb-6 sm:flex-row">
                <Link to="/pricing" className="bg-[#a65d53] hover:bg-[#8c4e45] text-white text-center px-8 py-4 rounded-xl font-bold text-lg transition-all whitespace-nowrap shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5">
                  Get Started Now
                </Link>
                <Link to="/library" className="px-8 py-4 text-lg font-bold text-center transition bg-white border shadow-sm rounded-xl hover:bg-slate-50 border-slate-200 text-slate-900 whitespace-nowrap">
                  View Library
                </Link>
              </div>
            </div>

            {/* Hero Image / Code Window mock */}
            <div className="relative w-full max-w-lg mx-auto lg:max-w-full">
              <div className="overflow-hidden transition-transform duration-500 transform border shadow-2xl bg-slate-900 rounded-xl border-slate-800 lg:rotate-2 hover:rotate-0">
                {/* Window Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="ml-4 font-mono text-xs text-slate-400">functions.php</span>
                </div>
                {/* Code Content */}
                <div className="p-6 font-mono text-sm leading-relaxed text-slate-300">
                  <p><span className="text-pink-400">&lt;?php</span></p>
                  <p><span className="text-pink-400">function</span> <span className="text-blue-400">LearnWebAcademy_setup</span>() {'{'}</p>
                  <p className="ml-4"><span className="text-slate-500">{"// Build with confidence"}</span></p>
                  <p className="ml-4"><span className="text-blue-200">add_theme_support</span>( <span className="text-yellow-300">'title-tag'</span> );</p>
                  <p className="ml-4"><span className="text-blue-200">add_theme_support</span>( <span className="text-yellow-300">'post-thumbnails'</span> );</p>
                  <p className="ml-4"><br/></p>
                  <p className="ml-4"><span className="text-pink-400">if</span> ( <span className="text-blue-200">user_is_learning</span>() ) {'{'}</p>
                  <p className="ml-8"><span className="text-blue-400">echo</span> <span className="text-yellow-300">"Plateaus broken!"</span>;</p>
                  <p className="ml-4">{'}'}</p>
                  <p>{'}'}</p>
                  <p className="mt-4"><span className="text-blue-200">add_action</span>( <span className="text-yellow-300">'after_setup_theme'</span>, <span className="text-yellow-300">'LearnWebAcademy_setup'</span> );<span className="ml-1 text-white animate-pulse">|</span></p>
                </div>
              </div>
              
              {/* Floating decorative elements */}
              <div className="absolute flex items-center gap-4 p-4 bg-white border shadow-xl -bottom-6 -left-6 rounded-xl border-slate-100 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Curriculum loaded</p>
                  <p className="text-xs font-medium text-slate-500">Ready to learn</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================
            HOW IT WORKS (STEPS) SECTION - HORIZONTAL LAYOUT
            ======================================== */}
        <section className="relative py-24 overflow-hidden border-t bg-slate-900 border-slate-800">
          {/* Background image overlay */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "url('/images/background-how-it-works.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>
          
          {/* Gradient mask to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-900/95"></div>

          <div className="relative z-10 px-6 mx-auto max-w-7xl">
            
            {/* Header */}
            <div className="mb-20 text-center">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-[#a65d53] uppercase bg-[#a65d53]/10 px-4 py-1.5 rounded-full border border-[#a65d53]/20">
                STEPS
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                How It Works
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-slate-400">
                Get started in minutes. Our streamlined process makes learning effortless and straightforward.
              </p>
            </div>

            <div className="relative">
              {/* Desktop Horizontal Connecting Line */}
              <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] border-t-2 border-dashed border-slate-700 z-0"></div>

              {/* Steps Grid */}
              <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
                
                {/* Step 1 */}
                <div className="flex flex-col items-center text-center group">
                  {/* Glowing Icon Container */}
                  <div className="relative flex items-center justify-center w-24 h-24 mb-8 rounded-full bg-slate-900 border-4 border-slate-800 group-hover:border-[#a65d53] transition-colors duration-500 shadow-xl group-hover:shadow-[0_0_30px_rgba(166,93,83,0.3)] z-10">
                    <div className="absolute top-0 right-0 flex items-center justify-center w-6 h-6 -mt-2 -mr-2 text-xs font-bold text-white bg-[#a65d53] rounded-full">
                      1
                    </div>
                    <svg className="w-10 h-10 text-white transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </div>
                  {/* Card Content */}
                  <div className="relative w-full p-8 overflow-hidden transition-all duration-300 border bg-slate-800/40 backdrop-blur-md border-slate-700/50 rounded-2xl group-hover:-translate-y-2 group-hover:bg-slate-800/60">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#a65d53] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <h3 className="mb-3 text-xl font-bold text-white">Create an account</h3>
                    <p className="text-sm leading-relaxed text-slate-400">Quick signup unlocks immediate access to the entire professional course library.</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center text-center group">
                  {/* Glowing Icon Container */}
                  <div className="relative flex items-center justify-center w-24 h-24 mb-8 rounded-full bg-slate-900 border-4 border-slate-800 group-hover:border-[#a65d53] transition-colors duration-500 shadow-xl group-hover:shadow-[0_0_30px_rgba(166,93,83,0.3)] z-10">
                    <div className="absolute top-0 right-0 flex items-center justify-center w-6 h-6 -mt-2 -mr-2 text-xs font-bold text-white bg-[#a65d53] rounded-full">
                      2
                    </div>
                    <svg className="w-10 h-10 text-white transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                    </svg>
                  </div>
                  {/* Card Content */}
                  <div className="relative w-full p-8 overflow-hidden transition-all duration-300 border bg-slate-800/40 backdrop-blur-md border-slate-700/50 rounded-2xl group-hover:-translate-y-2 group-hover:bg-slate-800/60">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#a65d53] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <h3 className="mb-3 text-xl font-bold text-white">Dive into Courses</h3>
                    <p className="text-sm leading-relaxed text-slate-400">Choose your skill level and follow our structured, beginner-to-pro learning tracks.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center text-center group">
                  {/* Glowing Icon Container */}
                  <div className="relative flex items-center justify-center w-24 h-24 mb-8 rounded-full bg-slate-900 border-4 border-slate-800 group-hover:border-[#a65d53] transition-colors duration-500 shadow-xl group-hover:shadow-[0_0_30px_rgba(166,93,83,0.3)] z-10">
                    <div className="absolute top-0 right-0 flex items-center justify-center w-6 h-6 -mt-2 -mr-2 text-xs font-bold text-white bg-[#a65d53] rounded-full">
                      3
                    </div>
                    <svg className="w-10 h-10 text-white transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </div>
                  {/* Card Content */}
                  <div className="relative w-full p-8 overflow-hidden transition-all duration-300 border bg-slate-800/40 backdrop-blur-md border-slate-700/50 rounded-2xl group-hover:-translate-y-2 group-hover:bg-slate-800/60">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#a65d53] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <h3 className="mb-3 text-xl font-bold text-white">Download Anytime</h3>
                    <p className="text-sm leading-relaxed text-slate-400">Take your education offline. Access your lessons anywhere, even without a connection.</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ========================================
            ABOUT US SECTION
            ======================================== */}
        <section className="py-24 bg-white border-t border-slate-200">
          <div className="grid items-center gap-16 px-6 mx-auto max-w-7xl lg:grid-cols-2">
            <div>
              <div className="inline-block bg-[#a65d53]/10 text-[#a65d53] border border-[#a65d53]/20 font-bold px-4 py-1.5 rounded-full text-xs mb-6 uppercase tracking-wider">
                About Us
              </div>
              <h2 className="mb-6 text-3xl font-extrabold tracking-tight md:text-4xl text-slate-900">
                Simplifying the way you learn WP & Coding.
              </h2>
              <p className="mb-6 text-lg font-medium leading-relaxed text-slate-600">
                LearnWebAcademy was built to help beginners and intermediate users break through learning plateaus. Our bite-sized lessons and progressive curriculum make tough concepts feel manageable.
              </p>
              <p className="text-lg font-medium leading-relaxed text-slate-600">
                Our teaching style is focused on clarity, with just enough repetition to help key concepts stick without becoming boring.
              </p>
            </div>
            <div className="relative">
              {/* Offset decorative background box */}
              <div className="absolute inset-0 transform translate-x-4 translate-y-4 bg-slate-100 rounded-2xl"></div>
              <img 
                src="/images/About-us.jpg" 
                alt="Students learning coding" 
                className="relative object-cover w-full border shadow-xl rounded-2xl border-slate-200"
              />
            </div>
          </div>
        </section>

        {/* ========================================
            WHAT WE OFFER
            ======================================== */}
        <section className="py-24 overflow-hidden text-white bg-[#0f172a] border-t border-slate-800">
          <div className="grid items-center gap-16 px-6 mx-auto max-w-7xl lg:grid-cols-2">
            
            <div>
              <div className="inline-block bg-[#a65d53]/20 text-[#a65d53] font-bold px-4 py-1.5 rounded-full text-xs mb-6 border border-[#a65d53]/30 uppercase tracking-wider">
                What We Offer
              </div>
              <h2 className="mb-6 text-3xl font-extrabold tracking-tight md:text-4xl">
                Our teaching style is focused on <span className="text-[#a65d53]">clarity.</span>
              </h2>
              <p className="mb-10 text-lg font-medium leading-relaxed text-slate-300">
                We use just enough repetition to help key concepts stick without becoming boring. Everything you need to succeed in web development is right here.
              </p>
              
              <ul className="space-y-8">
                <li className="flex gap-4">
                  <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 border shadow-inner rounded-xl bg-slate-800 border-slate-700">
                    <BookOpen className="w-6 h-6 text-[#a65d53]" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold">Great resources</h4>
                    <p className="text-base font-medium text-slate-400">Get access to curated learning materials to support your growth.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 border shadow-inner rounded-xl bg-slate-800 border-slate-700">
                    <Layers className="w-6 h-6 text-[#a65d53]" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold">Various topics</h4>
                    <p className="text-base font-medium text-slate-400">Choose lessons based on your knowledge, needs, and skills.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 border shadow-inner rounded-xl bg-slate-800 border-slate-700">
                    <Trophy className="w-6 h-6 text-[#a65d53]" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold">Excellent results</h4>
                    <p className="text-base font-medium text-slate-400">Achieve your goals with expert-led, effective training.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Decorative UI Mockup */}
            <div className="relative">
              {/* Background pattern */}
              <div className="absolute inset-0 bg-[#a65d53] opacity-20 rounded-2xl transform translate-x-4 translate-y-4 blur-sm"></div>
              
              <img 
                src="/images/what-we-offer.jpg" 
                alt="Programming screen" 
                className="relative object-cover w-full border shadow-2xl rounded-2xl border-slate-700"
              />
            </div>
            
          </div>
        </section>


        {/* ========================================
            DARK MODERN FOOTER 
            ======================================== */}
        

      </div>
 
     <Footer />
    </>
  );
};

export default LearnWebAcademyLightMode;