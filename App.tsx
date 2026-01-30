
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AIPlanner from './components/AIPlanner';
import TasksManager from './components/TasksManager';
import AIAssistant from './components/AIAssistant';
import { Task } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Calculus homework', subject: 'Math', deadline: '2024-05-18', priority: 'high', estimatedHours: 2, completed: false },
    { id: '2', title: 'Write Essay on AI', subject: 'Philosophy', deadline: '2024-05-20', priority: 'medium', estimatedHours: 4, completed: true },
  ]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'planner':
        return <AIPlanner tasks={tasks} />;
      case 'tasks':
        return <TasksManager tasks={tasks} setTasks={setTasks} />;
      case 'assistant':
        return <AIAssistant context={JSON.stringify(tasks)} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-8 max-w-7xl mx-auto overflow-y-auto">
        {/* Header Section */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <nav className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
              EduAI Planner / {activeTab}
            </nav>
            <h1 className="text-2xl font-bold text-slate-800 capitalize">
              {activeTab === 'dashboard' ? 'Asosiy Panel' : 
               activeTab === 'planner' ? 'AI Rejalashtiruvchi' :
               activeTab === 'tasks' ? 'Vazifalar Boshqaruvi' : 'AI Repetitor'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-50"></span>
              🔔
            </button>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg cursor-pointer">
              AS
            </div>
          </div>
        </header>

        {/* Content Section */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
