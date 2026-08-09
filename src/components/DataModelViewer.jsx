import React, { useState } from 'react';
import { Database, Table, Code, Shield, Layers, ArrowLeft, ArrowRight, FileText, Tag, AlertCircle, Calendar, MapPin, CheckCircle, Clock } from 'lucide-react';

export default function DataModelViewer({ savedProblem, onNextPart, onBack }) {
  const [activeTab, setActiveTab] = useState('records'); // 'records' | 'schema' | 'sql'

  // Sample database records combining Part 1 & Part 2 data
  const sampleRecords = [
    {
      complaint_id: 'CMP-2026-001',
      description: 'Main road ke paas bohat zyada pani leak ho raha hai aur traffic chalna mushkil ho raha hai.',
      category: 'Water / Drainage',
      priority: 'Critical',
      location: 'Main Road, Karachi',
      date_submitted: '2026-08-08 14:30:00',
      status: 'Open',
      assigned_department: 'Water / Municipal Department',
      ai_output: {
        confidence: 0.98,
        summary: 'Severe water leakage reported affecting traffic and daily commute.',
        recommendations: ['Dispatch water management team immediately', 'Alert traffic police']
      }
    },
    {
      complaint_id: 'CMP-2026-002',
      description: 'Streetlight outside house #12 has been off for a week.',
      category: 'Electricity',
      priority: 'Low',
      location: 'Block 4, Clifton',
      date_submitted: '2026-08-07 09:15:00',
      status: 'Assigned',
      assigned_department: 'Electricity & Maintenance Dept.',
      ai_output: {
        confidence: 0.92,
        summary: 'Non-urgent streetlight malfunction in residential zone.',
        recommendations: ['Schedule routine inspection']
      }
    },
    {
      complaint_id: 'CMP-2026-003',
      description: 'Garbage bin near the park is overflowing and smells bad.',
      category: 'Waste',
      priority: 'Medium',
      location: 'Gulshan Park Gate 2',
      date_submitted: '2026-08-06 18:45:00',
      status: 'In Progress',
      assigned_department: 'Waste Management Department',
      ai_output: {
        confidence: 0.89,
        summary: 'Overflowing public bin causing environmental and odor hazard.',
        recommendations: ['Dispatch sanitation truck']
      }
    }
  ];

  const sqlSchema = `-- SQLite Database Schema for AI Smart Civic Services

CREATE TABLE IF NOT EXISTS departments (
    department_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_scope VARCHAR(100) NOT NULL,
    contact_email VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS complaints (
    complaint_id VARCHAR(50) PRIMARY KEY,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    priority VARCHAR(20) CHECK(priority IN ('Low', 'Medium', 'High', 'Critical')),
    location VARCHAR(255) NOT NULL,
    date_submitted DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'Open' CHECK(status IN ('Open', 'Assigned', 'In Progress', 'Resolved')),
    assigned_department VARCHAR(50),
    ai_output JSON,
    image_path VARCHAR(255),
    resolution_date DATETIME,
    FOREIGN KEY (assigned_department) REFERENCES departments(department_id)
);`;

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-slate-800 transition-colors font-medium"
        >
          <ArrowLeft size={18} className="mr-1" /> Back to AI Analysis
        </button>

        <div className="flex items-center space-x-2 bg-slate-200/60 p-1 rounded-xl text-sm font-semibold">
          <button
            onClick={() => setActiveTab('records')}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'records' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Table size={16} className="inline mr-1.5" /> Stored Complaints
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'schema' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Layers size={16} className="inline mr-1.5" /> Entity Data Model
          </button>
          <button
            onClick={() => setActiveTab('sql')}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'sql' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Code size={16} className="inline mr-1.5" /> SQL Schema
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center">
          <Database className="mr-3 text-blue-600" size={32} />
          Part 3: Data Model & Storage Design
        </h2>
        <p className="text-slate-500 mt-2">
          Mapping citizen inputs and AI output into structured database entities ready for administration and statistics.
        </p>
      </div>

      {/* TAB 1: STORED COMPLAINTS TABLE VIEW */}
      {activeTab === 'records' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
          <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-700 text-sm uppercase tracking-wider">
              Live Database Snapshot (`complaints` table)
            </h3>
            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">
              3 Records Saved
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-100/70 text-slate-500 text-xs uppercase font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Complaint ID</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Assigned Department</th>
                  <th className="p-4">AI Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sampleRecords.map((record) => (
                  <tr key={record.complaint_id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-mono text-xs font-bold text-blue-600">{record.complaint_id}</td>
                    <td className="p-4 max-w-xs truncate text-slate-800">{record.description}</td>
                    <td className="p-4 font-medium">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 text-xs">
                        {record.category}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        record.priority === 'Critical' ? 'bg-red-100 text-red-700' :
                        record.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                        record.priority === 'Medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {record.priority}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                        record.status === 'Open' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                        record.status === 'Assigned' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                        'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="p-4 text-xs font-medium text-slate-600">{record.assigned_department}</td>
                    <td className="p-4 font-mono font-bold text-emerald-600">
                      {(record.ai_output.confidence * 100).toFixed(0)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ENTITY DATA MODEL MAP */}
      {activeTab === 'schema' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
              <FileText className="mr-2 text-blue-600" size={20} /> Core `Complaint` Entity Fields
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span className="font-mono text-slate-700 font-bold">complaint_id</span>
                <span className="text-slate-500">VARCHAR (PK) — Primary Identifier</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span className="font-mono text-slate-700 font-bold">description</span>
                <span className="text-slate-500">TEXT — Raw Citizen Input</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span className="font-mono text-slate-700 font-bold">category</span>
                <span className="text-slate-500">VARCHAR — AI Tagged Category</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span className="font-mono text-slate-700 font-bold">priority</span>
                <span className="text-slate-500">ENUM (Low, Medium, High, Critical)</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span className="font-mono text-slate-700 font-bold">status</span>
                <span className="text-slate-500">ENUM (Open, Assigned, In Progress, Resolved)</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
              <Code className="mr-2 text-emerald-600" size={20} /> Stored `ai_output` JSON Structure
            </h3>
            <pre className="p-4 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl overflow-auto leading-relaxed">
{`{
  "category": "Water / Drainage",
  "priority": "Critical",
  "confidence": 0.98,
  "summary": "Severe water leakage affecting main road traffic.",
  "recommendations": [
    "Dispatch water management team",
    "Notify traffic police"
  ],
  "model_version": "v1.2-hybrid"
}`}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: SQL SCHEMA CODE */}
      {activeTab === 'sql' && (
        <div className="bg-slate-900 rounded-2xl p-6 mb-8 text-slate-100 font-mono text-xs overflow-auto border border-slate-800 shadow-lg">
          <div className="text-slate-400 text-sm mb-4 font-sans font-medium">
            Database DDL (Data Definition Language) for SQLite/PostgreSQL initialization:
          </div>
          <pre className="text-blue-300 leading-relaxed">{sqlSchema}</pre>
        </div>
      )}

      <div className="flex justify-between items-center bg-slate-100 p-6 rounded-2xl border border-slate-200">
        <div>
          <h4 className="font-bold text-slate-800">Ready for Next Steps</h4>
          <p className="text-xs text-slate-500 mt-0.5">Part 3 Data Modeling is complete and verified.</p>
        </div>
        <button
          onClick={onNextPart}
          className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all active:scale-95"
        >
          Proceed to Part 4 (Choose AI Tech) <ArrowRight size={18} className="ml-2" />
        </button>
      </div>

    </div>
  );
}
