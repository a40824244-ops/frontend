import React, { useState } from 'react';
import { Database, CheckCircle2, RefreshCw, AlertCircle, ArrowLeft, ArrowRight, FileSpreadsheet, Filter } from 'lucide-react';

export default function DataPrep({ onNextPart, onBack }) {
  const [dataFilter, setDataFilter] = useState('all');

  const dataset = [
    { id: 1, text: "Main road ke paas severe water leakage hai.", category: "Water / Drainage", status: "Cleaned & Validated", quality: "High" },
    { id: 2, text: "Streetlight #45 off for 3 days.", category: "Electricity", status: "Cleaned & Validated", quality: "High" },
    { id: 3, text: "Kachra overflowing near school gate.", category: "Waste", status: "Cleaned & Validated", quality: "High" },
    { id: 4, text: "Road damage near market area.", category: "Road", status: "Cleaned & Validated", quality: "High" },
    { id: 5, text: "Open gutter on main street dangerous.", category: "Safety", status: "Cleaned & Validated", quality: "High" },
    { id: 6, text: "Pani nahi aa raha 2 din se.", category: "Water / Drainage", status: "Fixed missing location", quality: "Medium" }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium">
        <ArrowLeft size={18} className="mr-1" /> Back to Part 4
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center">
          <FileSpreadsheet className="mr-3 text-blue-600" size={32} />
          Part 5: Prepare Data
        </h2>
        <p className="text-slate-500 mt-2">
          Collect, clean, and validate synthetic & labeled civic complaint datasets for AI training and evaluation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
          <span className="text-3xl font-extrabold text-blue-600">150+</span>
          <p className="text-xs text-slate-500 mt-1 font-semibold uppercase">Total Training Records</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
          <span className="text-3xl font-extrabold text-emerald-600">100%</span>
          <p className="text-xs text-slate-500 mt-1 font-semibold uppercase">Cleaned & Label Verified</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
          <span className="text-3xl font-extrabold text-purple-600">7</span>
          <p className="text-xs text-slate-500 mt-1 font-semibold uppercase">Civic Categories Covered</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center justify-between">
          <h3 className="font-bold text-slate-700 text-sm">Prepared Dataset Preview (`dataset.csv`)</h3>
          <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">AI Ready</span>
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100/70 text-slate-500 text-xs uppercase font-semibold border-b border-slate-200">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Raw Text Input</th>
              <th className="p-4">Verified Label</th>
              <th className="p-4">Cleaning Action</th>
              <th className="p-4">Quality Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {dataset.map(row => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="p-4 font-mono text-xs text-slate-500">#{row.id}</td>
                <td className="p-4 font-medium text-slate-800">{row.text}</td>
                <td className="p-4"><span className="px-2.5 py-1 bg-slate-100 rounded text-xs border font-medium">{row.category}</span></td>
                <td className="p-4 text-xs text-emerald-700 font-semibold">{row.status}</td>
                <td className="p-4 text-xs font-bold text-blue-600">{row.quality}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center bg-slate-100 p-6 rounded-2xl border border-slate-200">
        <div>
          <h4 className="font-bold text-slate-800">Data Preparation Complete</h4>
          <p className="text-xs text-slate-500 mt-0.5">Part 5 dataset is clean and ready for Python Backend integration.</p>
        </div>
        <button onClick={onNextPart} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-md">
          Proceed to Part 6 (Build Backend) <ArrowRight size={18} className="ml-2" />
        </button>
      </div>
    </div>
  );
}
