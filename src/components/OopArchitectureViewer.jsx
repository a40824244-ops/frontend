import React from 'react';
import { Layers, Box, Cpu, Database, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function OopArchitectureViewer({ onNextPart, onBack }) {
  const classes = [
    {
      name: 'Complaint',
      role: 'Entity Class',
      desc: 'Encapsulates complaint attributes (id, description, category, priority, status) and state transition methods.',
      methods: ['apply_ai_result(ai_output)', 'assign_department(dept)', 'update_status(new_status)']
    },
    {
      name: 'ComplaintManager',
      role: 'Business Logic Manager',
      desc: 'Orchestrates the lifecycle of complaints — creation, AI invocation, database persistence, and filtering.',
      methods: ['create_complaint(data)', 'get_complaint_by_id(id)', 'list_complaints(filters)']
    },
    {
      name: 'AIAnalyzer',
      role: 'AI Service Layer',
      desc: 'Encapsulates AI model calls, prompt building, classification, priority prediction, and fallback logic.',
      methods: ['analyze(text)', 'classify_category(text)', 'predict_priority(text)', 'summarize(text)']
    },
    {
      name: 'DatabaseManager',
      role: 'Data Persistence Layer',
      desc: 'Handles CRUD operations against SQLite database using connection pooling and error retries.',
      methods: ['insert_complaint(record)', 'update_complaint(record)', 'fetch_all(query)']
    },
    {
      name: 'StatisticsService',
      role: 'Analytics Engine',
      desc: 'Computes category frequencies, priority distributions, and average resolution times.',
      methods: ['get_summary_stats()', 'calculate_trends()']
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium">
        <ArrowLeft size={18} className="mr-1" /> Back to Part 6
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center">
          <Box className="mr-3 text-indigo-600" size={32} />
          Part 7 & 8: AI Implementation & OOP Architecture
        </h2>
        <p className="text-slate-500 mt-2">
          Structured Python Object-Oriented design separating entities, business logic, AI operations, and data storage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {classes.map(cls => (
          <div key={cls.name} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">
                  {cls.role}
                </span>
                <CheckCircle2 size={16} className="text-emerald-500" />
              </div>
              <h3 className="font-mono font-bold text-slate-900 text-lg mb-2">{cls.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">{cls.desc}</p>
            </div>

            <div className="border-t border-slate-100 pt-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Key Class Methods:</span>
              <ul className="space-y-1 font-mono text-[11px] text-indigo-600">
                {cls.methods.map((m, i) => (
                  <li key={i}>• {m}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl text-slate-100 mb-8 border border-slate-800 font-mono text-xs">
        <h4 className="font-sans font-bold text-slate-300 text-sm mb-3">OOP Workflow Execution Trace</h4>
        <pre className="text-emerald-400 leading-relaxed">
{`# 1. Instantiate domain entity
complaint = Complaint(description="Water leak near main road", location="Main Road")

# 2. Invoke AI Service
ai_result = AIAnalyzer.analyze(complaint.description)
complaint.apply_ai_result(ai_result)  # set category='Water', priority='Critical'

# 3. Persist via Manager
ComplaintManager.save(complaint)      # triggers DatabaseManager.insert()

# 4. Refresh Dashboard Analytics
StatisticsService.refresh()`}
        </pre>
      </div>

      <div className="flex justify-between items-center bg-slate-100 p-6 rounded-2xl border border-slate-200">
        <div>
          <h4 className="font-bold text-slate-800">OOP Architecture Verified</h4>
          <p className="text-xs text-slate-500 mt-0.5">Parts 7 & 8 object structure and AI pipeline are fully mapped.</p>
        </div>
        <button onClick={onNextPart} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-md">
          Proceed to Part 9-11 (Admin & Stats) <ArrowRight size={18} className="ml-2" />
        </button>
      </div>
    </div>
  );
}
