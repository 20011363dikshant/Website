import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, Globe, Share2, MessageSquare, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingFooter = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 sm:pt-20 pb-24 sm:pb-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-12 sm:mb-16 text-center sm:text-left">
          <div className="space-y-6 flex flex-col items-center sm:items-start">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 sm:p-2 rounded-lg">
                <GraduationCap className="text-white w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="text-lg sm:text-xl font-black text-white tracking-tight">EdCRM Portal</span>
            </Link>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-400 max-w-sm">
              Empowering students to achieve their dreams with expert guidance, premium resources, and a direct path to top universities worldwide.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Info className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 sm:mb-6 text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Counsellors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 sm:mb-6 text-sm sm:text-base">Top Courses</h4>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <li><a href="#" className="hover:text-white transition-colors">MBA (Digital Marketing)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">B.Tech (Computer Science)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Science Bootcamp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Digital Marketing Pro</a></li>
              <li><a href="#" className="hover:text-white transition-colors">UI/UX Design Masterclass</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-white font-bold mb-5 sm:mb-6 text-sm sm:text-base">Contact Us</h4>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" />
                <span>support@EdCRM.edu</span>
              </li>
              <li className="flex items-start justify-center sm:justify-start gap-3 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                <span className="max-w-[200px]">123, Education Hub, Tech Park, Bangalore, India - 560001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 sm:pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs text-slate-500">
          <p>© 2026 EdCRM Portal. All rights reserved.</p>
          <div className="flex gap-6 sm:gap-8">
            <Link to="/login" className="hover:text-white">Admin Login</Link>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
