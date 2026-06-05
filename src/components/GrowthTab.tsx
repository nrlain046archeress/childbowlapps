/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Info, 
  Activity, 
  Ruler, 
  Lock, 
  Plus, 
  Trash2, 
  AlertCircle,
  TrendingUp,
  Clock
} from 'lucide-react';
import { ChildProfile, GrowthEntry, LoggedIntake } from '../types';
import { Language, TRANSLATIONS } from '../translations';

interface GrowthTabProps {
  currentLanguage: Language;
  child: ChildProfile;
  growthHistory: GrowthEntry[];
  intakeLogs: LoggedIntake[];
  isPremium: boolean;
  onUpgradePrompt: () => void;
  onAddGrowthEntry: (entry: Omit<GrowthEntry, 'id'>) => void;
  onAddIntakeLog: (log: Omit<LoggedIntake, 'id' | 'timestamp'>) => void;
  onDeleteIntakeLog: (id: string) => void;
}

export default function GrowthTab({
  currentLanguage,
  child,
  growthHistory,
  intakeLogs,
  isPremium,
  onUpgradePrompt,
  onAddGrowthEntry,
  onAddIntakeLog,
  onDeleteIntakeLog
}: GrowthTabProps) {
  const [showGrowthModal, setShowGrowthModal] = useState(false);
  const [showIntakeModal, setShowIntakeModal] = useState(false);

  const t = TRANSLATIONS[currentLanguage];

  // New Growth Entry form states
  const [weightInput, setWeightInput] = useState('12.5');
  const [heightInput, setHeightInput] = useState('88.2');

  // New Intake Log form states
  const [intakeName, setIntakeName] = useState('');
  const [intakeTime, setIntakeTime] = useState('03:15 PM');
  const [selectedTag, setSelectedTag] = useState(currentLanguage === 'ms' ? 'Serat & Vitamin' : 'Fiber & Vitamins');

  const latestEntry = growthHistory[growthHistory.length - 1] || {
    weight: 12.5,
    height: 88.2,
    bmi: 16.1
  };

  // BMI Interpretation
  const getBmiStatus = (bmi: number) => {
    if (bmi < 15.0) return { text: t.bmiUnderWeight, color: 'text-[#ba1a1a] bg-[#ffdad6]' };
    if (bmi <= 18.5) return { text: t.bmiNormal, color: 'text-[#006e1c] bg-[#4caf50]/20' };
    return { text: t.bmiOverWeight, color: 'text-[#8b5000] bg-[#ffdcbe]' };
  };

  const bmiStatus = getBmiStatus(latestEntry.bmi);

  // Growth logs submission
  const handleGrowthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weightInput);
    const h = parseFloat(heightInput);
    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      alert(currentLanguage === 'ms' ? 'Sila masukkan nilai berat dan tinggi yang sah.' : 'Please enter valid weight and height values.');
      return;
    }
    // BMI = weight(kg) / (height(m))^2
    const heightInMeters = h / 100;
    const bmiVal = parseFloat((w / (heightInMeters * heightInMeters)).toFixed(1));

    const dateOptions = { month: 'short', day: 'numeric' } as const;
    const dateStr = new Date().toLocaleDateString(currentLanguage === 'ms' ? 'ms-MY' : 'en-US', dateOptions);

    onAddGrowthEntry({
      date: dateStr,
      weight: w,
      height: h,
      bmi: bmiVal
    });

    setShowGrowthModal(false);
  };

  // Intake log submission
  const handleIntakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!intakeName.trim()) {
      alert(currentLanguage === 'ms' ? 'Sila nyatakan nama makanan.' : 'Please specify a food name.');
      return;
    }

    // Default mock images depending on Malaysian selections
    let mockImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPqqSsFkbJtelQpI_zCXRZaFSvkyE_7rTH3NWF3rvHLU9MtnlhaXthFmhhsr27NRXJ8aI2oie27ZAcuc3vT_23ySHd4wOWM62rxGP4ARm3wE_KpJrHRq8xsiqHjOKIeCaLDWbifKpIeTmjzOIW9FmaP4emmEd25nO0C0yVNYswY8unaHs7FnYhxwBdVML-fGzk4nuBjJP8G2loggCbopIZNKhvalR0vXQ66M7m0K5gGSaIZ40rwKmR4rtGTtxLCxl22bft4N10Rf-k';
    const nameLower = intakeName.toLowerCase();
    if (nameLower.includes('lemak') || nameLower.includes('nasi') || nameLower.includes('rice')) {
      mockImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGLwAEN9Jera08EH04B27ND0G7af-t67nAlGEKbUVfkTzTRTA6dCh-0rupRsZqX40TqlgJQYxGi14NmCXNnVkAqtOUEkFNWKf7cRV-09QSA6yvKHahRSSIHnH_CAPIi4bH_9R2oapzZGXKZjVbJsFYR7mUCh6HMBeRGfHgLZbiG5B9aAEhCCBY_ACkHcnu6l3hlV677Gaeqz_0xRySA3al_E-il6qDwyIS5ozURYxEm5Sn8NaWmMXbM_uAEKR9m5bb17MMd0s3SJ6H';
    } else if (nameLower.includes('betik') || nameLower.includes('papaya') || nameLower.includes('pear') || nameLower.includes('buah') || nameLower.includes('banana') || nameLower.includes('pisang')) {
      mockImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPqqSsFkbJtelQpI_zCXRZaFSvkyE_7rTH3NWF3rvHLU9MtnlhaXthFmhhsr27NRXJ8aI2oie27ZAcuc3vT_23ySHd4wOWM62rxGP4ARm3wE_KpJrHRq8xsiqHjOKIeCaLDWbifKpIeTmjzOIW9FmaP4emmEd25nO0C0yVNYswY8unaHs7FnYhxwBdVML-fGzk4nuBjJP8G2loggCbopIZNKhvalR0vXQ66M7m0K5gGSaIZ40rwKmR4rtGTtxLCxl22bft4N10Rf-k';
    }

    onAddIntakeLog({
      name: intakeName.trim(),
      time: intakeTime,
      tags: [selectedTag],
      imgUrl: mockImg
    });

    setIntakeName('');
    setShowIntakeModal(false);
  };

  // Helper for SVG coordinate drawing
  const svgWidth = 320;
  const svgHeight = 120;
  const padding = 20;

  // Render responsive coordinates line path
  const generateSvgPoints = () => {
    if (growthHistory.length < 2) return '';
    const weights = growthHistory.map(g => g.weight);
    const minW = Math.min(...weights) - 0.5;
    const maxW = Math.max(...weights) + 0.5;
    const deltaW = maxW - minW || 1;

    return growthHistory.map((g, i) => {
      const x = padding + (i / (growthHistory.length - 1)) * (svgWidth - padding * 2);
      const y = svgHeight - padding - ((g.weight - minW) / deltaW) * (svgHeight - padding * 2);
      return `${x},${y}`;
    }).join(' ');
  };

  const pointsPathString = generateSvgPoints();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Welcome Hero / Last updated indicator */}
      <section className="mb-4">
        <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-[#1b1c1c] tracking-tight">
          {t.growthTitle.replace('{name}', child.name)}
        </h2>
        <p className="text-xs sm:text-sm text-[#3f4a3c] font-medium flex items-center gap-1.5 mt-1">
          <Clock className="w-3.5 h-3.5 text-[#006e1c]" />
          <span>{t.lastUpdated.replace('{time}', '8:30 AM')}</span>
        </p>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 gap-4">
        
        {/* BMI Status Card */}
        <div className="col-span-2 sm:col-span-1 bg-white rounded-2xl p-5 shadow-sm border border-[#becab9]/30 flex flex-col justify-between h-48 select-none">
          <div className="space-y-2">
            <div className="flex justify-between items-start mb-2">
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-headline uppercase ${bmiStatus.color}`}>
                {bmiStatus.text}
              </span>
              <Info className="w-4 h-4 text-[#006e1c] hover:opacity-80 cursor-pointer" />
            </div>
            
            <div className="flex items-baseline gap-1">
              <span className="font-headline text-3xl font-black text-[#006e1c]">
                {latestEntry.bmi}
              </span>
              <span className="text-xs text-[#3f4a3c] font-black uppercase">kg/m²</span>
            </div>
            <p className="text-[10px] text-[#3f4a3c] font-extrabold uppercase tracking-wide">{t.bmiText}</p>
          </div>

          <div className="space-y-1.5 mt-4">
            <div className="h-2 w-full bg-[#eae8e7] rounded-full overflow-hidden relative">
              <div 
                className="h-full bg-[#006e1c] rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, Math.max(10, ((latestEntry.bmi - 12) / 10) * 100))}%` }}
              />
            </div>
            <div className="flex justify-between text-[8px] font-extrabold uppercase text-[#3f4a3c]/70 font-headline">
              <span>{t.bmiStatusKurang}</span>
              <span>{t.bmiStatusNormal}</span>
              <span>{t.bmiStatusLebih}</span>
            </div>
          </div>
        </div>

        {/* Height and Weight stacking */}
        <div className="col-span-2 sm:col-span-1 flex flex-col gap-4">
          {/* Weight details bento */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#becab9]/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#ffb870]/20 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5 text-[#8b5000]" />
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#3f4a3c]">{t.dimWeight}</p>
                <div className="flex items-baseline gap-0.5">
                  <span className="font-headline text-xl sm:text-2xl font-black text-[#1b1c1c]">
                    {latestEntry.weight}
                  </span>
                  <span className="text-xs font-bold text-[#1b1c1c]">kg</span>
                </div>
              </div>
            </div>

            <div className="text-right text-[#006e1c] text-xs font-bold font-headline flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+2%</span>
            </div>
          </div>

          {/* Height details bento */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#becab9]/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#78dc77]/20 flex items-center justify-center shrink-0">
                <Ruler className="w-5 h-5 text-[#006e1c]" />
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#3f4a3c]">{t.dimHeight}</p>
                <div className="flex items-baseline gap-0.5">
                  <span className="font-headline text-xl sm:text-2xl font-black text-[#1b1c1c]">
                    {latestEntry.height}
                  </span>
                  <span className="text-xs font-bold text-[#1b1c1c]">cm</span>
                </div>
              </div>
            </div>

            <div className="text-right text-[#006e1c] text-xs font-bold font-headline flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+0.5%</span>
            </div>
          </div>
        </div>

        {/* Growth Curves (Locked / Unlocked Analytics Section) */}
        <div className="col-span-2 relative overflow-hidden rounded-2xl bg-white border border-[#becab9]/30 p-5 shadow-sm h-64 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2 z-10">
            <div>
              <h3 className="font-headline text-xs sm:text-sm font-black text-[#1b1c1c]">{t.trendTitle}</h3>
              <p className="text-[10px] text-[#3f4a3c] font-semibold leading-normal">{t.trendSubtitle}</p>
            </div>
            <div className="flex gap-1.5">
              <span className="px-2 py-0.5 bg-[#eae8e7] text-[#3f4a3c] rounded text-[9px] font-bold">{t.filterMonth}</span>
              <span className="px-2 py-0.5 bg-[#eae8e7] text-[#3f4a3c] rounded text-[9px] font-bold">{t.filterAll}</span>
            </div>
          </div>

          {/* Core chart workspace */}
          <div className={`absolute inset-0 top-16 px-5 pb-5 pointer-events-none flex items-end ${!isPremium ? 'blur-[5px]' : ''}`}>
            <div className="w-full h-36 relative border-l border-b border-[#becab9]/30 flex items-end">
              
              {/* Working custom SVG Line Plot */}
              {isPremium && pointsPathString ? (
                <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${svgWidth} ${svgHeight}`} preserveAspectRatio="none">
                  {/* Subtle Grid horizontal helper lines */}
                  <line x1="0" y1="30" x2={svgWidth} y2="30" stroke="#fbf9f8" strokeWidth="2" strokeDasharray="3 3" />
                  <line x1="0" y1="60" x2={svgWidth} y2="60" stroke="#fbf9f8" strokeWidth="2" strokeDasharray="3 3" />
                  <line x1="0" y1="90" x2={svgWidth} y2="90" stroke="#fbf9f8" strokeWidth="2" strokeDasharray="3 3" />
                  
                  {/* Smooth curve gradient line */}
                  <polyline
                    fill="none"
                    stroke="#006e1c"
                    strokeWidth="3.5"
                    points={pointsPathString}
                  />

                  {/* Draw circular plot dots */}
                  {growthHistory.map((g, i) => {
                    const MathMin = Math.min(...growthHistory.map(entry => entry.weight)) - 0.5;
                    const MathMax = Math.max(...growthHistory.map(entry => entry.weight)) + 0.5;
                    const delta = MathMax - MathMin || 1;
                    const x = padding + (i / (growthHistory.length - 1)) * (svgWidth - padding * 2);
                    const y = svgHeight - padding - ((g.weight - MathMin) / delta) * (svgHeight - padding * 2);
                    return (
                      <g key={g.id}>
                        <circle cx={x} cy={y} r="6" fill="#ffffff" stroke="#ff9800" strokeWidth="2.5" />
                        <circle cx={x} cy={y} r="3" fill="#006e1c" />
                      </g>
                    );
                  })}
                </svg>
              ) : (
                /* Static Grid bars background placeholder */
                <div className="w-full h-full flex items-end gap-3 px-2 pt-8">
                  <div className="flex-1 bg-[#006e1c]/10 rounded-t h-[40%]" />
                  <div className="flex-1 bg-[#006e1c]/10 rounded-t h-[45%]" />
                  <div className="flex-1 bg-[#006e1c]/10 rounded-t h-[55%]" />
                  <div className="flex-1 bg-[#006e1c]/10 rounded-t h-[60%]" />
                  <div className="flex-1 bg-[#006e1c]/10 rounded-t h-[75%]" />
                  <div className="flex-1 bg-[#006e1c]/15 rounded-t h-[80%]" />
                </div>
              )}
            </div>
          </div>

          {/* Premium Lock overlay */}
          {!isPremium && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-white/70 backdrop-blur-[6px] z-10 transition-all">
              <div className="w-12 h-12 bg-[#ff9800] rounded-full flex items-center justify-center mb-3 text-white shadow-md">
                <Lock className="w-5 h-5 text-white stroke-[2.5px]" />
              </div>
              <h4 className="font-headline text-base font-bold text-[#1b1c1c] mb-1">
                {t.lockedTitle}
              </h4>
              <p className="text-[11px] text-[#3f4a3c] max-w-xs mb-3.5 leading-normal font-semibold">
                {t.lockedDesc}
              </p>
              <button 
                onClick={onUpgradePrompt}
                className="px-6 py-2 bg-[#006e1c] text-white font-bold font-headline text-xs rounded-full shadow-md hover:bg-[#005313] transition-all cursor-pointer active-press"
              >
                {t.upgradeBtn}
              </button>
            </div>
          )}

          {/* Unlocked measurement log action button */}
          {isPremium && (
            <button 
              onClick={() => setShowGrowthModal(true)}
              className="mt-auto ml-auto px-4 py-2 bg-[#006e1c] hover:bg-[#005313] text-white font-black font-headline text-xs rounded-full cursor-pointer shadow-md flex items-center gap-1 active-press z-10"
            >
              <Plus className="w-3.5 h-3.5" /> {t.newMeasurementBtn}
            </button>
          )}
        </div>
      </div>

      {/* Daily Intake Log Module */}
      <section className="bg-white rounded-2xl p-5 border border-[#becab9]/30 shadow-sm text-left">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h3 className="font-headline text-sm sm:text-base font-black text-[#1b1c1c]">{t.dietIntakeTitle}</h3>
            <p className="text-xs text-[#3f4a3c] font-semibold leading-tight mt-0.5">{t.dietIntakeSubtitle}</p>
          </div>
          
          <button 
            onClick={() => setShowIntakeModal(true)}
            className="px-3.5 py-1.5 border-2 border-[#8b5000] text-[#8b5000] hover:bg-[#8b5000]/5 font-black font-headline text-xs rounded-full cursor-pointer flex items-center gap-1 active-press"
          >
            <Plus className="w-3.5 h-3.5" /> {t.recordSnackBtn}
          </button>
        </div>

        {/* Intake log list */}
        <div className="space-y-3">
          {intakeLogs.map((log) => {
            // Translate logged names if they match seeds
            let nameTranslated = log.name;
            if (currentLanguage === 'en') {
              nameTranslated = log.name.replace('Betik Potong Segar', 'Fresh Papaya Spears')
                                         .replace('Apam Balik Madu', 'Soft Honey Peanut Pancake')
                                         .replace('Susu Formula Halal', 'Organic Milk formula');
            }

            return (
              <div 
                key={log.id}
                className="bg-[#fbf9f8] p-3.5 rounded-xl border border-[#becab9]/20 flex items-center gap-4 hover:shadow-sm transition-all text-left"
              >
                {/* Thumbnail */}
                <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#f5f3f3] border border-[#f0eded]">
                  <img 
                    src={log.imgUrl} 
                    alt={nameTranslated}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Title & Metadata details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-headline text-xs sm:text-sm font-extrabold text-[#1b1c1c] truncate pr-1">
                      {nameTranslated}
                    </h4>
                    <span className="text-[10px] text-[#3f4a3c] font-black uppercase">
                      {log.time}
                    </span>
                  </div>

                  <div className="flex gap-1.5 mt-1.5">
                    {log.tags.map(tag => {
                      const tagTranslated = currentLanguage === 'ms' ? tag : (tag === 'Serat & Vitamin' ? 'Fiber & Vitamins' : tag === 'Protein Khas' ? 'High Protein' : tag === 'Kalsium Imun' ? 'High Calcium' : tag);
                      return (
                        <span 
                          key={tag}
                          className="px-2.5 py-0.5 bg-[#4caf50]/15 text-[#006e1c] rounded-full text-[9px] font-bold tracking-wide font-headline"
                        >
                          {tagTranslated}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Delete logged intake entry */}
                <button 
                  onClick={() => onDeleteIntakeLog(log.id)}
                  className="text-[#6f7a6b] hover:text-[#ba1a1a] p-1.5 rounded-full transition-colors active-press cursor-pointer"
                  title="Padam"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}

          {intakeLogs.length === 0 && (
            <div className="text-center py-8 text-[#3f4a3c] space-y-1.5 bg-[#fbf9f8] rounded-xl border border-dashed border-[#becab9]/30">
              <AlertCircle className="w-8 h-8 mx-auto opacity-40 text-[#6f7a6b]" />
              <p className="text-xs font-bold">{t.noSnacks}</p>
              <p className="text-[10px] opacity-85 font-medium">{t.clickToRecord}</p>
            </div>
          )}
        </div>
      </section>

      {/* AI Health Upsell Banner */}
      <div className="bg-[#303030] rounded-2xl p-5 text-[#f2f0f0] flex flex-col md:flex-row items-center justify-between gap-5 select-none text-left">
        <div className="space-y-1.5 text-center md:text-left">
          <h3 className="font-headline text-base sm:text-lg font-black text-white">{t.upsellHeroTitle}</h3>
          <p className="text-xs text-[#eae8e7] leading-relaxed max-w-md opacity-95 font-medium">
            {t.upsellHeroDesc}
          </p>
        </div>
        <button 
          onClick={onUpgradePrompt}
          className="whitespace-nowrap px-5.5 py-3 bg-[#ff9800] text-black font-extrabold text-xs rounded-full shadow-lg hover:brightness-110 transition-all cursor-pointer active-press font-headline"
        >
          {t.tryFreeBtn}
        </button>
      </div>

      {/* MODAL 1: Recording height/weight */}
      {showGrowthModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/60 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full border border-[#f0eded] shadow-2xl space-y-4 animate-in zoom-in-95 duration-150 text-left">
            <div className="flex items-center gap-2 border-b pb-3 border-[#f0eded]">
              <Activity className="w-5 h-5 text-[#006e1c]" />
              <h3 className="font-headline text-sm sm:text-base font-extrabold text-[#1b1c1c]">{t.addMeasTitle}</h3>
            </div>

            <form onSubmit={handleGrowthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#3f4a3c] mb-1.5 uppercase tracking-wider">{t.dimWeight} (kg)</label>
                <input 
                  type="number" 
                  step="0.05"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  className="w-full h-11 px-3 border border-[#becab9]/40 bg-[#fbf9f8] rounded-xl text-sm focus:border-[#006e1c]" 
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3f4a3c] mb-1.5 uppercase tracking-wider">{t.dimHeight} (cm)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                  className="w-full h-11 px-3 border border-[#becab9]/40 bg-[#fbf9f8] rounded-xl text-sm focus:border-[#006e1c]" 
                  required
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowGrowthModal(false)}
                  className="flex-1 h-11 border border-[#becab9]/40 rounded-full text-xs font-bold font-headline transition-colors hover:bg-gray-100"
                >
                  {t.cancel}
                </button>
                <button 
                  type="submit"
                  className="flex-1 h-11 bg-[#006e1c] text-white rounded-full text-xs font-bold font-headline hover:bg-[#005313] transition-colors"
                >
                  {t.saveMeasBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Recording custom snack intake */}
      {showIntakeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/60 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full border border-[#f0eded] shadow-2xl space-y-4 animate-in zoom-in-95 duration-150 text-left">
            <div className="flex items-center gap-2 border-b pb-3 border-[#f0eded]">
              <Clock className="w-5 h-5 text-[#8b5000]" />
              <h3 className="font-headline text-sm sm:text-base font-extrabold text-[#1b1c1c]">{t.recordSnackBtn}</h3>
            </div>

            <form onSubmit={handleIntakeSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#3f4a3c] mb-1.5 uppercase tracking-wider">{t.snackNameLabel}</label>
                <input 
                  type="text" 
                  placeholder={t.snackNamePlaceholder}
                  value={intakeName}
                  onChange={(e) => setIntakeName(e.target.value)}
                  className="w-full h-11 px-3 border border-[#becab9]/40 bg-[#fbf9f8] rounded-xl text-sm focus:border-[#006e1c]" 
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#3f4a3c] mb-1.5 uppercase tracking-wider">{t.snackTime}</label>
                  <input 
                    type="text" 
                    value={intakeTime}
                    onChange={(e) => setIntakeTime(e.target.value)}
                    className="w-full h-11 px-3 border border-[#becab9]/40 bg-[#fbf9f8] rounded-xl text-sm focus:border-[#006e1c]" 
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3f4a3c] mb-1.5 uppercase tracking-wider">{t.snackNutrient}</label>
                  <select 
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    className="w-full h-11 px-2 border border-[#becab9]/40 bg-[#fbf9f8] rounded-xl text-xs focus:border-[#006e1c] font-semibold"
                  >
                    <option value="Vitamin C">Vitamin C</option>
                    <option value="Protein Khas">Protein Khas / Protein</option>
                    <option value="Kalsium Imun">Kalsium Imun / Calcium</option>
                    <option value="Serat & Vitamin">Serat & Vitamin / Fiber</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowIntakeModal(false)}
                  className="flex-1 h-11 border border-[#becab9]/40 rounded-full text-xs font-bold font-headline transition-colors hover:bg-gray-100"
                >
                  {t.cancel}
                </button>
                <button 
                  type="submit"
                  className="flex-1 h-11 bg-[#006e1c] text-white rounded-full text-xs font-bold font-headline hover:bg-[#005313] transition-colors"
                >
                  {currentLanguage === 'ms' ? 'Hantar Log' : 'Save Log'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
