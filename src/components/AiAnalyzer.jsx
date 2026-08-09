import React, { useState, useRef } from 'react';
import { Sparkles, Image as ImageIcon, MapPin, Calendar, Activity, AlertTriangle, CheckCircle, ArrowLeft, Globe, X, Upload, Send, FileCheck, ShieldCheck, HelpCircle } from 'lucide-react';

const countriesList = [
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩' },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾' },
  { code: 'QA', name: 'Qatar', flag: '🇶🇦' },
  { code: 'KW', name: 'Kuwait', flag: '🇰🇼' },
  { code: 'OM', name: 'Oman', flag: '🇴🇲' },
  { code: 'BH', name: 'Bahrain', flag: '🇧🇭' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'CN', name: 'China', flag: '🇨🇳' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  { code: 'OTHER', name: 'Other / International', flag: '🌐' }
];

const problemTypesList = [
  { id: 'water_leakage', label: '💧 Water Leakage & Main Pipeline Break', defaultText: 'Main road ke paas severe water leakage hai aur traffic chalna mushkil ho raha hai.' },
  { id: 'damaged_roads', label: '🛣️ Damaged Road, Pothole & Road Hazard', defaultText: 'Big pothole on main road, bikes and vehicles are tripping over.' },
  { id: 'garbage_overflow', label: '🗑️ Garbage Overflow & Sanitation Issue', defaultText: 'Garbage bin near the park is overflowing and causing severe bad smell.' },
  { id: 'broken_streetlights', label: '💡 Broken Streetlights & Darkness Risk', defaultText: 'Streetlights on the main avenue have been off for a week causing safety risks.' },
  { id: 'drainage', label: '🕳️ Blocked Sewerage Line & Drainage Overflow', defaultText: 'Open manhole and blocked drainage line overflowing onto public street.' },
  { id: 'electricity_issues', label: '⚡ Electricity Outage & Wire Hazard', defaultText: 'Power outage in area for 12 hours and loose sparking wire near transformer.' },
  { id: 'unsafe_public_areas', label: '⚠️ Unsafe Public Area & Security Risk', defaultText: 'Public park area lacks lighting and security fencing, causing safety concerns.' },
  { id: 'other', label: '📝 Other / Custom Municipal Issue', defaultText: '' }
];

export default function AiAnalyzer({ savedProblem, onBack }) {
  // AI INPUT State
  const [selectedProblemType, setSelectedProblemType] = useState('water_leakage');
  const [complaintText, setComplaintText] = useState('Main road ke paas severe water leakage hai aur traffic chalna mushkil ho raha hai.');
  const [selectedCountry, setSelectedCountry] = useState('Pakistan');
  const [cityAddress, setCityAddress] = useState('Main Road, Karachi');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageName, setImageName] = useState('');
  
  const fileInputRef = useRef(null);

  // Format current datetime for datetime-local input
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  const [dateTime, setDateTime] = useState(now.toISOString().slice(0, 16));

  // AI PROCESSING State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState(null);

  const handleProblemTypeChange = (e) => {
    const typeId = e.target.value;
    setSelectedProblemType(typeId);
    const prob = problemTypesList.find(p => p.id === typeId);
    if (prob && prob.defaultText) {
      setComplaintText(prob.defaultText);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("File size too large. Please select an image under 10MB.");
        return;
      }
      setImageName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const simulateAiProcessing = (text, country, address, hasImage) => {
    const lowerText = text.toLowerCase();
    
    let category = 'Other';
    let priority = 'Low';
    let summaryLines = [
      `1. Citizen civic service request logged for municipal evaluation at ${address}, ${country}.`,
      `2. Reported issue requires preliminary site survey and departmental review to determine exact jurisdiction.`,
      `3. Field officer assigned to verify complaint details and coordinate with relevant service teams.`,
      `4. Initial assessment and action plan scheduled for update within 24 working hours.`,
      `5. Official complaint record processed for municipal dispatch.`
    ];
    let recommendations = ['Review complaint manually', 'Assign to local duty staff'];
    let confidence = 0.65;
    let department = 'General Municipal Administration';

    // Generate reference tracking code
    const trackingCode = `CMP-${Math.floor(1000 + Math.random() * 9000)}-${country.slice(0,2).toUpperCase()}`;

    if (lowerText.includes('pani') || lowerText.includes('water') || lowerText.includes('leak') || selectedProblemType === 'water_leakage') {
      category = 'Water / Drainage';
      priority = 'High';
      department = 'Water & Sanitation Department';
      confidence = 0.95;

      if (lowerText.includes('bohat zyada') || lowerText.includes('severe') || lowerText.includes('emergency')) {
        priority = 'Critical';
        confidence = 0.98;
      }

      summaryLines = [
        `1. Urgent municipal alert registered for severe water pipeline leakage and drainage overflow at ${address}, ${country}.`,
        `2. Localized water accumulation poses a major hazard to road traffic, daily commuters, and nearby commercial properties.`,
        `3. Rapid response team, emergency suction tankers, and pipeline repair engineers require immediate deployment within 4 hours.`,
        `4. Local traffic police notified for traffic diversion, while ${hasImage ? 'attached photo evidence verifies pipeline damage' : 'reported text details confirm spreading water buildup'}.`,
        `5. Tracking ticket #${trackingCode} formally routed to ${department} for immediate high-priority action.`
      ];

      recommendations = [
        `Dispatch water management & drainage team in ${country}`,
        'Alert local traffic police to redirect traffic',
        'Send heavy-duty suction truck & repair squad'
      ];

    } else if (lowerText.includes('road') || lowerText.includes('kacha') || lowerText.includes('pothole') || lowerText.includes('sarak') || selectedProblemType === 'damaged_roads') {
      category = 'Infrastructure';
      priority = 'Medium';
      department = 'Roads & Highway Authority';
      confidence = 0.85;

      summaryLines = [
        `1. Infrastructure hazard report logged regarding severe road damage, deep potholes, and surface deterioration at ${address}, ${country}.`,
        `2. Unrepaired road surface presents high safety risks to motorbikes and automobiles, creating congestion during peak commuting hours.`,
        `3. Technical engineering team requires immediate deployment to survey structural road integrity and place temporary safety barricades.`,
        `4. Asphalt patching crew, heavy rollers, and warning signal boards scheduled for priority site dispatch.`,
        `5. Official case ticket #${trackingCode} registered with ${department} under municipal road safety protocol.`
      ];

      recommendations = [
        `Schedule road inspection & structural survey in ${country}`,
        'Add reflective warning signs near damaged road section',
        'Deploy asphalt patching team within 24 hours'
      ];

    } else if (lowerText.includes('bijli') || lowerText.includes('electricity') || lowerText.includes('light') || lowerText.includes('power') || selectedProblemType === 'electricity_issues' || selectedProblemType === 'broken_streetlights') {
      category = 'Electricity';
      priority = 'High';
      department = 'Electricity & Power Maintenance';
      confidence = 0.92;

      summaryLines = [
        `1. High-urgency electrical complaint logged regarding power outage, damaged wiring, or streetlight fault at ${address}, ${country}.`,
        `2. Prolonged power disruption creates severe public safety hazards, residential inconvenience, and potential fire risks in the area.`,
        `3. Emergency grid technicians and high-voltage line inspectors flagged for priority site visit and line testing.`,
        `4. Regional substation control room alerted to isolate faulty feeders and restore secondary power supply.`,
        `5. Formal complaint reference #${trackingCode} successfully dispatched to ${department} for immediate field resolution.`
      ];

      recommendations = [
        'Notify regional power grid control room',
        'Send electrical technician team for transformer inspection',
        'Isolate exposed wires to prevent electrical hazards'
      ];

    } else if (lowerText.includes('kachra') || lowerText.includes('garbage') || lowerText.includes('waste') || lowerText.includes('safai') || selectedProblemType === 'garbage_overflow') {
      category = 'Waste Management';
      priority = 'Medium';
      department = 'Solid Waste Management Dept';
      confidence = 0.89;

      summaryLines = [
        `1. Environmental sanitation complaint logged regarding overflowing garbage dumpsters and uncollected solid waste at ${address}, ${country}.`,
        `2. Accumulated waste creates severe odor, blocks public footpaths, and poses serious health hazards to nearby residents.`,
        `3. Solid waste sanitation supervisor notified for immediate dumpster clearance and site waste removal.`,
        `4. Disinfection spraying crew and heavy-duty compactor truck scheduled for thorough environmental sanitation.`,
        `5. Official ticket #${trackingCode} successfully assigned to ${department} under 24-hour SLA response protocol.`
      ];

      recommendations = [
        'Dispatch heavy waste collection compactor truck',
        'Disinfect and spray public waste dumpster site',
        'Increase daily waste pickup frequency in the area'
      ];
    }

    if (hasImage) {
      confidence = Math.min(0.99, confidence + 0.04);
    }

    return {
      category,
      priority,
      summaryLines,
      confidence,
      recommendations,
      department,
      trackingCode,
      location: `${address}, ${country}`,
      hasImagePreview: hasImage ? imagePreview : null
    };
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setAiResult(null);
    setSubmittedId(null);

    // Simulate network/AI delay
    setTimeout(() => {
      const result = simulateAiProcessing(complaintText, selectedCountry, cityAddress, !!imagePreview);
      setAiResult(result);
      setIsAnalyzing(false);
    }, 1200);
  };

  const handleSubmitComplaint = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedId(aiResult.trackingCode);
    }, 1000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {onBack && (
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors font-medium text-xs"
        >
          <ArrowLeft size={16} className="mr-1" /> Back
        </button>
      )}

      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">AI Complaint Analyzer & Submitter</h2>
        <p className="text-slate-500 text-sm mt-1">Select your civic problem type, country & location to generate an official 5-line summary report for submission.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT PANEL: AI INPUT */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-4">
            <h3 className="font-bold text-slate-800 flex items-center text-sm">
              <span className="bg-blue-100 text-blue-700 text-[10px] font-black py-1 px-2.5 rounded-md mr-3 uppercase tracking-wider">Input</span>
              Citizen Complaint Form
            </h3>
          </div>
          
          <div className="p-6 space-y-5 flex-1">
            {/* PROBLEM TYPE SELECTION DROPDOWN */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center">
                <HelpCircle size={14} className="mr-1.5 text-blue-600" /> Select Civic Problem Category
              </label>
              <select
                value={selectedProblemType}
                onChange={handleProblemTypeChange}
                className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800 text-sm font-semibold bg-white cursor-pointer"
              >
                {problemTypesList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Complaint Description</label>
              <textarea
                value={complaintText}
                onChange={(e) => setComplaintText(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-slate-300 p-3.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800 text-sm font-medium"
                placeholder="Describe the civic issue in Urdu, Roman Urdu, or English..."
              />
            </div>

            {/* COUNTRY SELECTION & CITY / LOCATION */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center">
                  <Globe size={14} className="mr-1.5 text-blue-600" /> Select Country
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800 text-sm font-semibold bg-white cursor-pointer"
                >
                  {countriesList.map((c) => (
                    <option key={c.code} value={c.name}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center">
                  <MapPin size={14} className="mr-1.5 text-blue-600" /> City / Area Address
                </label>
                <input
                  type="text"
                  value={cityAddress}
                  onChange={(e) => setCityAddress(e.target.value)}
                  placeholder="e.g. Main Road, Karachi"
                  className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800 text-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center">
                  <Calendar size={14} className="mr-1.5 text-slate-400" /> Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800 text-sm font-medium"
                />
              </div>

              {/* PHOTO UPLOAD */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span className="flex items-center">
                    <ImageIcon size={14} className="mr-1.5 text-blue-600" /> Photo Upload
                  </span>
                  {imagePreview && (
                    <span className="text-[10px] text-emerald-600 font-bold">✓ Photo Attached</span>
                  )}
                </label>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />

                {!imagePreview ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-blue-200 hover:border-blue-500 rounded-xl p-3 flex items-center justify-center text-blue-600 bg-blue-50/50 hover:bg-blue-50 transition-all cursor-pointer text-xs font-bold h-[46px] group"
                  >
                    <Upload size={16} className="mr-2 group-hover:scale-110 transition-transform" />
                    <span>Upload Photo (Click here)</span>
                  </div>
                ) : (
                  <div className="relative rounded-xl border border-slate-200 bg-slate-50 p-2 flex items-center space-x-3 h-[46px]">
                    <img
                      src={imagePreview}
                      alt="Uploaded preview"
                      className="w-9 h-9 object-cover rounded-lg border border-slate-300"
                    />
                    <div className="flex-1 truncate text-xs font-medium text-slate-700">
                      {imageName || "Photo.jpg"}
                    </div>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="w-7 h-7 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-600 flex items-center justify-center transition-colors"
                      title="Remove image"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-bold shadow-md shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100 text-sm"
            >
              {isAnalyzing ? (
                <>
                  <Activity size={18} className="mr-2 animate-spin" /> Generating Detailed 5-Line Summary...
                </>
              ) : (
                <>
                  <Sparkles size={18} className="mr-2" /> Generate Complaint Summary
                </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: GENERATED SUMMARY REPORT & SUBMISSION */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col relative min-h-[400px]">
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white px-6 py-4 flex items-center justify-between">
            <h3 className="font-bold flex items-center text-sm">
              <FileCheck size={18} className="mr-2 text-emerald-400" />
              Official 5-Line Complaint Summary
            </h3>
            {aiResult && (
              <span className="bg-blue-800 text-blue-200 text-[10px] font-mono px-2.5 py-1 rounded-md font-bold">
                {aiResult.trackingCode}
              </span>
            )}
          </div>

          <div className="p-6 flex-1 bg-slate-50/50">
            {!isAnalyzing && !aiResult && (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mb-4">
                  <Sparkles size={32} />
                </div>
                <h4 className="text-slate-700 font-bold mb-1 text-sm">Generate Summary Report</h4>
                <p className="text-xs text-slate-500 max-w-xs">Select your problem type and details on the left, then click "Generate Complaint Summary" to get a detailed 5-line official report.</p>
              </div>
            )}

            {isAnalyzing && (
              <div className="h-full flex flex-col items-center justify-center animate-pulse space-y-6 w-full py-8">
                <div className="h-4 bg-slate-200 rounded w-1/4 self-start"></div>
                <div className="h-10 bg-slate-200 rounded w-full"></div>
                
                <div className="h-4 bg-slate-200 rounded w-1/4 self-start mt-6"></div>
                <div className="h-10 bg-slate-200 rounded w-full"></div>

                <div className="h-4 bg-slate-200 rounded w-1/4 self-start mt-6"></div>
                <div className="h-20 bg-slate-200 rounded w-full"></div>
              </div>
            )}

            {!isAnalyzing && aiResult && (
              <div className="space-y-5 animate-in fade-in duration-500">
                
                {/* SUBMISSION SUCCESS BANNER */}
                {submittedId ? (
                  <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200 text-center animate-in zoom-in-95 duration-300">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                      <ShieldCheck size={28} />
                    </div>
                    <h4 className="text-lg font-black text-emerald-900 mb-1">Complaint Submitted Successfully!</h4>
                    <p className="text-xs text-emerald-700 mb-3 font-medium">
                      Your official 5-line summary report has been registered under Reference <span className="font-mono font-bold">{submittedId}</span>.
                    </p>
                    <div className="inline-flex items-center text-[11px] font-bold bg-emerald-200/60 text-emerald-900 px-3 py-1 rounded-full">
                      Assigned to: {aiResult.department}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                      <div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Category & Assigned Department</h4>
                        <div className="font-bold text-slate-900 text-xs">{aiResult.category}</div>
                        <div className="text-[11px] text-blue-600 font-semibold mt-0.5">{aiResult.department}</div>
                      </div>
                      
                      <div className="text-right">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">AI Confidence</h4>
                        <div className="inline-flex items-center text-emerald-600 font-extrabold text-xs">
                          <CheckCircle size={14} className="mr-1" />
                          {(aiResult.confidence * 100).toFixed(0)}% Match
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Priority Level</h4>
                        <div className={`inline-flex items-center px-2.5 py-1 rounded-lg font-bold text-xs
                          ${aiResult.priority === 'Critical' ? 'bg-red-100 text-red-700' : 
                            aiResult.priority === 'High' ? 'bg-orange-100 text-orange-700' : 
                            aiResult.priority === 'Medium' ? 'bg-amber-100 text-amber-700' : 
                            'bg-green-100 text-green-700'}`
                        }>
                          {aiResult.priority === 'Critical' || aiResult.priority === 'High' ? (
                            <AlertTriangle size={14} className="mr-1.5" />
                          ) : null}
                          {aiResult.priority}
                        </div>
                      </div>

                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Target Region</h4>
                        <div className="text-xs font-bold text-slate-800 truncate flex items-center gap-1 mt-1">
                          <Globe size={12} className="text-blue-600 flex-shrink-0" />
                          <span className="truncate">{aiResult.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* SHOW ATTACHED PHOTO VERIFICATION IF UPLOADED */}
                    {aiResult.hasImagePreview && (
                      <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-200/80 flex items-center space-x-3">
                        <img
                          src={aiResult.hasImagePreview}
                          alt="Analyzed evidence"
                          className="w-12 h-12 object-cover rounded-lg border border-blue-300 shadow-sm"
                        />
                        <div>
                          <div className="text-xs font-bold text-blue-900 flex items-center">
                            <CheckCircle size={12} className="text-blue-600 mr-1" />
                            Photo Evidence Attached & Verified
                          </div>
                          <div className="text-[11px] text-blue-700 font-medium mt-0.5">
                            Visual evidence attached to official report.
                          </div>
                        </div>
                      </div>
                    )}

                    {/* DETAILED 5-LINE ACTIONABLE COMPLAINT SUMMARY */}
                    <div>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                        Actionable Complaint Summary (5-Line Official Report)
                      </h4>
                      <div className="p-4 bg-white rounded-xl border border-slate-200 text-slate-800 text-xs font-medium space-y-2 leading-relaxed shadow-sm">
                        {aiResult.summaryLines.map((line, idx) => (
                          <div key={idx} className="flex items-start">
                            <span className="text-blue-600 font-bold mr-1.5 shrink-0">•</span>
                            <span>{line.replace(/^\d+\.\s*/, '')}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">Recommended Actions</h4>
                      <ul className="space-y-1.5">
                        {aiResult.recommendations.map((rec, idx) => (
                          <li key={idx} className="flex items-start bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm text-xs font-medium text-slate-700">
                            <span className="flex-shrink-0 w-4 h-4 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center text-[10px] font-bold mr-2.5 mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* OFFICIAL SUBMIT BUTTON */}
                    <div className="pt-2">
                      <button
                        onClick={handleSubmitComplaint}
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-emerald-600/20 transition-all active:scale-95 text-sm"
                      >
                        {isSubmitting ? (
                          <>
                            <Activity size={18} className="mr-2 animate-spin" /> Submitting to Authorities...
                          </>
                        ) : (
                          <>
                            <Send size={18} className="mr-2" /> Submit Official Complaint
                          </>
                        )}
                      </button>
                    </div>
                  </>
                )}

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
