import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingNavbar = ({ onApplyClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2 sm:py-3' : 'bg-transparent py-4 sm:py-5'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 sm:p-2 rounded-lg">
            <GraduationCap className="text-white w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">Learningtoday.in </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#courses" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Courses</a>
          <a href="#universities" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Universities</a>
          <a href="#how-it-works" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">How it works</a>
          <a href="#reviews" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Reviews</a>
          <button 
            onClick={onApplyClick}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all"
          >
            Apply Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <a href="#courses" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-900">Courses</a>
          <a href="#universities" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-900">Universities</a>
          <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-900">How it works</a>
          <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-900">Reviews</a>
          <button 
            onClick={() => {
              onApplyClick();
              setIsMobileMenuOpen(false);
            }}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-indigo-200 mt-2"
          >
            Apply Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default LandingNavbar;
