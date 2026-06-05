/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Baby, 
  Sparkles, 
  Info,
  Apple,
  UtensilsCrossed,
  Soup,
  PlusSquare
} from 'lucide-react';
import { ChildProfile } from '../types';
import { AGE_GROUPS, PREFERENCE_OPTIONS, ALLERGY_OPTIONS } from '../data';
import { Language, TRANSLATIONS } from '../translations';

interface OnboardingProps {
  currentLanguage: Language;
  onComplete: (profile: Omit<ChildProfile, 'id' | 'createdAt'>) => void;
  onExit?: () => void;
}

export default function Onboarding({ currentLanguage, onComplete, onExit }: OnboardingProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState('');
  const [ageGroup, setAgeGroup] = useState<'0-1' | '2-3' | '4-5'>('2-3');
  const [selectedPrefs, setSelectedPrefs] = useState<string[]>([]);
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [otherAllergies, setOtherAllergies] = useState('');

  const t = TRANSLATIONS[currentLanguage];

  const handleNext = () => {
    if (step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    } else {
      if (!name.trim()) {
        alert(t.fillNameAlert);
        setStep(1);
        return;
      }
      onComplete({
        name: name.trim(),
        ageGroup,
        preferences: selectedPrefs,
        allergies: selectedAllergies,
        otherAllergies: otherAllergies.trim(),
      });
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  };

  const togglePreference = (id: string) => {
    setSelectedPrefs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAllergy = (id: string) => {
    setSelectedAllergies((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getPrefIcon = (iconName: string) => {
    switch (iconName) {
      case 'Soup':
        return <Soup className="w-8 h-8 text-[#8b5000]" />;
      case 'Apple':
        return <Apple className="w-8 h-8 text-[#8b5000]" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-8 h-8 text-[#8b5000]" />;
      default:
        return <PlusSquare className="w-8 h-8 text-[#8b5000]" />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fbf9f8]">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-[#fbf9f8] border-b border-[#f0eded] shadow-sm">
        <div className="flex items-center gap-2">
          <Baby className="w-6 h-6 text-[#006e1c]" />
          <h1 className="font-headline text-lg sm:text-2xl font-bold text-[#006e1c] tracking-tight">ChildBowl</h1>
        </div>
        {onExit && (
          <button 
            onClick={onExit}
            className="text-xs font-bold text-[#3f4a3c] hover:bg-[#f5f3f3] px-3.5 py-2 rounded-full transition-colors active-press cursor-pointer"
          >
            {currentLanguage === 'ms' ? 'Batal & Keluar' : 'Cancel & Exit'}
          </button>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-grow pt-24 pb-32 px-5 max-w-xl mx-auto w-full flex flex-col justify-between">
        
        {/* Progress Bar & Current Step Title */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="font-headline text-xs font-bold text-[#006e1c]">
              {t.stepOf.replace('{step}', String(step))}
            </span>
            <span className="text-xs text-[#3f4a3c] font-black font-headline uppercase tracking-wider">
              {step === 1 ? t.stepInfo : step === 2 ? t.stepTaste : t.stepSafety}
            </span>
          </div>
          <div className="h-2 w-full bg-[#e4e2e1] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#006e1c] rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Contents */}
        <div className="flex-grow">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-headline text-xl sm:text-2xl font-black text-[#1b1c1c] mb-2 leading-tight">
                  {t.onboardingTitle}
                </h2>
                <p className="text-[#3f4a3c] text-xs sm:text-sm font-medium">
                  {t.namePrompt}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#1b1c1c] uppercase tracking-wider mb-2">{t.nameLabel}</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full h-12 px-4 rounded-xl border-2 border-[#becab9]/40 bg-white text-[#1b1c1c] text-base focus:border-[#006e1c] focus:outline-none focus:ring-1 focus:ring-[#006e1c] transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#1b1c1c] uppercase tracking-wider mb-2">{t.ageGroupLabel}</label>
                  <div className="grid grid-cols-3 gap-3">
                    {AGE_GROUPS.map((group) => {
                      const isSelected = ageGroup === group.value;
                      const ageDesc = group.value === '0-1' ? t.age01desc : group.value === '2-3' ? t.age23desc : t.age45desc;
                      return (
                        <button
                          key={group.value}
                          type="button"
                          onClick={() => setAgeGroup(group.value as '0-1' | '2-3' | '4-5')}
                          className={`p-3.5 rounded-xl border-2 transition-all flex flex-col items-center justify-center cursor-pointer active-press ${
                            isSelected 
                              ? 'border-[#006e1c] bg-[#4caf50]/10 text-[#006e1c]' 
                              : 'border-[#becab9]/40 bg-white text-[#3f4a3c] hover:border-[#4caf50]'
                          }`}
                        >
                          <span className="font-headline text-base font-black">{group.label}</span>
                          <span className="text-[8px] uppercase tracking-wider font-extrabold text-center block leading-tight mt-1 opacity-90">{ageDesc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Aesthetic Cozy Nursery Image */}
                <div className="relative h-40 rounded-2xl overflow-hidden shadow-sm mt-6 group select-none">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUk6ykxAGPz5K9QBcvmcvokxLi-QL4hrWyScgRh6NH2bgXCbgp6QDGuIqU-76wbkhspmJMJcZ7SvV99J6Eqm7Losgy61U4jL7Ud349yvy9nv52UbDod3ha8XxX8sxLKgZ3tJB9roGc_Afzo7B1N7ApJGywVnTc67w-tJC3BdzQAuZbyN7naYkcT-IT0pLTczPTAgyK2Mt_3JAfpUKTmaSi_qDPw-K3fXp9NnRjfhdEovQARbWkFJ3yeDzfVajYUAuC49TZe9Hm1FKV" 
                    alt="Malaysian Cozy Crib Nursery"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
                  <p className="absolute bottom-3 left-3 text-white text-xs font-semibold tracking-wide flex items-center gap-1.5 font-headline pr-3">
                    <Sparkles className="w-3.5 h-3.5 text-[#ff9800]" />
                    {t.nurseryBanner}
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h2 className="font-headline text-xl sm:text-2xl font-black text-[#1b1c1c] mb-2 leading-tight">
                  {t.favTitle}
                </h2>
                <p className="text-[#3f4a3c] text-xs sm:text-sm font-medium">
                  {t.favDesc}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {PREFERENCE_OPTIONS.map((pref) => {
                  const isSelected = selectedPrefs.includes(pref.id);
                  const prefLabelTranslated = currentLanguage === 'ms' ? pref.label : (pref.id === 'porridge' ? 'Baby Purees' : pref.id === 'rice_dishes' ? 'Rice Dishes' : pref.id === 'tropical_fruits' ? 'Tropical Fruits' : 'Soft Noodles');
                  const prefDescTranslated = currentLanguage === 'ms' ? pref.desc : (pref.id === 'porridge' ? 'Sweet potato, pureed papaya' : pref.id === 'rice_dishes' ? 'Mild chicken rice, porridge' : pref.id === 'tropical_fruits' ? 'Emas bananas, mango slices' : 'Fine soupy vermicelli noodle');
                  return (
                    <button
                      key={pref.id}
                      type="button"
                      onClick={() => togglePreference(pref.id)}
                      className={`flex flex-col p-4 rounded-xl border-2 text-left transition-all justify-between h-36 group active-press cursor-pointer relative overflow-hidden ${
                        isSelected 
                          ? 'border-[#006e1c] bg-[#4caf50]/5' 
                          : 'border-[#becab9]/40 bg-white text-[#1b1c1c] hover:border-[#4caf50]/50'
                      }`}
                    >
                      <div className="mb-2 shrink-0">
                        {getPrefIcon(pref.icon)}
                      </div>
                      <div>
                        <span className="font-headline font-bold text-xs block text-[#1b1c1c] group-hover:text-[#006e1c] transition-colors">{prefLabelTranslated}</span>
                        <span className="text-[10px] text-[#3f4a3c] leading-snug block mt-0.5 font-medium">{prefDescTranslated}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-[#ffdcbe]/20 border border-[#ffb870]/25 flex gap-3 items-start">
                <Info className="w-4 h-4 text-[#8b5000] shrink-0 mt-0.5" />
                <p className="text-[11px] text-[#8b5000] leading-relaxed font-semibold">
                  {t.halalTip}
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h2 className="font-headline text-xl sm:text-2xl font-black text-[#1b1c1c] mb-1.5 leading-tight">
                  {t.safetyTitle}
                </h2>
                <p className="text-[#3f4a3c] text-xs sm:text-sm font-medium">
                  {t.safetyDesc}
                </p>
              </div>

              <div className="space-y-3">
                {ALLERGY_OPTIONS.map((allergy) => {
                  const isSelected = selectedAllergies.includes(allergy.id);
                  const allergyLabelTranslated = currentLanguage === 'ms' ? allergy.label : (allergy.id === 'dairy' ? 'Cow’s Milk & Dairy' : allergy.id === 'nuts' ? 'Peanuts & Tree Nuts' : allergy.id === 'seafood' ? 'Shellfish & Seafood' : 'Egg Whites/Yolks');
                  const allergyDescTranslated = currentLanguage === 'ms' ? allergy.desc : (allergy.id === 'dairy' ? 'Causes colic, skin rashes' : allergy.id === 'nuts' ? 'Severe immune responses' : allergy.id === 'seafood' ? 'Swelling, digestive pain' : 'Hives or immediate skin eczema');
                  return (
                    <label
                      key={allergy.id}
                      className={`flex items-center p-3.5 bg-white border-2 rounded-xl cursor-pointer hover:bg-[#f5f3f3] transition-colors select-none ${
                        isSelected ? 'border-[#ba1a1a] bg-[#ffdad6]/20' : 'border-[#becab9]/40'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleAllergy(allergy.id)}
                        className="w-4 h-4 rounded text-[#ba1a1a] focus:ring-[#ba1a1a] border-gray-300 mr-3.5 cursor-pointer text-xs"
                      />
                      <div className="flex flex-col">
                        <span className="font-headline text-xs font-black text-[#1b1c1c]">
                          {allergyLabelTranslated}
                        </span>
                        <span className="text-[10px] text-[#3f4a3c] font-medium leading-normal">
                          {allergyDescTranslated}
                        </span>
                      </div>
                    </label>
                  );
                })}

                <div className="pt-2">
                  <label className="block text-[11px] font-bold text-[#1b1c1c] uppercase tracking-wider mb-1.5">{t.otherAllergies}</label>
                  <input
                    type="text"
                    value={otherAllergies}
                    onChange={(e) => setOtherAllergies(e.target.value)}
                    placeholder={t.otherPlaceholder}
                    className="w-full h-11 px-4 rounded-xl border-2 border-[#becab9]/40 bg-white text-xs sm:text-sm text-[#1b1c1c] focus:border-[#006e1c] focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

      </main>

      {/* Footer Controls */}
      <footer className="fixed bottom-0 left-0 w-full p-4 bg-[#fbf9f8] border-t border-[#f0eded] shadow-[0_-4px_20px_rgba(0,0,0,0.03)] flex gap-4 max-w-xl mx-auto left-1/2 -translate-x-1/2 z-40 rounded-t-2xl">
        <button
          onClick={handleBack}
          className={`flex-1 h-12 rounded-full border-2 border-[#006e1c] text-[#006e1c] font-bold font-headline text-xs flex items-center justify-center transition-colors active-press cursor-pointer bg-white ${
            step === 1 ? 'hidden' : ''
          }`}
        >
          {t.backBtn}
        </button>
        <button
          onClick={handleNext}
          disabled={step === 1 && !name.trim()}
          className={`flex-[2] h-12 rounded-full bg-[#006e1c] text-white font-bold font-headline text-xs flex items-center justify-center gap-2 transition-colors active-press shadow-md hover:bg-[#005313] disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {step === 3 ? (
            <>
              {t.finishBtn}
              <CheckCircle2 className="w-4 h-4" />
            </>
          ) : (
            <>
              {t.continueBtn}
              <ArrowRight className="w-4.5 h-4.5" />
            </>
          )}
        </button>
      </footer>
    </div>
  );
}
