import React from 'react';
import { 
  Droplets, 
  Map, 
  Trash2, 
  LightbulbOff, 
  Waves, 
  ShieldAlert, 
  Zap 
} from 'lucide-react';

const problems = [
  { id: 'water_leakage', name: 'Water Leakage', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-100' },
  { id: 'damaged_roads', name: 'Damaged Roads', icon: Map, color: 'text-stone-500', bg: 'bg-stone-100' },
  { id: 'garbage_overflow', name: 'Garbage Overflow', icon: Trash2, color: 'text-emerald-500', bg: 'bg-emerald-100' },
  { id: 'broken_streetlights', name: 'Broken Streetlights', icon: LightbulbOff, color: 'text-amber-500', bg: 'bg-amber-100' },
  { id: 'drainage', name: 'Drainage', icon: Waves, color: 'text-cyan-500', bg: 'bg-cyan-100' },
  { id: 'unsafe_public_areas', name: 'Unsafe Public Areas', icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-100' },
  { id: 'electricity_issues', name: 'Electricity issues', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100' },
];

export default function ProblemSelection({ onSelectProblem }) {
  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-3">Define Civic Problem</h2>
        <p className="text-slate-500">Select a local problem to begin reporting and analysis.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {problems.map((problem) => {
          const Icon = problem.icon;
          return (
            <button
              key={problem.id}
              onClick={() => onSelectProblem(problem.id)}
              className="group relative flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all active:scale-95"
            >
              <div className={`p-4 rounded-full ${problem.bg} ${problem.color} mb-4 group-hover:scale-110 transition-transform`}>
                <Icon size={32} />
              </div>
              <span className="font-semibold text-slate-700">{problem.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
