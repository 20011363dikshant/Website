import React from 'react';
import { 
  CheckSquare, 
  Clock, 
  AlertCircle, 
  Calendar,
  ChevronRight,
  MoreVertical,
  Plus,
  Search
} from 'lucide-react';

const tasks = [
  { id: 1, title: 'Follow up with Alice Smith', lead: 'Alice Smith', due: 'Today, 2:00 PM', priority: 'High', status: 'Pending' },
  { id: 2, title: 'Send course brochure to Bob', lead: 'Bob Johnson', due: 'Today, 4:30 PM', priority: 'Medium', status: 'Pending' },
  { id: 3, title: 'Verify Charlie\'s payment', lead: 'Charlie Brown', due: 'Tomorrow, 10:00 AM', priority: 'High', status: 'Overdue' },
  { id: 4, title: 'Introductory call with David', lead: 'David Wilson', due: '28 Oct, 11:30 AM', priority: 'Low', status: 'Pending' },
];

const TaskCard = ({ task }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm card-hover flex items-center justify-between group">
    <div className="flex items-center gap-6">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
        task.status === 'Overdue' ? 'bg-rose-50 text-rose-600' : 'bg-primary-50 text-primary-600'
      }`}>
        <CheckSquare size={24} />
      </div>
      <div>
        <h4 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{task.title}</h4>
        <div className="flex items-center gap-4 mt-1">
          <p className="text-sm text-slate-500 flex items-center gap-1">
            <Clock size={14} />
            {task.due}
          </p>
          <p className="text-sm text-slate-500 font-medium">Lead: {task.lead}</p>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-6">
      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
        task.priority === 'High' ? 'bg-rose-100 text-rose-700' : 
        task.priority === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
      }`}>
        {task.priority} Priority
      </span>
      <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
        <MoreVertical size={20} />
      </button>
    </div>
  </div>
);

const Tasks = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Task Management</h1>
          <p className="text-slate-500 mt-1">Stay on top of your follow-ups and deadlines.</p>
        </div>
        <button className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary-600/20 transition-all">
          <Plus size={20} />
          Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xl">3</div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Overdue</p>
            <h3 className="text-xl font-bold text-slate-900">Immediate Action</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xl">8</div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Due Today</p>
            <h3 className="text-xl font-bold text-slate-900">Daily Focus</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xl">24</div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Completed</p>
            <h3 className="text-xl font-bold text-slate-900">Weekly Achievement</h3>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900">Upcoming Tasks</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Filter tasks..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
