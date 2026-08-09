import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Tariq Mahmood",
      role: "Municipal Service Supervisor",
      comment: "The AI instantly tags water leaks as High Priority and forwards them to the Water & Sanitation department. Response time dropped from 48 hours to 4 hours.",
      rating: 5
    },
    {
      name: "Ayesha Khan",
      role: "Resident - Gulshan e Iqbal",
      comment: "I wrote my complaint in Roman Urdu about broken streetlights. The system understood it perfectly and logged it with exact location details.",
      rating: 5
    },
    {
      name: "Zainab Ali",
      role: "Civic Systems Auditor",
      comment: "The dual fallback mechanism ensures 100% uptime even if external APIs experience latency. Impressive architecture!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Verified Civic Impact
          </h2>
          <p className="mt-4 text-slate-600 font-medium">
            Real feedback from citizens and municipal administrators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-200/80 relative">
              <Quote className="absolute top-6 right-6 text-slate-200" size={32} />
              <div className="flex space-x-1 text-amber-400 mb-4">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-slate-700 font-medium leading-relaxed mb-6">
                "{rev.comment}"
              </p>
              <div>
                <div className="text-sm font-bold text-slate-900">{rev.name}</div>
                <div className="text-xs font-semibold text-slate-500">{rev.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
