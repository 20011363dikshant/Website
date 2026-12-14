import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const ApplicationForm = ({ isOpen, onClose, isModal = true }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    courseInterest: '',
    budgetRange: '',
    preferredMode: 'Online'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      await axios.post(`${API_URL}/leads/public`, {
        ...formData,
        source: 'Landing Page'
      });
      setIsSuccess(true);
      setTimeout(() => {
        if (isModal) onClose();
        setIsSuccess(false);
        setFormData({
          name: '',
          phone: '',
          email: '',
          courseInterest: '',
          budgetRange: '',
          preferredMode: 'Online'
        });
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formContent = (
    <div className={`bg-white ${isModal ? 'p-5 sm:p-8 rounded-2xl shadow-2xl max-w-lg w-full relative animate-in fade-in zoom-in duration-300 max-h-[95vh] overflow-y-auto' : 'p-0 w-full'}`}>
      {isModal && (
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 hover:bg-slate-100 rounded-full transition-colors z-10"
        >
          <X className="w-6 h-6 text-slate-400" />
        </button>
      )}

      {isSuccess ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-green-500" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Application Submitted!</h3>
          <p className="text-sm sm:text-base text-slate-600">Our expert counsellor will call you within 24 hours.</p>
        </div>
      ) : (
        <>
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1 sm:mb-2">Apply for Admission Guidance</h2>
            <p className="text-sm sm:text-base text-slate-600">Enter your details to get a free demo and expert counselling.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs sm:text-sm font-semibold text-slate-700">Full Name</label>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 sm:py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm sm:text-base"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs sm:text-sm font-semibold text-slate-700">Phone Number</label>
                <input
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 sm:py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm sm:text-base"
                  placeholder="+91 91678 68281"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs sm:text-sm font-semibold text-slate-700">Email Address</label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 sm:py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm sm:text-base"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs sm:text-sm font-semibold text-slate-700">Course Interest</label>
              <select
                required
                name="courseInterest"
                value={formData.courseInterest}
                onChange={handleChange}
                className="w-full px-4 py-3 sm:py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all appearance-none bg-white text-sm sm:text-base"
              >
                <option value="">Select a course</option>
                <option value="MBA">MBA (Digital Marketing)</option>
                <option value="B.Tech">B.Tech (Computer Science)</option>
                <option value="Data Science">Data Science Bootcamp</option>
                <option value="Full Stack">Full Stack Web Dev</option>
                <option value="UI/UX">UI/UX Design</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs sm:text-sm font-semibold text-slate-700">Budget Range</label>
                <select
                  required
                  name="budgetRange"
                  value={formData.budgetRange}
                  onChange={handleChange}
                  className="w-full px-4 py-3 sm:py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all appearance-none bg-white text-sm sm:text-base"
                >
                  <option value="">Select Budget</option>
                  <option value="50K-1L">₹50K - ₹1L</option>
                  <option value="1L-2.5L">₹1L - ₹2.5L</option>
                  <option value="2.5L-5L">₹2.5L - ₹5L</option>
                  <option value="5L+">₹5L+</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs sm:text-sm font-semibold text-slate-700">Preferred Mode</label>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  {['Online', 'Offline'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredMode: mode })}
                      className={`flex-1 py-2 sm:py-2.5 text-xs sm:text-sm font-medium rounded-md transition-all ${
                        formData.preferredMode === mode 
                          ? 'bg-white text-indigo-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && <p className="text-red-500 text-xs sm:text-sm mt-2">{error}</p>}

            <button
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 sm:py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 mt-4 sm:mt-6 text-sm sm:text-base"
            >
              {isSubmitting ? 'Submitting...' : 'Apply Now & Book Demo'}
            </button>
            <p className="text-center text-[10px] sm:text-xs text-slate-400 mt-4">
              By clicking, you agree to our Terms & Privacy Policy.
            </p>
          </form>
        </>
      )}
    </div>
  );

  if (!isModal) return formContent;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      {formContent}
    </div>
  );
};

export default ApplicationForm;
