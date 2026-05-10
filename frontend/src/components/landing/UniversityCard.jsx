import React from 'react';
import { Star, MapPin, GraduationCap, ArrowRight } from 'lucide-react';

const UniversityCard = ({ name, location, rating, fees, highlights, image, onApply }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group border border-slate-100 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image || `https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span className="text-sm font-bold text-slate-800">{rating}</span>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-slate-900 leading-tight">{name}</h3>
        </div>
        
        <div className="flex items-center gap-1 text-slate-500 text-sm mb-4">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>

        <div className="space-y-2 mb-6 flex-1">
          {highlights.map((h, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
              <span>{h}</span>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-100 mt-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Average Fees</p>
              <p className="text-xl font-black text-indigo-600">{fees}</p>
            </div>
            <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
              <GraduationCap className="w-6 h-6" />
            </div>
          </div>
          
          <button 
            onClick={onApply}
            className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-indigo-600 transition-colors flex items-center justify-center gap-2 group/btn"
          >
            Apply Now
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UniversityCard;
