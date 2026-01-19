
import React, { useState, useRef } from 'react';
import { AppState, NutritionData } from './types';
import { analyzeFood } from './services/geminiService';
import NutritionForm from './components/NutritionForm';
import ResultDashboard from './components/ResultDashboard';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    manualData: { calories: 0, protein: 0, carbs: 0, fat: 0 },
    searchQuery: '',
    isAnalyzing: false,
    result: null,
    error: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setState(prev => ({
          ...prev,
          image: event.target?.result as string,
          searchQuery: '', // Clear search if image is picked
          error: null
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleManualDataChange = (data: NutritionData) => {
    setState(prev => ({ ...prev, manualData: data, image: null, searchQuery: '' }));
  };

  const handleAnalyze = async () => {
    setState(prev => ({ ...prev, isAnalyzing: true, error: null }));
    try {
      const result = await analyzeFood({
        manualData: state.image || state.searchQuery ? undefined : state.manualData,
        imageUri: state.image || undefined,
        searchQuery: state.searchQuery || undefined
      });
      setState(prev => ({ ...prev, result, isAnalyzing: false }));
      window.scrollTo({ top: 400, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isAnalyzing: false, 
        error: "Failed to analyze food. Please check your inputs or try a clearer image." 
      }));
    }
  };

  const handleReset = () => {
    setState({
      image: null,
      manualData: { calories: 0, protein: 0, carbs: 0, fat: 0 },
      searchQuery: '',
      isAnalyzing: false,
      result: null,
      error: null,
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-lg font-black shadow-lg shadow-emerald-200">
              N
            </div>
            <h1 className="text-lg font-bold text-slate-800">NutriScore <span className="text-emerald-500">AI</span></h1>
          </div>
          <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest hidden md:block">
            Precision Nutrition Engine
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        {/* Intro Section */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            How healthy is your <span className="text-emerald-500">meal?</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg font-medium">
            Get instant scientific scoring for satiety, protein density, and micronutrients.
          </p>
        </div>

        {/* Input Master Card */}
        <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/40 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Search & Photo */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block ml-1">Search Food</label>
                <div className="relative">
                  <input 
                    type="text"
                    value={state.searchQuery}
                    onChange={(e) => setState(prev => ({ ...prev, searchQuery: e.target.value, image: null }))}
                    className="w-full p-4 pl-12 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-slate-700 font-semibold"
                    placeholder="e.g. 'Avocado', 'Big Mac'"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔍</span>
                </div>
              </div>

              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                   <div className="h-px bg-slate-100 flex-grow"></div>
                   <span className="text-[10px] font-bold text-slate-300 uppercase">OR</span>
                   <div className="h-px bg-slate-100 flex-grow"></div>
                </div>
                
                <div 
                  className={`aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center relative overflow-hidden transition-all group cursor-pointer ${state.image ? 'border-emerald-500 bg-emerald-50/10' : 'border-slate-100 hover:border-emerald-300 bg-slate-50/50'}`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {state.image ? (
                    <img src={state.image} alt="Target" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-4">
                      <span className="text-3xl mb-1 block group-hover:scale-110 transition-transform">📸</span>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Snap Nutrition Label</p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileChange}
                  />
                </div>
              </div>
            </div>

            {/* Right: Manual Macros */}
            <div className="lg:col-span-8 lg:border-l lg:border-slate-100 lg:pl-10">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 block ml-1">Manual Macros Entry</label>
              <NutritionForm data={state.manualData} onChange={handleManualDataChange} />
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAnalyze}
                  disabled={state.isAnalyzing}
                  className={`flex-grow py-5 px-8 rounded-2xl font-black text-white transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-xl shadow-emerald-200/50 ${
                    state.isAnalyzing 
                      ? 'bg-slate-300 cursor-not-allowed' 
                      : 'bg-emerald-500 hover:bg-emerald-600'
                  }`}
                >
                  {state.isAnalyzing ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing Bio-impact...
                    </span>
                  ) : "Calculate Health Scores"}
                </button>
                <button 
                  onClick={handleReset}
                  className="px-8 py-5 rounded-2xl font-bold text-slate-400 border border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  Reset
                </button>
              </div>
              
              {state.error && (
                <div className="mt-6 p-4 bg-rose-50 text-rose-700 text-sm font-bold rounded-2xl border border-rose-100 flex items-center gap-3">
                  <span className="text-lg">⚠️</span> {state.error}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Results Display */}
        {state.result ? (
          <ResultDashboard result={state.result} />
        ) : !state.isAnalyzing && (
          <div className="mt-24 text-center opacity-30 grayscale pointer-events-none hidden md:block">
            <p className="text-8xl mb-4">🥗 🧪 📈</p>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em]">Awaiting Data Input</p>
          </div>
        )}
      </main>

      <footer className="mt-32 max-w-6xl mx-auto px-6 py-12 border-t border-slate-100 text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-200 rounded-md flex items-center justify-center text-slate-500 text-[10px] font-black">N</div>
            <span className="text-sm font-bold text-slate-400">NutriScore AI</span>
          </div>
          <p className="text-slate-400 text-xs max-w-lg leading-relaxed font-medium">
            Scores are calculated using proprietary AI models interpreting modern nutritional research 
            including the Satiety Index, Protein-to-Energy (P:E) ratios, and micronutrient density estimates.
            Always seek professional medical advice.
          </p>
          <div className="text-[9px] text-slate-300 font-black uppercase tracking-[0.4em]">
            Precision Nutrition • AI Driven • Science Verified
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
