import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  MessageSquare, 
  Plus, 
  ChevronRight,
  History,
  GraduationCap,
  Target,
  DollarSign,
  UserCheck,
  Loader2
} from 'lucide-react';
import { format } from 'date-fns';
import api from '../api/api';

const LeadDetail = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [callNotes, setCallNotes] = useState('');
  const [callStatus, setCallStatus] = useState('Connected');
  const [isLogging, setIsLogging] = useState(false);

  const { data: lead, isLoading } = useQuery({
    queryKey: ['lead', id],
    queryFn: async () => {
      const response = await api.get(`/leads/${id}`);
      return response.data.data.lead;
    }
  });

  const { data: calls } = useQuery({
    queryKey: ['calls', id],
    queryFn: async () => {
      const response = await api.get(`/calls/lead/${id}`);
      return response.data.data.calls;
    }
  });

  const logCallMutation = useMutation({
    mutationFn: (newCall) => api.post('/calls', newCall),
    onSuccess: () => {
      queryClient.invalidateQueries(['lead', id]);
      queryClient.invalidateQueries(['calls', id]);
      setCallNotes('');
      setIsLogging(false);
    }
  });

  const handleLogCall = (e) => {
    e.preventDefault();
    logCallMutation.mutate({
      leadId: id,
      status: callStatus,
      notes: callNotes,
      duration: 0, // Placeholder
    });
  };

  if (isLoading) return <div className="p-20 flex justify-center"><Loader2 className="animate-spin text-primary-500" size={40} /></div>;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <Link to="/admin/leads" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-4">
        <ArrowLeft size={20} />
        Back to Leads
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Lead Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-r from-primary-600 to-primary-400 h-32"></div>
            <div className="px-8 pb-8 -mt-12">
              <div className="flex flex-col md:flex-row md:items-end gap-6 mb-8">
                <div className="w-24 h-24 rounded-3xl bg-white p-1 shadow-xl">
                  <div className="w-full h-full rounded-2xl bg-primary-500 flex items-center justify-center text-3xl font-bold text-white">
                    {lead.name[0].toUpperCase()}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h1 className="text-3xl font-bold text-slate-900">{lead.name}</h1>
                      <p className="text-slate-500 flex items-center gap-2 mt-1">
                        <Target size={16} />
                        Interested in {lead.courseInterest}
                      </p>
                    </div>
                    <span className="px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-bold shadow-sm">
                      {lead.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-slate-600">
                      <Phone className="text-slate-400" size={18} />
                      {lead.phone}
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <Mail className="text-slate-400" size={18} />
                      {lead.email || 'No email provided'}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Education</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-slate-600">
                      <GraduationCap className="text-slate-400" size={18} />
                      {lead.education?.qualification || 'Not specified'}
                    </div>
                    <div className="flex items-center gap-3 text-slate-600 text-sm">
                      {lead.education?.college || 'College not listed'} ({lead.education?.passingYear || 'N/A'})
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <History className="text-primary-500" size={24} />
                Activity Timeline
              </h3>
            </div>

            <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {calls?.length === 0 && <p className="text-slate-400 text-center py-4">No activity logged yet.</p>}
              {calls?.map((call) => (
                <div key={call._id} className="relative pl-12">
                  <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border-2 border-white shadow-sm ring-4 ring-white">
                    <Phone size={14} className="text-slate-600" />
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-slate-900">Call Log: {call.status}</h4>
                      <span className="text-xs text-slate-400">{format(new Date(call.createdAt), 'MMM d, h:mm a')}</span>
                    </div>
                    <p className="text-slate-600 text-sm">{call.notes || 'No notes added.'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Actions */}
        <div className="space-y-6">
          {/* Quick Action Panel */}
          <div className="bg-white rounded-3xl shadow-lg border border-primary-100 p-8 sticky top-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Phone className="text-primary-500" size={24} />
              Log Interaction
            </h3>

            <form onSubmit={handleLogCall} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500">Call Status</label>
                <select 
                  value={callStatus}
                  onChange={(e) => setCallStatus(e.target.value)}
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                >
                  <option>Connected</option>
                  <option>Not Answered</option>
                  <option>Busy</option>
                  <option>Switched Off</option>
                  <option>Wrong Number</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500">Call Notes</label>
                <textarea 
                  rows="4"
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  placeholder="Summarize the conversation..."
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={logCallMutation.isLoading}
                className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary-600/20 transition-all flex items-center justify-center gap-2"
              >
                {logCallMutation.isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Save Log'}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-100 space-y-4">
              <button className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                    <Calendar size={18} />
                  </div>
                  <span className="font-bold text-slate-700">Schedule Demo</span>
                </div>
                <ChevronRight size={18} className="text-slate-400 group-hover:text-primary-500" />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                    <UserCheck size={18} />
                  </div>
                  <span className="font-bold text-slate-700">Mark Enrolled</span>
                </div>
                <ChevronRight size={18} className="text-slate-400 group-hover:text-primary-500" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
