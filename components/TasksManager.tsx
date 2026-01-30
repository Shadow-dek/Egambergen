
import React, { useState } from 'react';
import { Task } from '../types';

interface TasksManagerProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

const TasksManager: React.FC<TasksManagerProps> = ({ tasks, setTasks }) => {
  const [newTask, setNewTask] = useState({ title: '', subject: '', priority: 'medium' as Task['priority'] });

  const addTask = () => {
    if (!newTask.title || !newTask.subject) return;
    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTask.title,
      subject: newTask.subject,
      deadline: '2024-05-20',
      priority: newTask.priority,
      estimatedHours: 2,
      completed: false
    };
    setTasks([...tasks, task]);
    setNewTask({ title: '', subject: '', priority: 'medium' });
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit">
        <h3 className="text-xl font-bold mb-6 text-slate-800">Yangi Vazifa</h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase">Mavzu / Nomi</label>
            <input 
              type="text" 
              value={newTask.title}
              onChange={e => setNewTask({...newTask, title: e.target.value})}
              placeholder="Masalan: Trigonometriya"
              className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase">Fan</label>
            <input 
              type="text" 
              value={newTask.subject}
              onChange={e => setNewTask({...newTask, subject: e.target.value})}
              placeholder="Masalan: Matematika"
              className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase">Prioritet</label>
            <select 
              value={newTask.priority}
              onChange={e => setNewTask({...newTask, priority: e.target.value as any})}
              className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="low">Past</option>
              <option value="medium">O'rta</option>
              <option value="high">Yuqori</option>
            </select>
          </div>
          <button 
            onClick={addTask}
            className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
          >
            Qo'shish
          </button>
        </div>
      </div>

      <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800">Barcha Vazifalar ({tasks.length})</h3>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">Hammasi</span>
            <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs font-bold">Faol</span>
          </div>
        </div>

        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400">Vazifalar hali yo'q. Yangi vazifa qo'shing!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map(task => (
              <div key={task.id} className="group flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:shadow-md transition-all">
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <div className="flex-1">
                  <h4 className={`font-semibold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                    {task.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{task.subject}</p>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                  task.priority === 'high' ? 'bg-red-100 text-red-600' :
                  task.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'
                }`}>
                  {task.priority}
                </span>
                <button 
                  onClick={() => removeTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 transition-all"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TasksManager;
