import React, { useState, useEffect } from 'react';
import { Cpu, Play, CheckCircle2, RefreshCw, BarChart2, Layers, Zap, Sliders, Server, ShieldCheck, Terminal, Award, TrendingUp, Activity } from 'lucide-react';

export default function ModelTrainingDashboard() {
  // Training Configuration State
  const [modelType, setModelType] = useState('lm_scikit'); // 'lm_scikit' | 'bert_sft' | 'llama_peft'
  const [epochs, setEpochs] = useState(5);
  const [learningRate, setLearningRate] = useState('0.0001');
  const [batchSize, setBatchSize] = useState('16');
  const [datasetSize, setDatasetSize] = useState('800');

  // Training Execution State
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [currentLoss, setCurrentLoss] = useState(1.42);
  const [currentAcc, setCurrentAcc] = useState(0.45);
  const [logs, setLogs] = useState([]);
  const [activeDeployedModel, setActiveDeployedModel] = useState('Scikit-Learn TF-IDF (v1.0-default)');
  const [trainingComplete, setTrainingComplete] = useState(false);

  // Dynamic Graph History Data (Loss & Accuracy over Epochs)
  const [historyData, setHistoryData] = useState([
    { epoch: 0, loss: 1.42, acc: 0.45 }
  ]);

  // Simulated metrics upon completion
  const [finalMetrics, setFinalMetrics] = useState(null);

  const startTraining = () => {
    setIsTraining(true);
    setTrainingComplete(false);
    setCurrentEpoch(0);
    setProgressPercent(0);
    setCurrentLoss(1.42);
    setCurrentAcc(0.45);
    setFinalMetrics(null);
    setHistoryData([{ epoch: 0, loss: 1.42, acc: 0.45 }]);

    const modelName = 
      modelType === 'lm_scikit' ? 'Scikit-Learn TF-IDF + LogisticRegression' :
      modelType === 'bert_sft' ? 'Multilingual BERT (Supervised Fine-Tuning)' :
      'Groq LLaMA-3-8B (LoRA / PEFT Adapter)';

    setLogs([
      `[SYS] Initializing training pipeline for: ${modelName}`,
      `[DATA] Loading ${datasetSize} civic complaints dataset (70% Train / 15% Val / 15% Test)...`,
      `[PREP] Text normalization, Roman Urdu tokenization, TF-IDF vectorization complete.`,
      `[CONF] Hyperparameters: Epochs=${epochs}, LR=${learningRate}, Batch=${batchSize}`,
      `[START] Commencing training process...`
    ]);

    const totalSteps = Number(epochs);
    let step = 0;

    const interval = setInterval(() => {
      step += 1;
      setCurrentEpoch(step);
      const pct = Math.round((step / totalSteps) * 100);
      setProgressPercent(pct);

      // Simulate loss drop and accuracy increase
      const simulatedLoss = Number(Math.max(0.12, (1.42 - (step * (1.3 / totalSteps)))).toFixed(4));
      const simulatedAcc = Number(Math.min(0.94, (0.45 + (step * (0.47 / totalSteps)))).toFixed(4));
      
      setCurrentLoss(simulatedLoss);
      setCurrentAcc(simulatedAcc);

      setHistoryData(prev => [
        ...prev,
        { epoch: step, loss: simulatedLoss, acc: simulatedAcc }
      ]);

      setLogs(prev => [
        ...prev,
        `[EPOCH ${step}/${epochs}] Loss: ${simulatedLoss} | Val Accuracy: ${(simulatedAcc * 100).toFixed(1)}% | Step Time: 142ms`
      ]);

      if (step >= totalSteps) {
        clearInterval(interval);
        setIsTraining(false);
        setTrainingComplete(true);

        const acc = (simulatedAcc * 100).toFixed(1);
        const f1 = (simulatedAcc * 0.98).toFixed(3);
        const latency = modelType === 'lm_scikit' ? '12ms' : modelType === 'bert_sft' ? '180ms' : '420ms';

        setFinalMetrics({
          name: modelName,
          accuracy: `${acc}%`,
          f1Score: f1,
          loss: simulatedLoss,
          latency: latency,
          version: `v${(Math.random() * 2 + 1).toFixed(1)}-custom`
        });

        setLogs(prev => [
          ...prev,
          `[EVAL] Model evaluation complete on held-out test set!`,
          `[SUCCESS] Training finished! Final Test Accuracy: ${acc}% | F1-Score: ${f1}`,
          `[READY] Model artifact serialized & ready for deployment.`
        ]);
      }
    }, 900);
  };

  const handleDeployModel = () => {
    if (finalMetrics) {
      setActiveDeployedModel(`${finalMetrics.name} (${finalMetrics.version})`);
      alert(`🎉 Model "${finalMetrics.name}" has been deployed to the live AI prediction pipeline!`);
    }
  };

  // Category accuracy chart mock data
  const categoryAccuracy = [
    { cat: 'Water / Drainage', score: 96, color: 'bg-blue-500' },
    { cat: 'Safety Hazards', score: 95, color: 'bg-rose-500' },
    { cat: 'Electricity Issues', score: 92, color: 'bg-amber-500' },
    { cat: 'Waste Management', score: 90, color: 'bg-emerald-500' },
    { cat: 'Road Infrastructure', score: 88, color: 'bg-indigo-500' }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center">
            <Cpu className="mr-3 text-blue-600 animate-pulse" size={32} />
            AI Model Training Studio & Fine-Tuning Dashboard
          </h2>
          <p className="text-slate-500 text-sm mt-1">Interactive Fine-Tuning & Hyperparameter Control Center for Scikit-Learn LM & LLaMA-3 LLM Models</p>
        </div>

        <div className="flex items-center space-x-2 bg-emerald-50 text-emerald-800 px-4 py-2 rounded-xl border border-emerald-200 text-xs font-bold shadow-sm">
          <ShieldCheck size={16} />
          <span>Active Pipeline: {activeDeployedModel}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT COLUMN: HYPERPARAMETER & ARCHITECTURE SETUP */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-800 flex items-center text-sm border-b border-slate-100 pb-3">
            <Sliders size={18} className="mr-2 text-blue-600" />
            1. Select Model Architecture
          </h3>

          <div className="space-y-3">
            <label
              onClick={() => setModelType('lm_scikit')}
              className={`p-4 rounded-xl border cursor-pointer block transition-all ${
                modelType === 'lm_scikit' ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900 flex items-center">
                  <Zap size={14} className="mr-1.5 text-amber-500" /> Local LM (Scikit-Learn TF-IDF)
                </span>
                <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">Fast (CPU)</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 font-medium">Logistic Regression classifier with TF-IDF n-grams. Ultra-fast 12ms inference.</p>
            </label>

            <label
              onClick={() => setModelType('bert_sft')}
              className={`p-4 rounded-xl border cursor-pointer block transition-all ${
                modelType === 'bert_sft' ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900 flex items-center">
                  <Layers size={14} className="mr-1.5 text-indigo-600" /> Multilingual BERT (SFT)
                </span>
                <span className="text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded">Neural Net</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 font-medium">Supervised fine-tuning of `bert-base-multilingual`. Handles Urdu & English syntax.</p>
            </label>

            <label
              onClick={() => setModelType('llama_peft')}
              className={`p-4 rounded-xl border cursor-pointer block transition-all ${
                modelType === 'llama_peft' ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900 flex items-center">
                  <Cpu size={14} className="mr-1.5 text-blue-600" /> Groq LLaMA-3 (PEFT / LoRA)
                </span>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">LLM Adapter</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 font-medium">Fine-tune LLaMA-3-8B LoRA adapter for multi-class civic categorization & 5-line summaries.</p>
            </label>
          </div>

          <h3 className="font-bold text-slate-800 flex items-center text-sm border-b border-slate-100 pt-4 pb-3">
            <Sliders size={18} className="mr-2 text-blue-600" />
            2. Hyperparameter Settings
          </h3>

          <div className="space-y-4 text-xs font-medium text-slate-700">
            <div>
              <label className="block text-slate-500 font-bold mb-1">Training Epochs: {epochs}</label>
              <input
                type="range"
                min="1"
                max="10"
                value={epochs}
                onChange={(e) => setEpochs(e.target.value)}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-500 font-bold mb-1">Learning Rate</label>
                <select
                  value={learningRate}
                  onChange={(e) => setLearningRate(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 bg-white font-semibold outline-none cursor-pointer"
                >
                  <option value="0.001">1e-3 (Fast)</option>
                  <option value="0.0001">1e-4 (Balanced)</option>
                  <option value="0.00005">5e-5 (Fine)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 font-bold mb-1">Batch Size</label>
                <select
                  value={batchSize}
                  onChange={(e) => setBatchSize(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 bg-white font-semibold outline-none cursor-pointer"
                >
                  <option value="8">8 samples</option>
                  <option value="16">16 samples</option>
                  <option value="32">32 samples</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Dataset Size</label>
              <select
                value={datasetSize}
                onChange={(e) => setDatasetSize(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white font-semibold outline-none cursor-pointer"
              >
                <option value="500">500 Civic Complaints</option>
                <option value="800">800 Civic Complaints (Recommended)</option>
                <option value="1500">1,500 Multi-City Complaints</option>
              </select>
            </div>
          </div>

          <button
            onClick={startTraining}
            disabled={isTraining}
            className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            {isTraining ? (
              <>
                <RefreshCw size={18} className="mr-2 animate-spin" /> Training Model...
              </>
            ) : (
              <>
                <Play size={18} className="mr-2 fill-current" /> Start Model Training
              </>
            )}
          </button>
        </div>

        {/* RIGHT COLUMN: TRAINING METRICS & VISUAL GRAPH CHARTS (2 COLS WIDE) */}
        <div className="lg:col-span-2 space-y-6">

          {/* LIVE METRICS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Current Loss</span>
              <span className="text-3xl font-black text-slate-900 font-mono">{currentLoss}</span>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
                <div className="bg-rose-500 h-1.5 transition-all duration-300" style={{ width: `${Math.min(100, (currentLoss / 1.42) * 100)}%` }}></div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Validation Accuracy</span>
              <span className="text-3xl font-black text-emerald-600 font-mono">{(currentAcc * 100).toFixed(1)}%</span>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
                <div className="bg-emerald-500 h-1.5 transition-all duration-300" style={{ width: `${currentAcc * 100}%` }}></div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Overall Progress</span>
              <span className="text-3xl font-black text-blue-600 font-mono">{progressPercent}%</span>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
                <div className="bg-blue-600 h-1.5 transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
              </div>
            </div>
          </div>

          {/* DYNAMIC SVG TRAINING LOSS & ACCURACY GRAPH CHART */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-sm flex items-center">
                <TrendingUp size={18} className="mr-2 text-blue-600" />
                Live Training Loss & Accuracy Curves Graph
              </h3>
              <div className="flex items-center space-x-4 text-xs font-bold">
                <span className="flex items-center text-rose-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 mr-1.5 inline-block"></span> Loss Curve
                </span>
                <span className="flex items-center text-emerald-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5 inline-block"></span> Accuracy Curve
                </span>
              </div>
            </div>

            <div className="relative h-52 w-full pt-4">
              {/* SVG Curve Canvas */}
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150">
                <defs>
                  <linearGradient id="accGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="lossGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid lines */}
                <line x1="0" y1="10" x2="500" y2="10" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="0" y1="90" x2="500" y2="90" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="0" y1="130" x2="500" y2="130" stroke="#f1f5f9" strokeWidth="1" />

                {/* Draw Loss curve */}
                {historyData.length > 1 && (
                  <>
                    <path
                      d={historyData.reduce((acc, curr, idx) => {
                        const x = (idx / (epochs || 5)) * 500;
                        const y = 140 - (curr.loss / 1.42) * 120;
                        return `${acc} ${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }, '')}
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {historyData.map((pt, idx) => {
                      const x = (idx / (epochs || 5)) * 500;
                      const y = 140 - (pt.loss / 1.42) * 120;
                      return <circle key={idx} cx={x} cy={y} r="4" fill="#f43f5e" stroke="#fff" strokeWidth="2" />;
                    })}
                  </>
                )}

                {/* Draw Accuracy curve */}
                {historyData.length > 1 && (
                  <>
                    <path
                      d={historyData.reduce((acc, curr, idx) => {
                        const x = (idx / (epochs || 5)) * 500;
                        const y = 140 - curr.acc * 120;
                        return `${acc} ${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }, '')}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {historyData.map((pt, idx) => {
                      const x = (idx / (epochs || 5)) * 500;
                      const y = 140 - pt.acc * 120;
                      return <circle key={idx} cx={x} cy={y} r="4" fill="#10b981" stroke="#fff" strokeWidth="2" />;
                    })}
                  </>
                )}
              </svg>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold mt-2 pt-2 border-t border-slate-100">
              <span>Epoch 0</span>
              <span>Epoch {Math.round(epochs / 2)}</span>
              <span>Epoch {epochs} (Final)</span>
            </div>
          </div>

          {/* CATEGORY ACCURACY VISUAL BAR CHART */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <h3 className="font-bold text-slate-900 text-sm flex items-center mb-4">
              <BarChart2 size={18} className="mr-2 text-indigo-600" />
              Category Classification Precision & Accuracy Graph
            </h3>

            <div className="space-y-3">
              {categoryAccuracy.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>{item.cat}</span>
                    <span className="font-mono text-slate-900">{item.score}% Accuracy</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`${item.color} h-2.5 rounded-full transition-all duration-700`}
                      style={{ width: `${item.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FINAL METRICS REPORT CARD */}
          {finalMetrics && (
            <div className="bg-gradient-to-r from-emerald-950 to-slate-900 p-6 rounded-2xl text-white shadow-xl border border-emerald-800/60 animate-in zoom-in-95 duration-300">
              <div className="flex items-center justify-between mb-4 border-b border-emerald-800/40 pb-3">
                <div className="flex items-center space-x-2">
                  <Award className="text-emerald-400" size={24} />
                  <h4 className="font-extrabold text-base text-emerald-300">Training Completed Successfully!</h4>
                </div>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-3 py-1 rounded-full font-mono font-bold">
                  {finalMetrics.version}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center my-4">
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Accuracy</span>
                  <span className="text-xl font-black text-emerald-400 font-mono">{finalMetrics.accuracy}</span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">F1-Score</span>
                  <span className="text-xl font-black text-blue-400 font-mono">{finalMetrics.f1Score}</span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Final Loss</span>
                  <span className="text-xl font-black text-amber-400 font-mono">{finalMetrics.loss}</span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Inference Speed</span>
                  <span className="text-xl font-black text-violet-400 font-mono">{finalMetrics.latency}</span>
                </div>
              </div>

              <button
                onClick={handleDeployModel}
                className="w-full mt-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 rounded-xl text-sm transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                🚀 Deploy Trained Model to Production Pipeline
              </button>
            </div>
          )}


        </div>

      </div>
    </div>
  );
}
