import { useState, useRef, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronLeft, ChevronRight, PlayCircle, Clock, BookOpen, Menu, X } from 'lucide-react';

// --- TYPES ---
interface CourseCard {
  category: string;
  title: string;
  image: string;
  duration: string;
  lessons: string;
  progress?: number;
}

interface CourseRowData {
  title: string;
  cards: CourseCard[];
}

// =========================================
// INDIVIDUAL SLIDER COMPONENT
// Manages its own scroll state and button disabling
// =========================================
const CourseSlider = ({ row, sectionId }: { row: CourseRowData; sectionId: string }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll position to enable/disable buttons
  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      // We use Math.ceil to account for fractional pixel scrolling on some screens
      setCanScrollRight(Math.ceil(scrollLeft) < scrollWidth - clientWidth - 1);
    }
  };

  // Check initial scroll state on mount and window resize
  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scrollRow = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const firstCard = container.querySelector('div'); 
      // Dynamically check gap based on responsive breakpoints (gap-4 is 16px, gap-6 is 24px)
      const gap = window.innerWidth >= 768 ? 24 : 16; 
      
      const scrollAmount = firstCard ? firstCard.clientWidth + gap : container.clientWidth; 
      container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id={sectionId} className="relative scroll-mt-24 lg:scroll-mt-12">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-4 mb-4 md:mb-6">
        <h2 className="text-lg font-bold tracking-tight md:text-2xl text-slate-900">
          {row.title}
        </h2>
        
        {/* Scroll Controls */}
        <div className="flex items-center flex-shrink-0 gap-2">
          <button 
            onClick={() => scrollRow('left')}
            disabled={!canScrollLeft}
            className={`w-9 h-9 md:w-10 md:h-10 rounded-full border border-slate-200 flex items-center justify-center transition-all shadow-sm
              ${!canScrollLeft 
                ? 'bg-slate-50 cursor-not-allowed opacity-50 text-slate-400' 
                : 'bg-white text-slate-600 hover:border-[#a65d53] hover:text-[#a65d53] hover:bg-[#a65d53]/5 cursor-pointer'
              }
            `}
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <button 
            onClick={() => scrollRow('right')}
            disabled={!canScrollRight}
            className={`w-9 h-9 md:w-10 md:h-10 rounded-full border border-slate-200 flex items-center justify-center transition-all shadow-sm
              ${!canScrollRight 
                ? 'bg-slate-50 cursor-not-allowed opacity-50 text-slate-400' 
                : 'bg-white text-slate-600 hover:border-[#a65d53] hover:text-[#a65d53] hover:bg-[#a65d53]/5 cursor-pointer'
              }
            `}
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Horizontal Scrolling Card Container */}
      <div 
        ref={scrollRef}
        onScroll={checkScroll} 
        className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-8 pt-2 -mt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-smooth"
      >
        {row.cards.map((card, cardIndex) => (
          <div 
            key={cardIndex} 
            // FIXED RESPONSIVE GRID: 
            // Mobile (1 item): w-full
            // Tablet (2 items): calc 50% minus half the gap
            // Desktop (3 items): calc 33.333% minus a portion of the gaps
            className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start bg-white rounded-2xl flex flex-col border border-slate-200 group hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#a65d53]/10 hover:border-[#a65d53]/40 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="w-full aspect-[16/9] relative overflow-hidden bg-slate-100 border-b border-slate-100">
              <img 
                src={card.image} 
                alt={card.title} 
                className="object-cover w-full h-full transition-transform duration-700 transform-gpu group-hover:scale-105 will-change-transform"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-white/20 text-slate-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md shadow-sm">
                {card.category}
              </div>
              <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 opacity-0 bg-slate-900/20 group-hover:opacity-100">
                <div className="bg-[#a65d53] p-3 rounded-full text-white shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <PlayCircle size={32} strokeWidth={1.5} className="ml-1" />
                </div>
              </div>
            </div>
            
            <div className="relative z-10 flex flex-col flex-grow p-5 sm:p-6">
              <h3 className="mb-4 text-base font-bold leading-snug transition-colors sm:text-lg text-slate-900 group-hover:text-[#a65d53] line-clamp-2">
                {card.title}
              </h3>
              
              <div className="flex items-center gap-4 mt-auto mb-5 text-xs font-medium sm:text-sm text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Clock size={16} className="text-slate-400" />
                  {card.duration}
                </div>
                <div className="flex items-center gap-1.5">
                  <BookOpen size={16} className="text-slate-400" />
                  {card.lessons}
                </div>
              </div>

              {card.progress && (
                <div className="w-full overflow-hidden rounded-full bg-slate-100 h-1.5 mt-2">
                  <div 
                    className="bg-[#a65d53] h-full rounded-full transition-all duration-500 ease-out" 
                    style={{ width: `${card.progress}%` }}
                  ></div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


// =========================================
// MAIN LIBRARY PAGE
// =========================================
const Library = () => {
  const categories = [
    "Next.js 14 Mastery",
    "Security & Maintenance",
    "WordPress Fundamentals",
    "Speed Optimization",
    "Theme Customization"
  ];

  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const getCategoryId = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const scrollToCategory = (categoryName: string): void => {
    setActiveCategory(categoryName);
    setIsSidebarOpen(false);
    
    const elementId = getCategoryId(categoryName);
    const element = document.getElementById(elementId);
    
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const courseRows: CourseRowData[] = [
    {
      title: "Next.js 14 Mastery",
      cards: [
        { category: "Next.js 14", title: "Server Actions & Mutations Deep Dive", image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=600&q=80", duration: "1h 15m left", lessons: "4/12 Completed", progress: 35 },
        { category: "Next.js 14", title: "Partial Prerendering Basics", image: "https://images.unsplash.com/photo-1550439062-609e1531270e?auto=format&fit=crop&w=600&q=80", duration: "2h 10m", lessons: "10 Lessons" },
        { category: "Next.js 14", title: "Building Advanced Dashboards", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80", duration: "3h 45m", lessons: "16 Lessons" },
        { category: "Next.js 14", title: "Optimizing Image & Font Loading", image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=600&q=80", duration: "1h 30m", lessons: "6 Lessons" },
      ]
    },
    {
      title: "Security & Maintenance",
      cards: [
        { category: "Security", title: "Automated Backups For Your Web Apps", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80", duration: "45m left", lessons: "2/5 Completed", progress: 60 },
        { category: "Maintenance", title: "Site Uptime & Monitoring Setup", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80", duration: "1h 20m", lessons: "8 Lessons" },
        { category: "Security", title: "Preventing Common Vulnerabilities (XSS)", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80", duration: "3h 10m", lessons: "14 Lessons" },
        { category: "Maintenance", title: "Safely Upgrading Your Server Environments", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80", duration: "2h 00m", lessons: "9 Lessons" },
      ]
    },
    {
      title: "WordPress Fundamentals",
      cards: [
        { category: "WordPress", title: "Building Custom Block Themes (FSE)", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80", duration: "5h 40m", lessons: "24 Lessons" },
        { category: "WordPress", title: "Plugin Development from Scratch", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80", duration: "6h 15m", lessons: "28 Lessons" },
        { category: "WordPress", title: "Advanced Custom Fields (ACF) Pro", image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80", duration: "4h 00m", lessons: "15 Lessons" },
        { category: "WordPress", title: "WordPress REST API Integration", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80", duration: "3h 30m", lessons: "12 Lessons" },
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-[#fffdfa] selection:bg-[#a65d53] selection:text-white">
      <Header />
      
      {/* Outer Wrapper now spans full width to allow sidebar to touch left edge */}
      <div className="flex flex-1 w-full relative">

        {/* MOBILE OVERLAY BACKDROP */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 z-40 transition-opacity duration-300 bg-slate-900/60 backdrop-blur-sm lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* SIDEBAR: Absolute left edge */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-[280px] bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out shadow-2xl
          lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:translate-x-0 lg:shadow-none lg:flex-shrink-0 lg:block lg:z-10
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          
          <div className="p-6 lg:pt-10">
            <div className="flex items-center justify-between mb-6 lg:px-2">
              <h3 className="text-xs font-bold tracking-widest uppercase text-slate-400">Categories</h3>
              <button 
                className="transition-colors lg:hidden text-slate-400 hover:text-[#a65d53]"
                onClick={() => setIsSidebarOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <ul className="pb-10 space-y-1.5">
              {categories.map((cat, idx) => {
                const isActive = activeCategory === cat;
                return (
                  <li key={idx}>
                    <button 
                      onClick={() => scrollToCategory(cat)}
                      className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300 group flex items-center justify-between border ${
                        isActive 
                          ? 'bg-[#a65d53] text-white border-[#a65d53]/20 shadow-sm' 
                          : 'bg-transparent text-slate-600 border-transparent hover:bg-slate-50 hover:text-slate-900 hover:border-slate-200'
                      }`}
                    >
                      {cat}
                      <ChevronRight 
                        size={16} 
                        className={`transition-all ${
                          isActive 
                            ? 'text-white opacity-100 translate-x-0' 
                            : 'opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 text-slate-400'
                        }`} 
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
        
        {/* MAIN CONTENT AREA - Centered inside remaining space */}
        <main className="flex-1 min-w-0 bg-[#fffdfa]">
          
          {/* Inner wrapper constrains content width */}
          <div className="w-full max-w-7xl mx-auto px-4 py-8 md:py-12 md:px-8 lg:px-12 pb-32 space-y-12 md:space-y-16">
            
            {/* Header Greeting & Mobile Toggle */}
            <div>
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="flex items-center justify-center w-full gap-2 px-4 py-3 mb-8 font-bold transition-all bg-white border shadow-sm lg:hidden border-slate-200 text-slate-700 rounded-xl hover:border-slate-300 hover:text-slate-900 sm:w-auto sm:justify-start"
              >
                <Menu size={18} /> Browse Categories
              </button>

              <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl text-slate-900">
                Welcome back, User.
              </h1>
              <p className="mt-3 text-base font-medium sm:text-lg text-slate-500">Pick up where you left off or discover something new.</p>
            </div>

            {/* Render Rows using the isolated Component */}
            {courseRows.map((row, rowIndex) => (
              <CourseSlider 
                key={rowIndex} 
                row={row} 
                sectionId={getCategoryId(row.title)} 
              />
            ))}

          </div>
        </main>
        
      </div>
      <Footer />
    </div>
  );
};

export default Library;