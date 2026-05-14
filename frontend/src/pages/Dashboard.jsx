import React from 'react';
import { 
  Users, 
  PhoneCall, 
  TrendingUp, 
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', leads: 40, calls: 24, conversions: 10 },
  { name: 'Tue', leads: 30, calls: 13, conversions: 8 },
  { name: 'Wed', leads: 20, calls: 98, conversions: 5 },
  { name: 'Thu', leads: 27, calls: 39, conversions: 12 },
  { name: 'Fri', leads: 18, calls: 48, conversions: 15 },
  { name: 'Sat', leads: 23, calls: 38, conversions: 6 },
  { name: 'Sun', leads: 34, calls: 43, conversions: 9 },
];

const StatCard = ({ title, value, icon, trend, color }) => (
  <div className="bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 card-hover">
    <div className="flex justify-between items-start mb-3 sm:mb-4">
      <div className={`p-2.5 sm:p-3 rounded-xl sm:rounded-2xl ${color}`}>
        {React.cloneElement(icon, { size: 20, className: icon.props.className + ' sm:w-6 sm:h-6' })}
      </div>
      <div className={`flex items-center gap-1 text-xs sm:text-sm font-medium ${trend > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
        {trend > 0 ? <ArrowUpRight size={14} className="sm:w-4 sm:h-4" /> : <ArrowDownRight size={14} className="sm:w-4 sm:h-4" />}
        {Math.abs(trend)}%
      </div>
    </div>
    <p className="text-slate-500 text-xs sm:text-sm font-medium">{title}</p>
    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">{value}</h3>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Executive Dashboard</h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">Welcome back, here's what's happening with your leads today.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard 
          title="Total Leads" 
          value="1,284" 
          icon={<Users className="text-blue-600" />} 
          trend={12}
          color="bg-blue-50"
        />
        <StatCard 
          title="Total Calls" 
          value="452" 
          icon={<PhoneCall className="text-purple-600" />} 
          trend={-5}
          color="bg-purple-50"
        />
        <StatCard 
          title="Conversions" 
          value="84" 
          icon={<CheckCircle2 className="text-emerald-600" />} 
          trend={18}
          color="bg-emerald-50"
        />
        <StatCard 
          title="Revenue" 
          value="$12.4k" 
          icon={<TrendingUp className="text-amber-600" />} 
          trend={8}
          color="bg-amber-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Lead Flow Analysis</h3>
            <select className="w-full sm:w-auto bg-slate-50 border-none text-xs sm:text-sm font-medium rounded-lg px-3 py-2 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[250px] sm:h-[300px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="leads" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="flex justify-between items-center mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Performance</h3>
            <button className="text-indigo-600 text-xs sm:text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="h-[250px] sm:h-[300px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                  cursor={{fill: '#f8fafc'}}
                />
                <Bar dataKey="calls" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
