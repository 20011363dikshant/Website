import React from 'react';
import { 
  Monitor, 
  Users, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  ExternalLink,
  Plus,
  ChevronRight
} from 'lucide-react';

const demos = [
  { id: 1, student: 'Alice Smith', course: 'Full Stack Web Dev', date: 'Oct 28, 2026', time: '10:00 AM', status: 'Scheduled', link: 'https://zoom.us/j/123456789' },
  { id: 2, student: 'Bob Johnson', course: 'Data Science', date: 'Oct 28, 2026', time: '2:30 PM', status: 'Scheduled', link: 'https://meet.google.com/abc-defg-hij' },
  { id: 3, student: 'Charlie Brown', course: 'UI/UX Design', date: 'Oct 27, 2026', time: '4:00 PM', status: 'Attended', feedback: 'Very positive, ready to enroll' },
  { id: 4, student: 'David Wilson', course: 'Digital Marketing', date: 'Oct 26, 2026', time: '11:00 AM', status: 'Missed', feedback: 'No show, rescheduled' },
];

const DemoCard = ({ demo }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm card-hover">
    <div className="flex justify-between items-start mb-6">
      <div className={`px-4 py-1.5 rounded-full text-xs font-bold ${
        demo.status === 'Scheduled' ? 'bg-blue-50 text-blue-600' :
        demo.status === 'Attended' ? 'bg-emerald-50 text-emerald-600' :
        'bg-rose-50 text-rose-600'
      }`}>
        {demo.status}
      </div>
      <button className="text-slate-400 hover:text-primary-600">
        <ExternalLink size={20} />
      </button>
    </div>
    <div className="space-y-4">
      <div>
        <h4 className="text-xl font-bold text-slate-900">{demo.student}</h4>
        <p className="text-slate-500 text-sm font-medium">{demo.course}</p>
      </div>
      <div className="flex items-center gap-4 text-sm text-slate-600">
        <div className="flex items-center gap-1.5">
          <Calendar size={16} className="text-slate-400" />
          {demo.date}
        </div>
        <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
        <div className="flex items-center gap-1.5">
          <Users size={16} className="text-slate-400" />
          {demo.time}
        </div>
      </div>
      {demo.feedback && (
        <div className="pt-4 border-t border-slate-50">
          <p className="text-sm text-slate-500 italic">"{demo.feedback}"</p>
        </div>
      )}
      {demo.status === 'Scheduled' && (
        <button className="w-full bg-slate-900 text-white font-bold py-3 rounded-2xl hover:bg-slate-800 transition-all mt-2">
          Join Session
        </button>
      )}
    </div>
  </div>
);

const Demos = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Demo Sessions</h1>
          <p className="text-slate-500 mt-1">Schedule and manage live product demonstrations.</p>
        </div>
        <button className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary-600/20 transition-all">
          <Plus size={20} />
          Schedule Demo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 bg-gradient-to-br from-primary-600 to-primary-700 p-8 rounded-3xl text-white shadow-xl shadow-primary-900/20">
          <h3 className="text-lg font-medium opacity-80">Today's Demos</h3>
          <p className="text-5xl font-bold mt-2">04</p>
          <p className="text-sm mt-4 font-medium flex items-center gap-2">
            <CheckCircle2 size={16} />
            Next session in 45 mins
          </p>
        </div>
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xl">85%</div>
            <div>
              <p className="text-slate-500 text-sm font-medium">Attendance Rate</p>
              <h3 className="text-xl font-bold text-slate-900">High Engagement</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl">12</div>
            <div>
              <p className="text-slate-500 text-sm font-medium">This Week</p>
              <h3 className="text-xl font-bold text-slate-900">Upcoming Demos</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xl">42%</div>
            <div>
              <p className="text-slate-500 text-sm font-medium">Conversion</p>
              <h3 className="text-xl font-bold text-slate-900">Demo to Enrolled</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {demos.map(demo => (
          <DemoCard key={demo.id} demo={demo} />
        ))}
      </div>
    </div>
  );
};

export default Demos;
