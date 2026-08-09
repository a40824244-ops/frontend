import React from 'react';
import { Cpu, Shield, Layers, BarChart3, Clock, CheckCircle2 } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: <Cpu className="text-blue-600" size={26} />,
      title: "Dual-Engine AI Intelligence",
      description: "Combines LLMs (Groq / LLaMA-3) for context comprehension with local Scikit-Learn TF-IDF models for instant offline fallback."
    },
    {
      icon: <Shield className="text-emerald-600" size={26} />,
      title: "JWT Authentication & Security",
      description: "Role-based access control (Citizens, Service Teams, Admins) with encrypted session tokens and protected REST APIs."
    },
    {
      icon: <Layers className="text-violet-600" size={26} />,
      title: "Object-Oriented Backend",
      description: "Clean FastAPI modular code structure using SOLID principles, strict Pydantic schemas, and structured database models."
    },
    {
      icon: <BarChart3 className="text-amber-600" size={26} />,
      title: "Live Analytics & Metrics",
      description: "Real-time municipal statistics, priority heatmaps, category distributions, and automated SLA resolution tracking."
    },
    {
      icon: <Clock className="text-indigo-600" size={26} />,
      title: "Automated Priority Matrix",
      description: "Dynamic priority assignment (Critical, High, Medium, Low) based on safety hazards, location severity, and urgency signals."
    },
    {
      icon: <CheckCircle2 className="text-rose-600" size={26} />,
      title: "Evidence-Based Verification",
      description: "Comprehensive test suite covering edge cases, mixed-issue complaints, vague texts, and multilingual inputs."
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Enterprise Architecture & AI Capabilities
          </h2>
          <p className="mt-4 text-slate-600 font-medium">
            Designed for municipal scale with modern web engineering standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{feat.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
