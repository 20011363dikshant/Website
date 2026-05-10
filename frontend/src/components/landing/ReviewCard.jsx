import React from 'react';
import { Quote } from 'lucide-react';

const ReviewCard = ({ name, course, review, image }) => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative">
      <div className="absolute top-6 right-8 opacity-10">
        <Quote className="w-12 h-12 text-indigo-600" />
      </div>
      
      <p className="text-slate-600 mb-8 italic leading-relaxed relative z-10">
        "{review}"
      </p>
      
      <div className="flex items-center gap-4">
        <img 
          src={image || `https://i.pravatar.cc/150?u=${name}`} 
          alt={name} 
          className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-50"
        />
        <div>
          <h4 className="font-bold text-slate-900">{name}</h4>
          <p className="text-sm text-indigo-600 font-medium">{course}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
