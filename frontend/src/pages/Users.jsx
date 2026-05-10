import React from 'react';
import { 
  Users as UsersIcon, 
  UserPlus, 
  Shield, 
  Mail, 
  MoreVertical,
  CheckCircle2,
  XCircle,
  Plus
} from 'lucide-react';

const users = [
  { id: 1, name: 'Faizan Admin', email: 'admin@edcrm.com', role: 'Admin', status: 'Active', joins: '24 Apr, 2026' },
  { id: 2, name: 'John Counsellor', email: 'john@edcrm.com', role: 'Counsellor', status: 'Active', joins: '25 Apr, 2026' },
  { id: 3, name: 'Sarah Miller', email: 'sarah@edcrm.com', role: 'Counsellor', status: 'Inactive', joins: '20 Apr, 2026' },
  { id: 4, name: 'Mike Ross', email: 'mike@edcrm.com', role: 'Counsellor', status: 'Active', joins: '15 Apr, 2026' },
];

const Users = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">User Management</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">Manage roles and permissions for your team.</p>
        </div>
        <button className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all text-sm sm:text-base">
          <UserPlus size={18} />
          Invite User
        </button>
      </div>

      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Name & Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Join Date</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group text-sm">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Mail size={12} />
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <Shield size={14} className={user.role === 'Admin' ? 'text-purple-500' : 'text-blue-500'} />
                      <span className="font-medium text-slate-700">{user.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      {user.status === 'Active' ? (
                        <CheckCircle2 size={14} className="text-emerald-500" />
                      ) : (
                        <XCircle size={14} className="text-rose-500" />
                      )}
                      <span className={`text-xs font-bold ${user.status === 'Active' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {user.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-slate-500">
                    {user.joins}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Layout */}
        <div className="md:hidden divide-y divide-slate-50">
          {users.map((user) => (
            <div key={user.id} className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                    {user.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{user.name}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      {user.email}
                    </p>
                  </div>
                </div>
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                  <MoreVertical size={16} />
                </button>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${user.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                    {user.status === 'Active' ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                    {user.status}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold flex items-center gap-1">
                    <Shield size={10} />
                    {user.role}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">{user.joins}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Users;
