import React from 'react';
import { CheckCircle2, ArrowLeft, Save } from 'lucide-react';

const problemData = {
  water_leakage: {
    name: 'Water Leakage',
    citizen: 'Local Citizens / Residents',
    serviceTeam: 'Water / Municipal Department',
    painPoint: 'Citizens need an easy way to report water leakage problems, while service teams need to identify urgent complaints.',
  },
  damaged_roads: {
    name: 'Damaged Roads',
    citizen: 'Commuters / Local Residents',
    serviceTeam: 'Road & Transport Authority',
    painPoint: 'Citizens struggle to report potholes and road damages efficiently to prevent accidents.',
  },
  garbage_overflow: {
    name: 'Garbage Overflow',
    citizen: 'Local Residents / Pedestrians',
    serviceTeam: 'Waste Management Department',
    painPoint: 'Accumulated garbage creates hygiene issues and citizens lack a quick way to notify the cleaning staff.',
  },
  broken_streetlights: {
    name: 'Broken Streetlights',
    citizen: 'Pedestrians / Drivers',
    serviceTeam: 'Electricity & Maintenance Dept.',
    painPoint: 'Dark streets pose security and accident risks, requiring immediate reporting from locals.',
  },
  drainage: {
    name: 'Drainage',
    citizen: 'Local Citizens / Residents',
    serviceTeam: 'Sewerage & Water Board',
    painPoint: 'Blocked drains cause flooding in streets, and citizens need a fast response mechanism.',
  },
  unsafe_public_areas: {
    name: 'Unsafe Public Areas',
    citizen: 'General Public',
    serviceTeam: 'Local Police / Security Dept.',
    painPoint: 'Lack of proper reporting channels for suspicious activities or unsafe environments in parks/streets.',
  },
  electricity_issues: {
    name: 'Electricity issues',
    citizen: 'Local Residents / Businesses',
    serviceTeam: 'Power Distribution Company',
    painPoint: 'Frequent power outages disrupt daily life, and reporting them manually is slow and inefficient.',
  }
};

export default function ProblemDetails({ problemId, onBack, onSave }) {
  const details = problemData[problemId] || problemData['water_leakage'];

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={18} className="mr-1" /> Back to selection
      </button>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-blue-600 text-white p-6">
          <h2 className="text-2xl font-bold">{details.name}</h2>
          <p className="text-blue-100 mt-1">Review problem details before saving.</p>
        </div>
        
        <div className="p-6 space-y-6">
          
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Affected Users</h3>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-slate-800 font-medium">
              {details.citizen}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Responsible Team</h3>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-slate-800 font-medium">
              {details.serviceTeam}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Exact Pain Point</h3>
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-100 text-amber-900 leading-relaxed">
              {details.painPoint}
            </div>
          </div>

        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={() => onSave(details)}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-sm transition-colors active:scale-95"
          >
            <Save size={18} className="mr-2" />
            Save Problem
          </button>
        </div>
      </div>
    </div>
  );
}
