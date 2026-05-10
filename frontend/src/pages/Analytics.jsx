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
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Advanced Analytics</h1>
          <p className="text-slate-500 mt-1">Real-time performance metrics and conversion insights.</p>
        </div>
        <button className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
          <Download size={20} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Lead Conversion Funnel</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 14}} width={120} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Lead Source</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {sourceData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                <span className="text-sm text-slate-600 font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Avg. Response Time</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">12 mins</h3>
          <div className="flex items-center gap-1 text-emerald-600 text-sm font-bold mt-2">
            <ArrowUpRight size={14} />
            15% faster
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Customer Acquisition Cost</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">$42.50</h3>
          <div className="flex items-center gap-1 text-emerald-600 text-sm font-bold mt-2">
            <ArrowUpRight size={14} />
            8% lower
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Lead Velocity Index</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">2.4x</h3>
          <div className="flex items-center gap-1 text-emerald-600 text-sm font-bold mt-2">
            <ArrowUpRight size={14} />
            12% higher
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Demo Satisfaction</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">4.8/5</h3>
          <div className="flex items-center gap-1 text-emerald-600 text-sm font-bold mt-2">
            <ArrowUpRight size={14} />
            2% improvement
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
