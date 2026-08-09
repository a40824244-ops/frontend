import React, { useState } from 'react';
import { Cpu, CheckCircle2, AlertTriangle, ShieldCheck, Zap, Server, ArrowLeft, ArrowRight, Info, HelpCircle } from 'lucide-react';

export default function AiTechSelector({ onNextPart, onBack }) {
  const [selectedTech, setSelectedTech] = useState('hybrid');

  const options = [
    {
      id: 'hybrid',
      name: 'Dual-AI Hybrid Architecture (Recommended)',
      tag: 'Production Grade',
      tagColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      description: 'Primary LLM API (Groq/OpenAI) for rich zero-shot classification & summarization, with automatic failover to local scikit-learn TF-IDF model if API times out (>3s).',
      pros: ['Zero downtime during API rate limits', 'High accuracy + instant fallback', 'Satisfies TRD security & reliability goals'],
      cons: ['Slightly higher code complexity in AIAnalyzer class'],
      latency: '< 1.5s (API) / < 10ms (Fallback)',
      cost: 'Free tier with zero-cost fallback',
      explainability: 'High — Fallback model weights & prompt contracts are explicitly logged.'
    },
    {
      id: 'llm_api',
      name: 'LLM API (Groq / OpenAI / Hugging Face Inference)',
      tag: 'Generative AI',
      tagColor: 'bg-blue-100 text-blue-800 border-blue-200',
      description: 'Direct integration with fast LLM APIs to perform multi-task classification, priority scoring, and operational summary generation in a single prompt.',
      pros: ['No training dataset required', 'Generates human-readable summaries', 'Easy prompt tuning'],
      cons: ['Vulnerable to free-tier rate limits during live judging', 'Network dependency'],
      latency: '1.0s – 3.0s',
      cost: 'API credits / Free tier limits',
      explainability: 'Medium — Depends on prompt constraint enforcement.'
    },
    {
      id: 'scikit_learn',
      name: 'Scikit-Learn TF-IDF + Classifier',
      tag: 'Classical ML',
      tagColor: 'bg-amber-100 text-amber-800 border-amber-200',
      description: 'Local Python TF-IDF Vectorizer paired with Logistic Regression or Linear SVM trained on synthetic/public civic complaints.',
      pros: ['100% offline & instantaneous', 'Zero API cost or rate limit risk', 'Full mathematical explainability'],
      cons: ['Requires labeled dataset', 'Cannot generate open-ended text summaries (rules required)'],
      latency: '< 10ms',
      cost: '$0 (Fully local)',
      explainability: 'Very High — Feature importances & vector weights are inspectable.'
    }
  ];

  const currentOption = options.find(o => o.id === selectedTech);

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={18} className="mr-1" /> Back to Data Model
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center">
          <Cpu className="mr-3 text-blue-600" size={32} />
          Part 4: Choose AI Technology & Strategy
        </h2>
        <p className="text-slate-500 mt-2">
          Compare technology choices, document model trade-offs, and select the optimal AI stack for civic complaint processing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {options.map((option) => (
          <div
            key={option.id}
            onClick={() => setSelectedTech(option.id)}
            className={`cursor-pointer p-6 rounded-2xl border transition-all flex flex-col justify-between ${
              selectedTech === option.id
                ? 'bg-white border-blue-500 shadow-md ring-2 ring-blue-500/20'
                : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${option.tagColor}`}>
                  {option.tag}
                </span>
                {selectedTech === option.id && (
                  <CheckCircle2 className="text-blue-600" size={20} />
                )}
              </div>
              <h3 className="font-bold text-slate-800 text-lg mb-2">{option.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">{option.description}</p>
            </div>

            <div className="border-t border-slate-100 pt-4 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-500">
                <span>Latency:</span>
                <span className="font-semibold text-slate-700">{option.latency}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Cost:</span>
                <span className="font-semibold text-slate-700">{option.cost}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SELECTED TECHNOLOGY EXPLAINABILITY & LIMITATIONS DEEP DIVE */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <ShieldCheck className="mr-2 text-emerald-600" size={22} />
          Selected Stack Specification: {currentOption.name}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Advantages / Strengths</h4>
              <ul className="space-y-2">
                {currentOption.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-700">
                    <CheckCircle2 size={16} className="text-emerald-500 mr-2 flex-shrink-0" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Trade-offs & Constraints</h4>
              <ul className="space-y-2">
                {currentOption.cons.map((con, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-700">
                    <AlertTriangle size={16} className="text-amber-500 mr-2 flex-shrink-0" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-4 text-xs">
            <div>
              <span className="font-bold text-slate-700 block mb-1">Explainability Assessment:</span>
              <p className="text-slate-600">{currentOption.explainability}</p>
            </div>

            <div>
              <span className="font-bold text-slate-700 block mb-1">Known Failure Modes:</span>
              <p className="text-slate-600 leading-relaxed">
                Ambiguous complaints, sarcasm, low-resource regional dialects, or text describing multiple distinct issues simultaneously. Fallback triggers manual admin routing.
              </p>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-800">
              <strong>TRD Compliance Check:</strong> Satisfies mandatory AI classification requirement with built-in resilience.
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center bg-slate-100 p-6 rounded-2xl border border-slate-200">
        <div>
          <h4 className="font-bold text-slate-800">AI Stack Confirmed</h4>
          <p className="text-xs text-slate-500 mt-0.5">Part 4 AI selection & strategy is documented and ready.</p>
        </div>
        <button
          onClick={onNextPart}
          className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all active:scale-95"
        >
          Proceed to Part 5 (Prepare Data) <ArrowRight size={18} className="ml-2" />
        </button>
      </div>

    </div>
  );
}
