import React, { useState } from 'react';
import { BarChart3, Search, Filter, Shield, UserCheck, ArrowLeft, ArrowRight, AlertTriangle, CheckCircle, Clock, TrendingUp, PieChart } from 'lucide-react';

export default function AdminDashboard({ currentUser, onNextPart, onBack }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const userEmail = currentUser || 'Admin User';

  const complaintsList = [
    { id: 'CMP-2026-001', desc: 'Main road ke paas severe water leakage hai.', cat: 'Water / Drainage', prio: 'Critical', status: 'Open', dept: 'Water / Municipal Department', date: '2026-08-08' },
    { id: 'CMP-2026-002', desc: 'Streetlight outside house #12 has been off for a week.', cat: 'Electricity', prio: 'Low', status: 'Assigned', dept: 'Electricity Maintenance', date: '2026-08-07' },
    { id: 'CMP-2026-003', desc: 'Garbage bin near the park is overflowing.', cat: 'Waste', prio: 'Medium', status: 'In Progress', dept: 'Waste Management Dept', date: '2026-08-06' },
    { id: 'CMP-2026-004', desc: 'Big pothole on Main Road near market.', cat: 'Road', prio: 'High', status: 'Open', dept: 'Road & Transport Dept', date: '2026-08-05' },
    { id: 'CMP-2026-005', desc: 'Open manhole near school, dangerous for kids.', cat: 'Safety', prio: 'Critical', status: 'In Progress', dept: 'Municipal Safety Dept', date: '2026-08-04' },
  ];

  const filtered = complaintsList.filter(c => {
    const matchesSearch = c.desc.toLowerCase().includes(searchTerm.toLowerCase()) || c.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'All' || c.cat === categoryFilter;
    const matchesPrio = priorityFilter === 'All' || c.prio === priorityFilter;
    return matchesSearch && matchesCat && matchesPrio;
  });

  // Weekly complaints trend data for SVG bar chart
  const weeklyData = [
    { day: 'Mon', count: 5 },
    { day: 'Tue', count: 9 },
    { day: 'Wed', count: 7 },
    { day: 'Thu', count: 12 },
    { day: 'Fri', count: 8 },
    { day: 'Sat', count: 4 },
    { day: 'Sun', count: 3 },
  ];
  const maxCount = Math.max(...weeklyData.map(d => d.count));

  // Category distribution for horizontal bar chart
  const categoryDist = [
    { cat: 'Water / Drainage', count: 14, color: 'bg-blue-500', hex: '#3b82f6' },
    { cat: 'Road Infrastructure', count: 11, color: 'bg-indigo-500', hex: '#6366f1' },
    { cat: 'Waste Management', count: 8, color: 'bg-emerald-500', hex: '#10b981' },
    { cat: 'Electricity', count: 6, color: 'bg-amber-500', hex: '#f59e0b' },
    { cat: 'Safety Hazards', count: 3, color: 'bg-rose-500', hex: '#f43f5e' },
  ];
  const totalCat = categoryDist.reduce((s, d) => s + d.count, 0);

  // Status pie donut data (manually computed SVG arcs)
  const statusData = [
    { label: 'Resolved', value: 30, color: '#10b981' },
    { label: 'In Progress', value: 7, color: '#3b82f6' },
    { label: 'Open', value: 5, color: '#f43f5e' },
  ];
  const total = statusData.reduce((s, d) => s + d.value, 0);
  let cumulativeAngle = -90;
  const donutPath = statusData.map(seg => {
    const startAngle = cumulativeAngle;
    const sliceAngle = (seg.value / total) * 360;
    cumulativeAngle += sliceAngle;
    const endAngle = cumulativeAngle;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const r = 40, cx = 60, cy = 60;
    const x1 = cx + r * Math.cos(toRad(startAngle));
    const y1 = cy + r * Math.sin(toRad(startAngle));
    const x2 = cx + r * Math.cos(toRad(endAngle));
    const y2 = cy + r * Math.sin(toRad(endAngle));
    const largeArc = sliceAngle > 180 ? 1 : 0;
    return {
      ...seg,
      d: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`
    };
  });

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      {onBack && (
        <button onClick={onBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium text-xs">
          <ArrowLeft size={16} className="mr-1" /> Back
        </button>
      )}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center">
            <BarChart3 className="mr-3 text-blue-600" size={32} />
            Admin Dashboard & Analytics
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Real-time municipal admin interface with charts, search, filters, department assignment, and statistical analytics.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-blue-50 text-blue-900 px-4 py-2.5 rounded-xl border border-blue-200 text-xs font-bold shadow-sm">
          <Shield size={16} className="text-blue-600" />
          <span>Logged in as: <span className="text-blue-700 font-extrabold">{userEmail}</span></span>
        </div>
      </div>

      {/* STATISTICS KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Total Complaints</span>
          <span className="text-3xl font-extrabold text-slate-800">42</span>
          <p className="text-[11px] text-emerald-600 mt-2 font-medium">↑ 12% from last week</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">High / Critical Urgency</span>
          <span className="text-3xl font-extrabold text-red-600">14</span>
          <p className="text-[11px] text-slate-500 mt-2">33% of total workload</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Avg Resolution Time</span>
          <span className="text-3xl font-extrabold text-blue-600">14.5 hrs</span>
          <p className="text-[11px] text-emerald-600 mt-2 font-medium">↓ 2.1 hrs faster</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Resolution Rate</span>
          <span className="text-3xl font-extrabold text-emerald-600">71.4%</span>
          <p className="text-[11px] text-slate-500 mt-2">30 / 42 resolved</p>
        </div>
      </div>

      {/* GRAPH CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* 1. WEEKLY COMPLAINTS BAR CHART */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
          <h3 className="font-bold text-slate-900 text-sm flex items-center mb-5">
            <TrendingUp size={18} className="mr-2 text-blue-600" />
            Weekly Complaint Volume — Bar Chart
          </h3>
          <div className="flex items-end justify-between h-40 gap-3">
            {weeklyData.map((d, idx) => {
              const heightPct = Math.round((d.count / maxCount) * 100);
              return (
                <div key={idx} className="flex flex-col items-center flex-1 group">
                  <div className="w-full flex items-end justify-center relative" style={{ height: '120px' }}>
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-indigo-500 transition-all duration-500 group-hover:from-blue-500 group-hover:to-indigo-400 cursor-pointer relative"
                      style={{ height: `${heightPct}%`, minHeight: '8px' }}
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-black text-slate-900 opacity-0 group-hover:opacity-100 transition-opacity bg-white border border-slate-200 rounded-lg px-1.5 py-0.5 shadow-sm whitespace-nowrap">
                        {d.count} reports
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 mt-1">{d.day}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between text-[10px] text-slate-400 font-bold">
            <span>This Week Total: 48 Reports</span>
            <span className="text-emerald-600">↑ 18% vs Last Week</span>
          </div>
        </div>

        {/* 2. COMPLAINT STATUS DONUT CHART */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 text-sm flex items-center mb-4">
            <PieChart size={18} className="mr-2 text-indigo-600" />
            Status Distribution
          </h3>
          <div className="flex items-center justify-center mb-4">
            <svg viewBox="0 0 120 120" className="w-28 h-28">
              {donutPath.map((seg, idx) => (
                <path key={idx} d={seg.d} fill={seg.color} stroke="#fff" strokeWidth="2" />
              ))}
              {/* Center hole */}
              <circle cx="60" cy="60" r="26" fill="white" />
              <text x="60" y="56" textAnchor="middle" className="text-[8px]" fill="#1e293b" fontSize="9" fontWeight="900">{total}</text>
              <text x="60" y="67" textAnchor="middle" fill="#94a3b8" fontSize="6" fontWeight="700">TOTAL</text>
            </svg>
          </div>
          <div className="space-y-2">
            {statusData.map((seg, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full inline-block flex-shrink-0" style={{ background: seg.color }}></span>
                  <span className="text-xs font-semibold text-slate-700">{seg.label}</span>
                </div>
                <span className="text-xs font-black text-slate-900">{seg.value} <span className="text-slate-400 font-medium">({Math.round((seg.value / total) * 100)}%)</span></span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* CATEGORY DISTRIBUTION HORIZONTAL BAR CHART */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
        <h3 className="font-bold text-slate-900 text-sm flex items-center mb-5">
          <BarChart3 size={18} className="mr-2 text-emerald-600" />
          Complaints by Category — Distribution Chart
        </h3>
        <div className="space-y-3">
          {categoryDist.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span>{item.cat}</span>
                <span className="font-mono">{item.count} complaints ({Math.round((item.count / totalCat) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className={`${item.color} h-3 rounded-full transition-all duration-700`}
                  style={{ width: `${(item.count / totalCat) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SEARCH & FILTERS MODULE */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-1/3">
          <Search size={18} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search complaint ID or text..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm outline-none bg-white text-slate-700 font-medium cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Water / Drainage">Water / Drainage</option>
            <option value="Electricity">Electricity</option>
            <option value="Waste">Waste</option>
            <option value="Road">Road</option>
            <option value="Safety">Safety</option>
          </select>

          <select
            value={priorityFilter}
            onChange={e => setPriorityFilter(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm outline-none bg-white text-slate-700 font-medium cursor-pointer"
          >
            <option value="All">All Priorities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* ADMIN MANAGEMENT TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-100/70 text-slate-500 text-xs uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Description</th>
                <th className="p-4">Category</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Status</th>
                <th className="p-4">Assigned Department</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-mono text-xs font-bold text-blue-600">{item.id}</td>
                  <td className="p-4 max-w-xs text-slate-800">{item.desc}</td>
                  <td className="p-4"><span className="px-2.5 py-1 bg-slate-100 rounded-lg text-xs font-medium">{item.cat}</span></td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      item.prio === 'Critical' ? 'bg-red-100 text-red-700' :
                      item.prio === 'High' ? 'bg-orange-100 text-orange-700' :
                      item.prio === 'Medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {item.prio}
                    </span>
                  </td>
                  <td className="p-4 font-semibold text-xs text-purple-700">{item.status}</td>
                  <td className="p-4 text-xs text-slate-600">{item.dept}</td>
                  <td className="p-4">
                    <button className="text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer">
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {onNextPart && (
        <div className="flex justify-between items-center bg-slate-100 p-6 rounded-2xl border border-slate-200">
          <div>
            <h4 className="font-bold text-slate-800">Admin Interface & Analytics Ready</h4>
            <p className="text-xs text-slate-500 mt-0.5">Municipal administration features are fully active.</p>
          </div>
          <button onClick={onNextPart} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-md text-xs transition-colors">
            View System Verification & Demo <ArrowRight size={16} className="ml-2" />
          </button>
        </div>
      )}
    </div>
  );
}
