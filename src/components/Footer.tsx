import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Github, Linkedin } from 'lucide-react';



const Footer: React.FC = () => {
  return (
     <footer className=" pb-10 bg-[#0a0f18] text-slate-300 border-t">  
     

             {/* ========================================
            BOTTOM CTA 
            ======================================== */}
      


     <section className="relative py-24  overflow-hidden bg-white">
          <div className="absolute inset-0 bg-slate-50/50"></div>
          {/* Subtle geometric pattern */}
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
          
          <div className="relative z-10 max-w-4xl px-6 mx-auto text-center">
            <h2 className="mb-6 text-4xl font-extrabold tracking-tight md:text-5xl text-slate-900">
              Ready to break through learning plateaus?
            </h2>
            <p className="mb-10 text-xl font-medium text-slate-600">
              Start making websites with confidence today.
            </p>
            
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/pricing" className="px-8 py-4 text-lg font-bold text-white transition-all bg-[#a65d53] rounded-xl shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5 hover:bg-[#8c4e45]">
                Get Started Now
              </Link>
              <Link to="/pricing" className="px-8 py-4 text-lg font-bold text-center transition bg-white border shadow-sm rounded-xl hover:bg-slate-50 border-slate-200 text-slate-900 whitespace-nowrap">
                View Pricing
              </Link>
            </div>
          </div>
        </section>


          <div className="grid grid-cols-1 gap-12 pt-20 pb-6 mx-auto mb-16 max-w-7xl md:grid-cols-2 lg:grid-cols-5  px-4">
            
            <div className="lg:col-span-2">
              
              <button className="flex items-center gap-3 mb-6 text-2xl font-extrabold tracking-tight text-white group">
           <img src=" images/LOGO-web-academy-footer.svg" alt="" />
              </button>
              <p className="max-w-sm mb-8 text-sm font-medium leading-relaxed text-slate-400">
                Helping beginners and intermediate users break through learning plateaus with clarity, focus, and expert-led curriculum.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-4 hidden">
                <a href="/" className="flex items-center justify-center w-10 h-10 transition-colors border rounded-full border-slate-700 text-slate-400 hover:bg-[#a65d53] hover:text-white hover:border-[#a65d53]">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="/" className="flex items-center justify-center w-10 h-10 transition-colors border rounded-full border-slate-700 text-slate-400 hover:bg-[#a65d53] hover:text-white hover:border-[#a65d53]">
                  <Github className="w-4 h-4" />
                </a>
                <a href="/" className="flex items-center justify-center w-10 h-10 transition-colors border rounded-full border-slate-700 text-slate-400 hover:bg-[#a65d53] hover:text-white hover:border-[#a65d53]">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="mb-6 text-sm font-bold tracking-widest text-white uppercase">Platform</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-400">
                <li><Link to="/" className="transition-colors hover:text-[#a65d53]">Home</Link></li>
                <li><Link to="/library" className="transition-colors hover:text-[#a65d53]">Library</Link></li>
                <li><Link to="/pricing" className="transition-colors hover:text-[#a65d53]">Pricing Plans</Link></li>
              
              </ul>
            </div>
            
            <div>
              <h4 className="mb-6 text-sm font-bold tracking-widest text-white uppercase">Legal</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-400">
                <li><Link to="/terms-and-conditions" className="transition-colors hover:text-[#a65d53]">Terms & Conditions</Link></li>
                <li><Link to="/privacy-policy" className="transition-colors hover:text-[#a65d53]">Privacy Policy</Link></li>
                
              </ul>
            </div>
            
            <div>
              <h4 className="mb-6 text-sm font-bold tracking-widest text-white uppercase">Contact</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-400">
                <li className="flex flex-col">
                  <span className="mb-1 text-slate-500">Email Us:</span>
                  <a href="mailto:support@LearnWebAcademy.com" className="text-white hover:text-[#a65d53] transition-colors">support@LearnWebAcademy.com</a>
                </li>
                <li className="flex flex-col mt-4">
             
                </li>
              </ul>
            </div>
          </div>
          
          {/* Footer Bottom */}
          <div className="flex flex-col items-center justify-between gap-4 px-6 pt-8 mx-auto text-center border-t max-w-7xl border-slate-800 md:text-left md:flex-row">
            <p className="text-sm font-medium text-slate-500">
              © {new Date().getFullYear()} LearnWebAcademy. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm font-medium text-slate-500">
            
            </div>
          </div>
        </footer>
  );
};

export default Footer;
