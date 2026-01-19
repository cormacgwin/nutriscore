
import React from 'react';
import { HealthScoreResult } from '../types';

interface ResultDashboardProps {
  result: HealthScoreResult;
}

const ProgressBar: React.FC<{ label: string; score: number | null; barColor: string; textColor: string; icon?: string; compact?: boolean }> = ({ label, score, barColor, textColor, icon, compact }) => {
  const isUnknown = score === null || score === undefined;
  
  return (
    <div className={compact ? "space-y-1" : "space-y-3"}>
      <div className="flex justify-between items-end px-1">
        <span className={`${compact ? 'text-[9px]' : 'text-[11px]'} font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2`}>
          {icon && <span className="text-lg leading-none">{icon}</span>} {label}
        </span>
        <span className={`${compact ? 'text-[9px]' : 'text-sm'} font-black ${isUnknown ? 'text-slate-300' : textColor}`}>
          {isUnknown ? 'UNKNOWN' : `${score}%`}
        </span>
      </div>
      <div className={`${compact ? 'h-1.5' : 'h-3.5'} w-full bg-slate-100 rounded-full overflow-hidden shadow-inner`}>
        {!isUnknown ? (
          <div 
            className={`h-full transition-all duration-1000 ease-out shadow-sm ${barColor}`}
            style={{ width: `${score}%` }}
          />
        ) : (
          <div className="h-full w-full bg-slate-50 border border-slate-100/50 rounded-full" />
        )}
      </div>
    </div>
  );
};

const ResultDashboard: React.FC<ResultDashboardProps> = ({ result }) => {
  const getScoreStyle = (score: number) => {
    if (score >= 80) return { text: 'text-emerald-500', border: 'border-emerald-500/20', bg: 'bg-emerald-50/30', label: 'bg-emerald-100 text-emerald-700' };
    if (score >= 50) return { text: 'text-amber-500', border: 'border-amber-500/20', bg: 'bg-amber-50/30', label: 'bg-amber-100 text-amber-700' };
    return { text: 'text-rose-500', border: 'border-rose-500/20', bg: 'bg-rose-50/30', label: 'bg-rose-100 text-rose-700' };
  };

  const style = getScoreStyle(result.overallScore);

  return (
    <div className="mt-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
      <div className="bg-white rounded-[4rem] p-10 md:p-20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.06)] border border-slate-100">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row gap-20 items-center lg:items-start mb-20">
          <div className="flex flex-col items-center">
             <div className={`relative w-56 h-56 rounded-full flex items-center justify-center border-[16px] ${style.border} ${style.bg} mb-8 shadow-2xl transition-transform hover:scale-105 duration-500 cursor-default`}>
                <div className="flex flex-col items-center">
                   <span className={`text-7xl font-black ${style.text}`}>{result.overallScore}</span>
                   <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mt-2">Health Grade</span>
                </div>
             </div>
             {result.category && (
               <div className={`px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-widest ${style.label} shadow-sm`}>
                 {result.category}
               </div>
             )}
          </div>
          
          <div className="flex-grow text-center lg:text-left">
            <h2 className="text-6xl font-black text-slate-900 tracking-tighter mb-8">
              {result.foodName || 'Analysis Result'}
            </h2>
            <p className="text-slate-500 text-xl leading-relaxed font-medium max-w-3xl">
              {result.summary}
            </p>
            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-3">
              {result.citations.slice(0, 3).map((cite, i) => (
                <span key={i} className="text-[10px] font-bold text-slate-300 border border-slate-100 px-4 py-2 rounded-xl uppercase tracking-widest">
                  Ref: {cite}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Professional Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-emerald-50/30 border border-emerald-100 rounded-[3rem] overflow-hidden hover:shadow-2xl hover:shadow-emerald-100/50 transition-all duration-700">
            <div className="bg-emerald-500 px-10 py-7 flex justify-between items-center">
               <div className="flex items-center gap-4">
                 <span className="text-3xl">🛡️</span>
                 <h3 className="text-lg font-black text-white uppercase tracking-[0.2em]">Nutritional Merits</h3>
               </div>
            </div>
            <div className="p-12">
               <ul className="space-y-6">
                 {result.pros.map((pro, i) => (
                   <li key={i} className="flex gap-6 items-start text-emerald-900/80 font-bold text-lg leading-snug">
                     <span className="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 text-xs flex-shrink-0 shadow-sm">✓</span>
                     {pro}
                   </li>
                 ))}
               </ul>
            </div>
          </div>

          <div className="bg-rose-50/30 border border-rose-100 rounded-[3rem] overflow-hidden hover:shadow-2xl hover:shadow-rose-100/50 transition-all duration-700">
            <div className="bg-rose-500 px-10 py-7 flex justify-between items-center">
               <div className="flex items-center gap-4">
                 <span className="text-3xl">⚖️</span>
                 <h3 className="text-lg font-black text-white uppercase tracking-[0.2em]">Dietary Limitations</h3>
               </div>
            </div>
            <div className="p-12">
               <ul className="space-y-6">
                 {result.cons.map((con, i) => (
                   <li key={i} className="flex gap-6 items-start text-rose-900/80 font-bold text-lg leading-snug">
                     <span className="w-8 h-8 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600 text-xs flex-shrink-0 shadow-sm">!</span>
                     {con}
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>

        {/* Extended Metrics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 border-t border-slate-50 pt-20">
          <div className="lg:col-span-12 space-y-16">
            
            <section>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
                <span className="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.4)]"></span>
                Primary Health Indices
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-12">
                <ProgressBar label="Satiety (Fullness)" score={result.satietyScore} barColor="bg-blue-500" textColor="text-blue-500" icon="🍽️" />
                <ProgressBar label="Protein Efficiency" score={result.proteinScore} barColor="bg-indigo-600" textColor="text-indigo-600" icon="💪" />
                <ProgressBar label="Dietary Fiber" score={result.fiberScore} barColor="bg-sky-400" textColor="text-sky-500" icon="🌾" />
                <ProgressBar label="Micronutrient Bioavailability" score={result.micronutrientScore} barColor="bg-emerald-500" textColor="text-emerald-500" icon="🥦" />
              </div>
            </section>

            <section className="pt-12 border-t border-slate-50">
               <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
                 <span className="w-3 h-3 bg-amber-400 rounded-full shadow-[0_0_12px_rgba(251,191,36,0.4)]"></span>
                 Exhaustive Micronutrient Breakdown
               </h3>
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-10">
                 {result.vitamins.map((v, i) => (
                   <ProgressBar key={i} label={v.name} score={v.score} barColor="bg-amber-400" textColor="text-amber-700" compact />
                 ))}
               </div>
               <p className="mt-12 text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center">
                 Scores are based on 100g serving size relative to daily recommended intake.
               </p>
            </section>
          </div>
        </div>

        {/* Scientific Context Footer */}
        <div className="mt-20 bg-slate-50/50 rounded-[3rem] p-12 border border-slate-100 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-grow">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-6">Scientific Context</h3>
            <p className="text-[15px] text-slate-600 leading-relaxed italic font-medium">
              "{result.scientificBacking}"
            </p>
          </div>
          <div className="flex flex-col items-center min-w-[200px]">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 mb-4">
               <span className="text-3xl">🧬</span>
             </div>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verified Logic</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResultDashboard;
