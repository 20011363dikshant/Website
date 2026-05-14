import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  PlayCircle, 
  CheckCircle2, 
  Users, 
  Trophy, 
  TrendingUp,
  Search,
  Filter
} from 'lucide-react';
import LandingNavbar from '../components/landing/LandingNavbar';
import LandingFooter from '../components/landing/LandingFooter';
import ApplicationForm from '../components/landing/ApplicationForm';
import UniversityCard from '../components/landing/UniversityCard';
import ReviewCard from '../components/landing/ReviewCard';
import ChatPopup from '../components/landing/ChatPopup';

const Home = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [budgetFilter, setBudgetFilter] = useState('All');
  const [courseFilter, setCourseFilter] = useState('All');

  const universities = [
    {
      name: "Global Institute of Management",
      location: "Bangalore, India",
      rating: 4.8,
      fees: "₹1.5L - ₹3L",
      highlights: ["Top-tier Placements", "Digital First Curriculum", "Global Alumni Network"],
      category: "Management",
      budget: "2.5L-5L"
    },
    {
      name: "TechWorld University",
      location: "Pune, India",
      rating: 4.9,
      fees: "₹80K - ₹1.2L",
      highlights: ["Industry Projects", "Expert Mentorship", "Job Guarantee"],
      category: "Technology",
      budget: "1L-2.5L"
    },
    {
      name: "Creative Arts Academy",
      location: "Mumbai, India",
      rating: 4.7,
      fees: "₹50K - ₹90K",
      highlights: ["Studio Exposure", "Portfolio Building", "Creative Networking"],
      category: "Design",
      budget: "50K-1L"
    },
    {
      name: "Elite School of Business",
      location: "Delhi, India",
      rating: 4.6,
      fees: "₹4L - ₹6L",
      highlights: ["Executive Faculty", "International Exposure", "Premium Infrastructure"],
      category: "Management",
      budget: "5L+"
    }
  ];

  const reviews = [
    {
      name: "Sarah Ahmed",
      course: "MBA (Digital Marketing)",
      review: "The counselling session was life-changing. They helped me pick the right university based on my budget and interests. I'm now placed at a top MNC!"
    },
    {
      name: "Rahul Verma",
      course: "Data Science Bootcamp",
      review: "I was confused between multiple online courses. EdCRM's expert guide gave me a clear roadmap. The demo booking process was very smooth."
    },
    {
      name: "Priya Sharma",
      course: "UI/UX Design Masterclass",
      review: "Everything from application to enrollment was handled professionally. Highly recommend EdCRM for anyone looking for authentic guidance."
    }
  ];

  const filteredUniversities = universities.filter(u => {
    const matchBudget = budgetFilter === 'All' || u.budget === budgetFilter;
    const matchCourse = courseFilter === 'All' || u.category === courseFilter;
    return matchBudget && matchCourse;
  });

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <LandingNavbar onApplyClick={() => setIsFormOpen(true)} />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -z-10 rounded-l-[100px] hidden lg:block"></div>
        <div className="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8 animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-indigo-100">
              <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-indigo-600 animate-ping"></span>
              <span className="text-[10px] sm:text-sm font-bold text-indigo-600 uppercase tracking-wider">Free Counselling Now Open</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Get Admission <br className="hidden sm:block" /> Guidance from <br className="hidden sm:block" />
              <span className="text-indigo-600 relative inline-block">
                Top Counsellors
                <svg className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-2 sm:h-3 text-indigo-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-base sm:text-xl text-slate-600 max-w-lg leading-relaxed">
              Book your free demo and start your journey today. We've helped 50,000+ students find their perfect career path.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2 sm:pt-4">
              <button 
                onClick={() => setIsFormOpen(true)}
                className="group relative bg-indigo-600 text-white px-6 py-4 sm:px-8 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Apply Now & Book Demo</span>
                <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                className="bg-white text-slate-900 border-2 border-slate-100 px-6 py-4 sm:px-8 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
              >
                <PlayCircle className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
                Watch How it Works
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 pt-4 sm:pt-8">
              <div className="flex -space-x-2 sm:-space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 sm:border-4 border-white object-cover" />
                ))}
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900">Joined by 10K+ students</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <svg key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                  <span className="text-xs sm:text-sm font-bold text-slate-500 ml-1">4.9/5</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-12 lg:mt-0 animate-in zoom-in duration-1000">
            <div className="absolute inset-0 bg-indigo-500 rounded-[40px] sm:rounded-[60px] rotate-3 sm:rotate-6 -z-10 opacity-10 blur-2xl translate-y-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Dashboard Preview" 
              className="rounded-[40px] sm:rounded-[60px] shadow-2xl border-4 sm:border-8 border-white w-full object-cover aspect-[4/5]"
            />
            {/* Floating Badges */}
            <div className="absolute -top-6 -left-4 sm:-top-10 sm:-left-10 bg-white p-3 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl flex items-center gap-3 sm:gap-4 animate-bounce duration-[3000ms]">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-green-600 w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase">Success Rate</p>
                <p className="text-base sm:text-xl font-black text-slate-900">98.5%</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white p-3 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <Users className="text-indigo-600 w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase">Students Enrolled</p>
                <p className="text-base sm:text-xl font-black text-slate-900">50K+</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Application Inline Section */}
      <section className="py-12 sm:py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="bg-white rounded-[30px] sm:rounded-[40px] p-6 sm:p-8 lg:p-16 shadow-2xl flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            <div className="lg:w-1/2 space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">Start Your Future <br className="hidden sm:block" /> Journey in 60 Seconds</h2>
              <p className="text-sm sm:text-lg text-slate-600">
                Don't wait for the right moment. Create it. Fill out this quick form and let our experts guide you to the career of your dreams.
              </p>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-50 rounded-lg sm:rounded-xl flex items-center justify-center text-indigo-600">
                    <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="font-bold text-slate-800 text-sm sm:text-base">Top Rankers</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-50 rounded-lg sm:rounded-xl flex items-center justify-center text-indigo-600">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="font-bold text-slate-800 text-sm sm:text-base">Fast Growth</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <ApplicationForm isModal={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Universities & Courses Section */}
      <section id="universities" className="py-16 sm:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-8">
            <div className="max-w-2xl space-y-3 sm:space-y-4 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">Explore Universities</h2>
              <p className="text-sm sm:text-lg text-slate-600">Find the best universities that fit your budget and career aspirations.</p>
            </div>
            
            {/* Filters */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full lg:w-auto">
              <div className="relative group flex-1 sm:flex-initial">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Filter className="w-4 h-4 text-slate-400" />
                </div>
                <select 
                  value={budgetFilter}
                  onChange={(e) => setBudgetFilter(e.target.value)}
                  className="w-full pl-12 pr-8 py-3.5 sm:py-4 bg-white border border-slate-200 rounded-xl sm:rounded-2xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 appearance-none shadow-sm transition-all text-sm"
                >
                  <option value="All">All Budgets</option>
                  <option value="50K-1L">₹50K - ₹1L</option>
                  <option value="1L-2.5L">₹1L - ₹2.5L</option>
                  <option value="2.5L-5L">₹2.5L - ₹5L</option>
                  <option value="5L+">₹5L+</option>
                </select>
              </div>

              <div className="relative group flex-1 sm:flex-initial">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Search className="w-4 h-4 text-slate-400" />
                </div>
                <select 
                  value={courseFilter}
                  onChange={(e) => setCourseFilter(e.target.value)}
                  className="w-full pl-12 pr-8 py-3.5 sm:py-4 bg-white border border-slate-200 rounded-xl sm:rounded-2xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 appearance-none shadow-sm transition-all text-sm"
                >
                  <option value="All">All Categories</option>
                  <option value="Management">Management</option>
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredUniversities.length > 0 ? (
              filteredUniversities.map((uni, index) => (
                <UniversityCard 
                  key={index} 
                  {...uni} 
                  onApply={() => setIsFormOpen(true)} 
                />
              ))
            ) : (
              <div className="col-span-full py-16 sm:py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
                <Search className="w-10 h-10 sm:w-12 sm:h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-bold text-sm sm:text-base">No universities found matching your criteria.</p>
                <button onClick={() => {setBudgetFilter('All'); setCourseFilter('All')}} className="mt-4 text-indigo-600 font-bold hover:underline">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20 space-y-3 sm:space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">Your Success Roadmap</h2>
            <p className="text-sm sm:text-lg text-slate-600">We've simplified the entire process so you can focus on learning.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 relative">
            {/* Connector Line (Hidden on mobile/tablet) */}
            <div className="hidden lg:block absolute top-1/4 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>
            
            {[
              { title: "Submit Application", desc: "Fill out the quick form to get started.", step: "01" },
              { title: "Counsellor Call", desc: "Get a callback from our senior counsellors.", step: "02" },
              { title: "Book Demo", desc: "Attend a live demo session for free.", step: "03" },
              { title: "Get Enrolled", desc: "Start your journey at your dream university.", step: "04" }
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-50 rounded-2xl sm:rounded-3xl flex items-center justify-center text-indigo-600 font-black text-xl sm:text-2xl mb-4 sm:mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all transform group-hover:-translate-y-2 group-hover:rotate-6">
                  {s.step}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{s.title}</h4>
                <p className="text-slate-500 text-xs sm:text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Reviews Section */}
      <section id="reviews" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-8">
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900">Student Success Stories</h2>
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Trophy className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-slate-900">Trust by 50,000+ Students</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
              <ReviewCard key={i} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-indigo-600 rounded-[40px] sm:rounded-[60px] p-8 sm:p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-indigo-300">
            <div className="absolute top-0 right-0 w-32 sm:w-64 h-32 sm:h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 sm:w-64 h-32 sm:h-64 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight">Still Confused? <br className="hidden sm:block" /> Talk to an Expert Now</h2>
              <p className="text-base sm:text-xl text-indigo-100 opacity-90 leading-relaxed">
                Our counsellors are ready to help you navigate through your options and build a clear career path.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-2 sm:pt-4">
                <button 
                  onClick={() => setIsFormOpen(true)}
                  className="w-full sm:w-auto bg-white text-indigo-600 px-8 py-4 sm:px-10 sm:py-5 rounded-xl sm:rounded-2xl text-lg sm:text-xl font-bold hover:bg-slate-50 transition-all shadow-xl"
                >
                  Apply Now
                </button>
                <button className="w-full sm:w-auto bg-indigo-700/50 border border-indigo-400/30 backdrop-blur-md px-8 py-4 sm:px-10 sm:py-5 rounded-xl sm:rounded-2xl text-lg sm:text-xl font-bold hover:bg-indigo-700/80 transition-all">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Bottom CTA for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-slate-100 lg:hidden z-40 transition-transform duration-300">
        <button 
          onClick={() => setIsFormOpen(true)}
          className="w-full bg-indigo-600 text-white font-black py-4 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 text-sm"
        >
          Apply Now & Book Demo
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <LandingFooter />
      <ApplicationForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      <ChatPopup />
    </div>
  );
};

export default Home;
