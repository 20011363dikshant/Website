import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Target, 
  DollarSign, 
  ArrowUpRight,
  Download
} from 'lucide-react';

const funnelData = [
  { name: 'Total Leads', value: 1200, fill: '#3b82f6' },
  { name: 'Connected', value: 800, fill: '#60a5fa' },
  { name: 'Demo Done', value: 450, fill: '#93c5fd' },
  { name: 'Enrolled', value: 120, fill: '#bfdbfe' },
];

const sourceData = [
  { name: 'Google Ads', value: 400 },
  { name: 'Instagram', value: 300 },
  { name: 'Referral', value: 200 },
  { name: 'Direct', value: 300 },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

const Analytics = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Advanced Analytics</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">Real-time performance metrics and insights.</p>
        </div>
        <button className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all text-sm">
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        <div className="lg:col-span-2 bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6 sm:mb-8">Lead Conversion Funnel</h3>
          <div className="h-[250px] sm:h-[350px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} width={90} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                />
                <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6 sm:mb-8">Lead Source</h3>
          <div className="h-[200px] sm:h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4">
            {sourceData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                <span className="text-[10px] sm:text-xs text-slate-600 font-medium truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { label: 'Avg. Response Time', value: '12 mins', trend: '15% faster' },
          { label: 'CAC', value: '$42.50', trend: '8% lower' },
          { label: 'Lead Velocity', value: '2.4x', trend: '12% higher' },
          { label: 'Demo Score', value: '4.8/5', trend: '2% better' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-[10px] sm:text-xs font-medium uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-lg sm:text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
            <div className="flex items-center gap-1 text-emerald-600 text-[10px] sm:text-sm font-bold mt-2">
              <ArrowUpRight size={12} className="sm:w-4 sm:h-4" />
              {stat.trend}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Analytics;
