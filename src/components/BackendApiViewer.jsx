import React, { useState } from 'react';
import { Server, Terminal, Code, ArrowLeft, ArrowRight, Play, CheckCircle2 } from 'lucide-react';

export default function BackendApiViewer({ onNextPart, onBack }) {
  const [selectedEndpoint, setSelectedEndpoint] = useState('POST /api/complaints');

  const endpoints = [
    {
      method: 'POST',
      path: '/api/complaints',
      desc: 'Submit a new complaint text, triggers AI classification and stores record in DB.',
      request: `{\n  "description": "Main road ke paas severe water leakage hai.",\n  "location": "Main Road, Karachi",\n  "image_url": null\n}`,
      response: `{\n  "status": "success",\n  "complaint_id": "CMP-2026-089",\n  "category": "Water / Drainage",\n  "priority": "Critical",\n  "summary": "Severe water leakage reported on Main Road.",\n  "created_at": "2026-08-08T19:28:00Z"\n}`
    },
    {
      method: 'GET',
      path: '/api/complaints',
      desc: 'List complaints with support for category, priority, and status query parameters.',
      request: `GET /api/complaints?category=Water&status=Open`,
      response: `{\n  "total": 1,\n  "complaints": [\n    {\n      "complaint_id": "CMP-2026-089",\n      "category": "Water / Drainage",\n      "priority": "Critical",\n      "status": "Open"\n    }\n  ]\n}`
    },
    {
      method: 'GET',
      path: '/api/analytics/summary',
      desc: 'Return aggregate metrics, category frequencies, and priority distributions.',
      request: `GET /api/analytics/summary`,
      response: `{\n  "total_complaints": 42,\n  "open_complaints": 12,\n  "resolved_complaints": 30,\n  "avg_resolution_hours": 14.5\n}`
    }
  ];

  const current = endpoints.find(e => `${e.method} ${e.path}` === selectedEndpoint);

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium">
        <ArrowLeft size={18} className="mr-1" /> Back to Part 5
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center">
          <Server className="mr-3 text-purple-600" size={32} />
          Part 6: Build Python Backend (FastAPI / Flask)
        </h2>
        <p className="text-slate-500 mt-2">
          Implement core REST API endpoints, request validation, and service integration points.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">REST Endpoints</h3>
          {endpoints.map(e => {
            const key = `${e.method} ${e.path}`;
            return (
              <button
                key={key}
                onClick={() => setSelectedEndpoint(key)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedEndpoint === key ? 'bg-white border-purple-500 shadow-md ring-2 ring-purple-500/20' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded mr-2 ${e.method === 'POST' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>
                  {e.method}
                </span>
                <span className="font-mono text-xs font-bold text-slate-800">{e.path}</span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-6 text-slate-100 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <span className="font-mono text-xs text-purple-400 font-bold">{current.method} {current.path}</span>
            <span className="text-xs text-slate-400">FastAPI Router Status: 200 OK</span>
          </div>

          <p className="text-xs text-slate-300 mb-4 font-sans">{current.desc}</p>

          <div className="space-y-4 font-mono text-xs">
            <div>
              <span className="text-slate-400 block mb-1">Payload / Query:</span>
              <pre className="p-3 bg-slate-950 rounded-lg text-blue-300 border border-slate-800">{current.request}</pre>
            </div>
            <div>
              <span className="text-slate-400 block mb-1">API Response:</span>
              <pre className="p-3 bg-slate-950 rounded-lg text-emerald-400 border border-slate-800">{current.response}</pre>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center bg-slate-100 p-6 rounded-2xl border border-slate-200">
        <div>
          <h4 className="font-bold text-slate-800">Python Backend Ready</h4>
          <p className="text-xs text-slate-500 mt-0.5">Part 6 REST API endpoints integrated with validation and handlers.</p>
        </div>
        <button onClick={onNextPart} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-md">
          Proceed to Part 7 (Implement AI) <ArrowRight size={18} className="ml-2" />
        </button>
      </div>
    </div>
  );
}
