import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  ChevronRight, 
  ChevronDown, 
  Phone, 
  BookOpen, 
  Award, 
  GraduationCap, 
  Sparkles,
  Clock
} from 'lucide-react';
import { contactInfo } from '../data/content';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(true);
  const [desktopCoursesOpen, setDesktopCoursesOpen] = useState(false);
  const dropdownTimeoutRef = useRef(null);
  const location = useLocation();
  const [prevPath, setPrevPath] = useState(location.pathname);

  // Close mobile drawer on route change
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setMobileMenuOpen(false);
    setDesktopCoursesOpen(false);
  }

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const isCoursesActive = location.pathname.startsWith('/courses');

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setDesktopCoursesOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setDesktopCoursesOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const courseDropdownLinks = [
    {
      title: 'JLPT Preparation',
      sub: 'N5, N4, N3, N2, N1 Levels',
      badge: 'July & Dec Exams',
      badgeColor: 'bg-red-50 text-red-700 border-red-200',
      description: 'Standard Japanese Language Proficiency Test certification for study & jobs',
      path: '/courses/jlpt',
      icon: BookOpen
    },
    {
      title: 'NAT-TEST Preparation',
      sub: '5Q, 4Q, 3Q, 2Q, 1Q Levels',
      badge: '6 Times a Year • Fast Results',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
      description: 'Rapid 3-week results • 100% accepted for Japan Student Visa & COE filing',
      path: '/courses/nat',
      icon: Award
    },
    {
      title: 'All Courses & Batches',
      sub: 'Morning & Afternoon Batches',
      badge: 'Offline & Online',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      description: 'Explore full curriculum, 3 writing scripts (Hiragana, Katakana, Kanji) & timings',
      path: '/courses',
      icon: GraduationCap
    }
  ];

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '/courses', hasDropdown: true },
    { label: 'Student Visa', path: '/student-visa' },
    { label: 'Jobs in India', path: '/jobs-in-india' },
    { label: 'Work in Japan', path: '/work-in-japan' },
    { label: 'About Us', path: '/about' },
    { label: 'Gallery', path: '/gallery' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-slate-200 shadow-2xs transition-all w-full">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* 1. Logo / School Brand */}
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 xl:gap-3 shrink-0 mr-1.5 lg:mr-2 xl:mr-4 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 xl:w-12 xl:h-12 rounded-xl overflow-hidden border border-slate-200 shadow-2xs flex items-center justify-center bg-white shrink-0 group-hover:border-red-500 transition-all p-0.5">
              <img
                src="/images/indojapanlogo.jpeg"
                alt="IndoJapan Japanese Language School Logo"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-[14.5px] sm:text-base lg:text-[14.5px] xl:text-[16.5px] 2xl:text-[17.5px] font-black tracking-tight text-slate-900 group-hover:text-red-600 transition-colors whitespace-nowrap">
                IndoJapan <span className="hidden xl:inline text-red-600">Japanese </span><span className="text-red-600">Language School</span>
              </span>
              <span className="text-[10px] sm:text-[11px] xl:text-xs font-semibold text-slate-500 tracking-wide whitespace-nowrap flex items-center gap-1.5">
                <span className="text-red-600 font-bold">インド日本学園</span>
                <span className="text-slate-300">•</span>
                <span className="hidden sm:inline">Jalandhar Head Office</span>
                <span className="sm:hidden">Jalandhar</span>
              </span>
            </div>
          </Link>

          {/* 2. Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2.5 text-[13px] xl:text-[14px] 2xl:text-[15px] font-bold text-slate-800 shrink-0">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.path}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setDesktopCoursesOpen(false)}
                      className={`px-1.5 xl:px-2.5 py-1.5 transition-colors whitespace-nowrap relative flex items-center gap-0.5 xl:gap-1 ${
                        isCoursesActive
                          ? 'text-red-600 font-black'
                          : 'text-slate-800 hover:text-red-600'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown 
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopCoursesOpen ? 'rotate-180 text-red-600' : 'text-slate-400 group-hover:text-red-600'
                        }`} 
                      />
                      {isCoursesActive && (
                        <span className="absolute -bottom-2.5 left-0 right-0 h-0.5 bg-red-600 rounded-full"></span>
                      )}
                    </Link>

                    {/* Courses Dropdown Menu */}
                    {desktopCoursesOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 w-96 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-2.5 ring-1 ring-black/5 overflow-hidden">
                          
                          {/* Dropdown Header */}
                          <div className="px-3 py-2 bg-gradient-to-r from-red-50 to-amber-50 rounded-xl mb-1.5 border border-red-100/60 flex items-center justify-between">
                            <span className="text-xs font-black uppercase tracking-wider text-red-700 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-red-600" />
                              <span>Japanese Courses</span>
                            </span>
                            <span className="text-[11px] font-bold text-slate-500">
                              JLPT & NAT-TEST
                            </span>
                          </div>

                          {/* Dropdown Items */}
                          <div className="space-y-1">
                            {courseDropdownLinks.map((item) => {
                              const Icon = item.icon;
                              const isItemActive = location.pathname === item.path;
                              return (
                                <Link
                                  key={item.path}
                                  to={item.path}
                                  onClick={() => setDesktopCoursesOpen(false)}
                                  className={`p-2.5 rounded-xl transition-all block group/item ${
                                    isItemActive 
                                      ? 'bg-red-50/80 border border-red-200' 
                                      : 'hover:bg-slate-50 border border-transparent hover:border-slate-200'
                                  }`}
                                >
                                  <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-red-50 group-hover/item:bg-red-600 group-hover/item:text-white text-red-600 flex items-center justify-center shrink-0 transition-colors shadow-2xs">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center justify-between gap-1 mb-0.5">
                                        <span className="text-sm font-black text-slate-900 group-hover/item:text-red-600 transition-colors">
                                          {item.title}
                                        </span>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor} shrink-0`}>
                                          {item.badge}
                                        </span>
                                      </div>
                                      <p className="text-xs text-slate-500 font-normal leading-relaxed line-clamp-1">
                                        {item.description}
                                      </p>
                                    </div>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>

                          {/* Dropdown Footer */}
                          <div className="mt-2 pt-2 border-t border-slate-100 px-3 py-1 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-red-500" />
                              <span>Batches: 10AM–12PM & 1PM–3PM</span>
                            </span>
                            <span className="text-red-600 font-bold">Mon – Sat</span>
                          </div>

                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-1.5 xl:px-2.5 py-1.5 transition-colors whitespace-nowrap relative ${
                    isActive(link.path)
                      ? 'text-red-600 font-black'
                      : 'text-slate-800 hover:text-red-600'
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span className="absolute -bottom-2.5 left-0 right-0 h-0.5 bg-red-600 rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* 3. Right Action: Bold Red Contact Button */}
          <div className="hidden lg:flex items-center shrink-0 ml-1.5 xl:ml-3">
            <Link
              to="/contact"
              className="px-3.5 xl:px-4 2xl:px-5 py-2 xl:py-2.5 rounded-xl text-xs xl:text-sm font-black text-white bg-red-600 hover:bg-red-700 shadow-sm hover:shadow-md transition-all whitespace-nowrap flex items-center gap-1.5 group cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white group-hover:rotate-12 transition-transform" />
              <span>Contact Us</span>
            </Link>
          </div>

          {/* Mobile / Tablet Menu & Call Toggle */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={`tel:${contactInfo.indiaPhone}`}
              className="p-2 sm:p-2.5 rounded-xl bg-red-50 text-red-600 border border-red-200 flex items-center gap-1 text-xs font-bold shrink-0"
              title="Call India Office"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">Call</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 sm:p-2.5 rounded-xl text-slate-800 hover:bg-slate-100 transition-colors border border-slate-200 shrink-0 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-100 space-y-2 bg-white">
            <div className="grid grid-cols-1 gap-1">
              
              {/* Home */}
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-bold flex items-center justify-between transition-colors ${
                  isActive('/')
                    ? 'bg-red-50 text-red-700 font-black'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>

              {/* Courses with Expandable Accordion on Mobile */}
              <div className="rounded-xl border border-slate-200/80 overflow-hidden bg-slate-50/50">
                <div 
                  className={`px-4 py-3 flex items-center justify-between cursor-pointer transition-colors ${
                    isCoursesActive ? 'bg-red-50 text-red-700' : 'text-slate-800 hover:bg-slate-100'
                  }`}
                  onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black">Courses</span>
                    <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-red-100 text-red-700 uppercase">
                      JLPT & NAT
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileCoursesOpen ? 'rotate-180 text-red-600' : 'text-slate-400'}`} />
                </div>

                {mobileCoursesOpen && (
                  <div className="p-2 space-y-1 bg-white border-t border-slate-200/80">
                    <Link
                      to="/courses/jlpt"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2.5 rounded-lg text-sm font-bold flex items-center justify-between transition-colors ${
                        location.pathname === '/courses/jlpt'
                          ? 'bg-red-50 text-red-700 font-black'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <BookOpen className="w-4 h-4 text-red-600" />
                        <div>
                          <div className="font-bold">JLPT Courses (N5 to N1)</div>
                          <div className="text-[11px] text-slate-400 font-normal">July & Dec Exam Cycle</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>

                    <Link
                      to="/courses/nat"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2.5 rounded-lg text-sm font-bold flex items-center justify-between transition-colors ${
                        location.pathname === '/courses/nat'
                          ? 'bg-red-50 text-red-700 font-black'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Award className="w-4 h-4 text-amber-600" />
                        <div>
                          <div className="font-bold">NAT-TEST Courses (5Q to 1Q)</div>
                          <div className="text-[11px] text-slate-400 font-normal">6 Times/Year • Rapid COE</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>

                    <Link
                      to="/courses"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2.5 rounded-lg text-sm font-bold flex items-center justify-between transition-colors ${
                        location.pathname === '/courses'
                          ? 'bg-red-50 text-red-700 font-black'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <GraduationCap className="w-4 h-4 text-emerald-600" />
                        <div>
                          <div className="font-bold">All Courses & Batch Timings</div>
                          <div className="text-[11px] text-slate-400 font-normal">Morning & Afternoon Batches</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Other Navigation Links */}
              {[
                { label: 'Student Visa', path: '/student-visa' },
                { label: 'Jobs in India', path: '/jobs-in-india' },
                { label: 'Work in Japan', path: '/work-in-japan' },
                { label: 'About Us', path: '/about' },
                { label: 'Gallery', path: '/gallery' },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-base font-bold flex items-center justify-between transition-colors ${
                    isActive(link.path)
                      ? 'bg-red-50 text-red-700 font-black'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}

              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 px-4 py-3 rounded-xl text-base font-black bg-red-600 text-white flex items-center justify-between shadow-sm"
              >
                <span>Contact Us (Office & Phone)</span>
                <ChevronRight className="w-4 h-4 text-white/80" />
              </Link>
            </div>

            {/* Mobile Contact Information */}
            <div className="pt-3 border-t border-slate-100 mt-3 space-y-2 px-2">
              <div className="p-3.5 rounded-2xl bg-slate-900 text-white space-y-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Founder & CEO</span>
                  <span className="text-xs font-black text-red-400">{contactInfo.founder}</span>
                </div>
                
                <div className="space-y-1.5 text-xs">
                  <a
                    href={`tel:${contactInfo.indiaPhone}`}
                    className="flex items-center justify-between text-slate-200 hover:text-white"
                  >
                    <span className="text-slate-400">India Contact:</span>
                    <strong className="font-bold text-white">{contactInfo.indiaPhone}</strong>
                  </a>

                  <a
                    href={contactInfo.japanWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-slate-200 hover:text-white"
                  >
                    <span className="text-slate-400">Japan (WhatsApp):</span>
                    <strong className="font-bold text-white">{contactInfo.japanPhone}</strong>
                  </a>
                </div>
              </div>

              <p className="text-xs text-center text-slate-500 font-medium">
                {contactInfo.address.full}
              </p>
            </div>

          </div>
        )}
      </nav>
    </header>
  );
};
