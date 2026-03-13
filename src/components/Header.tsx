import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Custom Minimal SVG Icons
const Menu = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const UserIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState({ name: 'English', flag: '/images/flags/us.svg' });
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Simulated authentication state

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const languages = [
    { name: 'English', flag: '/images/flags/us.svg' },
    { name: 'Español', flag: '/images/flags/es.svg' },
    { name: 'Français', flag: '/images/flags/fr.svg' }
  ];

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="relative z-50 w-full transition-all duration-300 border-b bg-slate-900/90 ">
      <div className="flex items-center justify-between h-20 px-6 mx-auto max-w-7xl">
        
        {/* Left side: Logo */}
        <div className="flex items-center gap-10">
          <Link to="/" onClick={closeMenu} className="flex items-center gap-3 text-2xl font-extrabold">
            <img src="images/LOGO-web-academy-footer.svg" alt="Web Academy Logo" className="h-12" />
          </Link>
        </div>

        {/* Middle: Desktop Links */}
        <div className="items-center hidden gap-8 text-sm font-bold lg:flex text-slate-300">
          <Link to="/" className="transition-colors hover:text-white">Home</Link>
          <Link to="/library" className="transition-colors hover:text-white">Library</Link>
          <Link to="/pricing" className="transition-colors hover:text-white">Pricing</Link>
        </div>

        {/* Right side: Auth, Account & Language (Desktop Single Row) */}
        <div className="items-center hidden gap-6 lg:flex">
          <div className="flex items-center gap-5 pl-6 border-l border-slate-700">
            
            {/* Desktop Language Selector */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1.5 text-sm font-bold transition-colors text-slate-300 hover:text-white"
              >
                <img src={selectedLang.flag} alt={selectedLang.name} className="w-5 h-5 " />
                <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${isLangMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white  shadow-lg border border-slate-200 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.name}
                      onClick={() => {
                        setSelectedLang(lang);
                        setIsLangMenuOpen(false);
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                      <img src={lang.flag} alt={lang.name} className="w-5 h-5" />
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Conditional Rendering for Auth Buttons */}
            {isLoggedIn ? (
              <Link 
                to="/my-account" 
                title="My Account"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-[#a65d53] text-white transition-all shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5 hover:bg-[#8c4e45]"
              >
                <UserIcon className="w-5 h-5" />
              </Link>
            ) : (
              <>
                <button 
                  onClick={handleLogin}
                  className="text-sm font-bold transition-colors text-slate-300 hover:text-white whitespace-nowrap"
                >
                  Login
                </button>
                <Link to="/signup" className="text-sm font-bold bg-[#a65d53] text-white px-6 py-2.5 rounded-full hover:bg-[#8c4e45] transition-all shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5 whitespace-nowrap">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="p-2 text-white transition-colors rounded-md lg:hidden hover:bg-slate-800 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Dark Mobile Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 flex flex-col w-full gap-5 px-6 py-6 duration-200 border-b shadow-2xl bg-slate-900 border-slate-800 lg:hidden animate-in slide-in-from-top-4">
          <Link to="/" onClick={closeMenu} className="text-lg font-bold text-left transition-colors text-slate-300 hover:text-white">Home</Link>
          <Link to="/library" onClick={closeMenu} className="text-lg font-bold text-left transition-colors text-slate-300 hover:text-white">Library</Link>
          <Link to="/pricing" onClick={closeMenu} className="text-lg font-bold text-left transition-colors text-slate-300 hover:text-white">Pricing</Link>
          
          <hr className="my-2 border-slate-800" />
          
          {/* Mobile Auth Buttons */}
          <div className="flex items-center gap-3 mt-2">
            {isLoggedIn ? (
              <>
                <Link 
                  to="/my-account" 
                  onClick={closeMenu}
                  className="flex items-center justify-center shrink-0 w-12 h-12 rounded-full bg-[#a65d53] text-white shadow-lg hover:bg-[#8c4e45] transition-all"
                >
                  <UserIcon className="w-5 h-5" />
                </Link>
              </>
            ) : (
              <>
                <button 
                  onClick={handleLogin}
                  className="flex-1 py-3 text-center text-sm font-bold transition-colors border border-slate-700 rounded-xl text-white hover:bg-slate-800"
                >
                  Login
                </button>
                <Link 
                  to="/signup" 
                  onClick={closeMenu} 
                  className="flex-1 py-3 text-center text-sm font-bold text-white transition-colors bg-[#a65d53] rounded-xl shadow-lg hover:bg-[#8c4e45]"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;