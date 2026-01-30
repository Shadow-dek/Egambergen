
import React, { useState } from 'react';
import { generateStudyPlan } from '../services/geminiService';
import { StudyPlan, Task } from '../types';

const AIPlanner: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<StudyPlan | null>(null);

  const handleGenerate = async () => {
    if (!goal) return;
    setLoading(true);
    try {
      const generatedPlan = await generateStudyPlan(tasks, goal);
      setPlan(generatedPlan);
    } catch (error) {
      console.error(error);
      alert("Reja tuzishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800 mb-2">AI O'quv Rejasi Generatori</h3>
        <p className="text-slate-500 mb-6">Maqsadingiz va vazifalaringizga asoslanib optimal jadval tuzing.</p>
        
        <div className="flex gap-4">
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Masalan: Keyingi hafta IELTS imtihoniga tayyorlanish"
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={loading || tasks.length === 0}
            className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:bg-slate-300 transition-all flex items-center gap-2"
          >
            {loading ? (
              <span className="animate-spin text-xl">⏳</span>
            ) : (
              <span>✨</span>
            )}
            {loading ? 'Rejalashtirilmoqda...' : 'Reja Tuzish'}
          </button>
        </div>
        {tasks.length === 0 && (
          <p className="text-red-500 text-xs mt-2 italic">* Iltimos, oldin vazifalar ro'yxatini kiriting.</p>
        )}
      </div>

      {plan && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <span className="text-indigo-500">📅</span> Kunlik Jadval
              </h4>
              <div className="space-y-4">
                {plan.schedule.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border-l-4 border-transparent hover:border-indigo-500">
                    <span className="text-sm font-bold text-slate-400 w-16">{item.time}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-700">{item.activity}</p>
                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                        item.type === 'study' ? 'bg-blue-100 text-blue-600' : 
                        item.type === 'break' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'
                      }`}>
                        {item.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <span className="text-emerald-500">🎯</span> Asosiy Maqsadlar
              </h4>
              <ul className="space-y-3">
                {plan.dailyGoals.map((g, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                    <span className="text-emerald-500 mt-0.5">✔</span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
              <h4 className="font-bold text-indigo-700 mb-3 flex items-center gap-2 text-sm">
                <span>💡</span> AI MASLAHATI
              </h4>
              <p className="text-indigo-600 text-sm italic leading-relaxed">
                "{plan.tips}"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIPlanner;
