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
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500 mt-1">Manage roles and permissions for your counselling team.</p>
        </div>
        <button className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary-600/20 transition-all">
          <UserPlus size={20} />
          Invite User
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 text-slate-500 text-sm font-semibold uppercase tracking-wider">
              <th className="px-8 py-4">Name & Email</th>
              <th className="px-8 py-4">Role</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4">Join Date</th>
              <th className="px-8 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-lg">
                      {user.name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{user.name}</p>
                      <p className="text-sm text-slate-500 flex items-center gap-1">
                        <Mail size={14} />
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <Shield size={16} className={user.role === 'Admin' ? 'text-purple-500' : 'text-blue-500'} />
                    <span className="font-medium text-slate-700">{user.role}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    {user.status === 'Active' ? (
                      <CheckCircle2 size={16} className="text-emerald-500" />
                    ) : (
                      <XCircle size={16} className="text-rose-500" />
                    )}
                    <span className={`text-sm font-bold ${user.status === 'Active' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {user.status}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6 text-sm text-slate-500">
                  {user.joins}
                </td>
                <td className="px-8 py-6 text-right">
                  <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
