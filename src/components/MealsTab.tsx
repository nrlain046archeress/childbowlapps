/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar, 
  Lightbulb, 
  Utensils, 
  RefreshCw, 
  Check, 
  Egg,
  Award,
  Volume2
} from 'lucide-react';
import { ChildProfile, MealDetail } from '../types';
import { NUTRITION_TIPS, DEFAULT_MEALS } from '../data';
import { Language, TRANSLATIONS } from '../translations';

interface MealsTabProps {
  currentLanguage: Language;
  child: ChildProfile;
  meals: MealDetail[];
  onSwapMeal: (mealId: string, alternate: boolean) => void;
  onToggleEaten: (mealId: string) => void;
}

export default function MealsTab({ 
  currentLanguage, 
  child, 
  meals, 
  onSwapMeal, 
  onToggleEaten 
}: MealsTabProps) {
  // Calendar simulation
  const [selectedDate, setSelectedDate] = useState(currentLanguage === 'ms' ? 'Ogos 24' : 'Aug 24');
  const [showCalendar, setShowCalendar] = useState(false);
  const [activeTipIndex, setActiveTipIndex] = useState(0);
  const [activeSwapPanel, setActiveSwapPanel] = useState<string | null>(null);

  const t = TRANSLATIONS[currentLanguage];

  // Available dates for simulation
  const dates = currentLanguage === 'ms' 
    ? ['Ogos 22', 'Ogos 23', 'Ogos 24', 'Ogos 25', 'Ogos 26']
    : ['Aug 22', 'Aug 23', 'Aug 24', 'Aug 25', 'Aug 26'];

  // Audio simulation for pediatric tips
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Retrieve matching tips for child age group
  const ageGroupTips = NUTRITION_TIPS.filter(t => t.ageGroup === child.ageGroup);
  const currentTipRaw = ageGroupTips[activeTipIndex % ageGroupTips.length] || NUTRITION_TIPS[0];

  // Dynamically translate tips based on key
  const getTranslatedTipText = (tipId: string, msText: string) => {
    if (currentLanguage === 'ms') return msText;
    
    // Translation dictionary for standard data.ts tips
    const tipsEn: Record<string, string> = {
      'tip-1': "Emas banana purée is excellent for infants! Rich in potassium, mild on tender stomach lining.",
      'tip-2': "Always cook sweet potatoes with a tiny touch of coconut milk to boost fat absorption for babies.",
      'tip-3': "Avoid honey or raw sugar for children under one year to guard against infant botulism risk.",
      'tip-4': "Encourage your toddler to feed themselves. Minor mess helps fine-tune finger coordination!",
      'tip-5': "Fresh papaya cubes offer vitamin C to guard young teeth & support comfortable digestion.",
      'tip-6': "Keep coconut milk mild. Highly spiced foods may disturb sensitive toddler tummies.",
      'tip-7': "Prepare tiny rice cakes topped with finely shredded steamed sea bass for excellent DHA.",
      'tip-8': "Incorporate mild spinach or sweet potato in playful circles to encourage veggie exploration."
    };
    return tipsEn[tipId] || msText;
  };

  const currentTipText = getTranslatedTipText(currentTipRaw.id, currentTipRaw.text);

  const handleNextTip = () => {
    setActiveTipIndex(prev => prev + 1);
  };

  const handleSpeechTip = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(false);
        return;
      }
      setIsPlayingAudio(true);
      const utter = new SpeechSynthesisUtterance(currentTipText);
      utter.lang = currentLanguage === 'ms' ? 'ms-MY' : 'en-US';
      utter.onend = () => setIsPlayingAudio(false);
      utter.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utter);
    } else {
      alert(currentLanguage === 'ms' ? "Sintesis suara tidak disokong pada pelayar ini." : "Speech synthesis is not supported on this browser.");
    }
  };

  const toggleSwapPanel = (mealId: string) => {
    setActiveSwapPanel(prev => prev === mealId ? null : mealId);
  };

  // Compute live nutrient targets based on eaten meals
  const eatenCount = meals.filter(m => m.tags.includes('Eaten')).length; 
  const totalMeals = meals.length;
  // Dynamic complete rate
  const completePercentage = Math.min(
    100, 
    Math.max(40, Math.round((40 + (eatenCount / totalMeals) * 60)))
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Plan Section */}
      <section className="mb-4">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[#006e1c] font-black text-xs sm:text-sm tracking-wide mb-1 font-headline">
              {t.planToday.replace('{name}', child.name).replace('{ageGroup}', child.ageGroup)}
            </p>
            <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-[#1b1c1c] tracking-tight">
              {t.growHeader}
            </h2>
          </div>

          {/* Calendar Picker */}
          <div className="relative">
            <button 
              onClick={() => setShowCalendar(!showCalendar)}
              className="bg-[#ff9800] text-white px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 cursor-pointer hover:bg-[#c67c00] active-press select-none shadow-sm transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>{selectedDate}</span>
            </button>

            {showCalendar && (
              <div className="absolute right-0 mt-2 bg-white rounded-xl shadow-xl p-2 border border-[#becab9]/30 z-20 w-36 animate-in zoom-in-95 duration-150">
                <p className="text-[10px] uppercase font-bold text-[#3f4a3c] text-center mb-1 border-b pb-1 border-[#becab9]/20">{t.dateLabel}</p>
                <div className="flex flex-col gap-1">
                  {dates.map(d => (
                    <button 
                      key={d}
                      onClick={() => {
                        setSelectedDate(d);
                        setShowCalendar(false);
                      }}
                      className={`text-xs text-left px-2.5 py-1.5 rounded-md font-semibold transition-colors ${
                        selectedDate === d 
                          ? 'bg-[#006e1c]/10 text-[#006e1c]' 
                          : 'text-[#1b1c1c] hover:bg-[#f5f3f3]'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Nutrition Tip Bento Box */}
      <section>
        <div className="bg-[#4caf50]/10 border border-[#006e1c]/10 p-5 rounded-2xl flex gap-4 items-start relative overflow-hidden meal-card-shadow">
          <div className="absolute -right-6 -top-6 opacity-5 pointer-events-none">
            <Lightbulb className="w-32 h-32 text-[#006e1c]" />
          </div>
          
          <div className="bg-[#4caf50] p-2 rounded-xl shrink-0 text-white shadow-sm flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-white animate-pulse" />
          </div>

          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-xs font-extrabold uppercase tracking-wide text-[#003c0b]">
                {t.tipTitle}
              </h3>
              <div className="flex items-center gap-1 text-xs">
                <button 
                  onClick={handleSpeechTip}
                  className={`p-1 hover:bg-[#006e1c]/10 rounded-full text-[#006e1c] ${isPlayingAudio ? 'animate-bounce text-[#ff9800]' : ''}`}
                  title={currentLanguage === 'ms' ? 'Baca Tip' : 'Read Out Loud'}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={handleNextTip} 
                  className="font-bold underline text-[#006e1c] hover:text-[#005313]"
                >
                  {t.nextTip}
                </button>
              </div>
            </div>
            
            <p className="text-[#3f4a3c] text-xs sm:text-sm leading-relaxed pr-2 font-medium">
              {currentTipText}
            </p>
          </div>
        </div>
      </section>

      {/* Meal Plan Stack list */}
      <section className="space-y-4">
        {meals.map((meal) => {
          const isSwapped = meal.isCustomSwap;
          const isEaten = meal.tags.includes('Eaten');
          const isSwapOpen = activeSwapPanel === meal.id;

          // Translate Meal Info if English is selected
          let mealName = meal.name;
          let mealPortion = meal.portion;
          let mealTags = meal.tags;
          let altName = meal.altMeal.name;
          let altDetail = meal.altMeal.detail;

          if (currentLanguage === 'en') {
            // Translate meal names
            if (meal.id === 'b-1' || meal.id === 'b-2' || meal.id === 'b-3') {
              mealName = meal.name.replace('Puri Pisang Emas Masak Halus', 'Fine Mashed Emas Banana Puree')
                                   .replace('Apam Balik Madu Lembut', 'Soft Honey Peanut Pancake')
                                   .replace('Lempeng Pisang Kelat', 'Banana Pancake Circles');
              mealPortion = mealPortion.replace('Hidangan sesuai saiz bayi', 'Baby-sized serving')
                                       .replace('Hidangan sesuai snek', 'Snack sized portion')
                                       .replace('Mangkuk bersaiz sederhana', 'Medium baby bowl');
              mealTags = ['Halal', 'Fibre', 'Iron'];
            } else if (meal.id === 'l-1' || meal.id === 'l-2' || meal.id === 'l-3') {
              mealName = meal.name.replace('Bubur Keledek Manis Santan', 'Steamed Sweet Potato Oats')
                                   .replace('Bubur Ayam Halus Lobak Merah', 'Fine Shredded Chicken Carrot porridge')
                                   .replace('Nasi Lemak Kampung Mild', 'Mild Kampong Nasi Lemak');
              mealPortion = mealPortion.replace('Mangkuk bersaiz sederhana', 'Medium baby bowl')
                                       .replace('Pinggan kanak-kanak', 'Kid sized plate');
              mealTags = ['Halal', 'DHA', 'Energy'];
            } else if (meal.id === 'd-1' || meal.id === 'd-2' || meal.id === 'd-3') {
              mealName = meal.name.replace('Puri Labu Rebus Lembut', 'Mashed Steamed Pumpkin')
                                   .replace('Sup Hun Halus Ikan Merah', 'Sea Bass Rice Vermicelli Soup')
                                   .replace('Sup Bebola Ayam Bayam', 'Spinach Chicken Meatball Broth');
              mealPortion = mealPortion.replace('Mangkuk kecil bayi', 'Small baby bowl')
                                       .replace('Pinggan kanak-kanak', 'Kid sized plate');
              mealTags = ['Iron', 'Vitamins'];
            }

            // Alternatives translations
            altName = meal.altMeal.name.replace('Puri Avokado Susu Ibu', 'Breastmilk Avocado Puree')
                                      .replace('Puri Brokoli Stim', 'Steamed Broccoli Puree')
                                      .replace('Puri Betik Manis Segar', 'Fresh Papaya Cup Puree')
                                      .replace('Telur Hancur Lembut Bayam', 'Soft Spinach Scrambled Eggs')
                                      .replace('Pasta Keju Lembut Labu', 'Cheese Pumpkin Shell Pasta');
            altDetail = meal.altMeal.detail.replace('Avokado organik digaul lembut bersama susu ibu.', 'Organic avocado mashed gently with breastmilk.')
                                          .replace('Mengandungi vitamin K & serat tinggi.', 'Rich in Vitamin K & high fiber.')
                                          .replace('Kaya dengan vitamin C bagi menyokong pencernaan sihat.', 'High Vitamin C to support comfortable digestion.')
                                          .replace('Protein tinggi telur digaul bersama yogurt & bayam halus.', 'Egg protein scrambled with yogurt & shredded spinach.')
                                          .replace('Pasta makaroni lembut dilapisi sos labu keju premium.', 'Soft macaroni pasta layered with premium cheesy pumpkin sauce.');
          }

          return (
            <div 
              key={meal.id}
              className={`bg-white border text-left border-[#becab9]/30 rounded-2xl p-4 meal-card-shadow group transition-all duration-300 ${
                isEaten ? 'border-[#4caf50]/55 bg-[#4caf50]/5 bg-opacity-30' : ''
              }`}
            >
              <div className="flex gap-4">
                {/* Meal image */}
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#fbf9f8] shadow-inner relative border border-[#becab9]/20">
                  <img 
                    src={meal.imgUrl} 
                    alt={mealName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {isEaten && (
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center animate-in fade-in duration-200">
                      <div className="bg-[#4caf50] text-white p-1.5 rounded-full shadow-lg">
                        <Check className="w-4 h-4 font-extrabold stroke-[4px]" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Meal Description contents */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <span className="font-headline text-[10px] font-extrabold text-[#8b5000] uppercase tracking-wider">
                      {meal.type === 'Breakfast' ? (currentLanguage === 'ms' ? 'Sarapan' : 'Breakfast') : meal.type === 'Lunch' ? (currentLanguage === 'ms' ? 'Makan Tengahari' : 'Lunch') : (currentLanguage === 'ms' ? 'Makan Malam' : 'Dinner')} {isSwapped ? `• ${t.swappedPlate}` : ''}
                    </span>
                    <span className="text-[10px] text-[#3f4a3c] font-bold bg-[#eae8e7] px-2 py-0.5 rounded-full">
                      {meal.time}
                    </span>
                  </div>

                  <h3 className={`font-headline text-sm sm:text-base font-extrabold tracking-tight truncate ${
                    isEaten ? 'text-[#3f4a3c]/70 line-through decoration-[#4caf50] decoration-2' : 'text-[#1b1c1c]'
                  }`}>
                    {mealName}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {mealTags.filter(tag => tag !== 'Eaten').map((tag) => (
                      <span 
                        key={tag}
                        className="bg-[#eae8e7] px-2 py-0.5 rounded text-[10px] font-bold text-[#3f4a3c]"
                      >
                        {tag}
                      </span>
                    ))}
                    {isSwapped && (
                      <span className="bg-[#4caf50]/15 text-[#006e1c] px-2 py-0.5 rounded text-[10px] font-bold">
                        {currentLanguage === 'ms' ? 'Ditukar' : 'Swapped'}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Portion indicator & Swap Switch button */}
              <div className="mt-4 pt-3.5 border-t border-[#becab9]/20 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#3f4a3c]">
                  <Utensils className="w-4 h-4 text-[#006e1c]" />
                  <span className="text-xs font-bold font-headline">{mealPortion}</span>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => onToggleEaten(meal.id)}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all active-press cursor-pointer border ${
                      isEaten 
                        ? 'bg-[#006e1c] text-white border-[#006e1c]' 
                        : 'border-[#becab9]/40 text-[#1b1c1c] bg-white hover:bg-[#f5f3f3]'
                    }`}
                  >
                    <span>{isEaten ? t.isEatenBtn : t.eatenBtn}</span>
                  </button>

                  <button 
                    onClick={() => toggleSwapPanel(meal.id)}
                    className="flex items-center gap-1 text-[#006e1c] font-headline text-xs font-black hover:bg-[#006e1c]/10 px-3 py-1.5 rounded-full transition-colors cursor-pointer active-press"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    {t.swapBtn}
                  </button>
                </div>
              </div>

              {/* Swap panel for alternative meal choice */}
              {isSwapOpen && (
                <div className="mt-4 p-3.5 bg-[#fbf9f8] rounded-xl border border-dashed border-[#6f7a6b]/50 animate-in slide-in-from-top-2 duration-300">
                  <p className="text-[9px] font-black uppercase tracking-wider text-[#3f4a3c] mb-2 font-headline">
                    {t.altOptions}
                  </p>
                  
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-[#becab9]/30 shadow-sm gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#ffdcbe]/40 flex items-center justify-center shrink-0">
                        <Egg className="w-4 h-4 text-[#8b5000]" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#1b1c1c] font-headline truncate pr-1">
                          {altName}
                        </h4>
                        <p className="text-[10px] text-[#3f4a3c] leading-tight block font-medium">
                          {altDetail}
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        onSwapMeal(meal.id, !meal.isCustomSwap);
                        setActiveSwapPanel(null);
                      }}
                      className="bg-[#006e1c] text-white hover:bg-[#005313] px-3.5 py-1.5 rounded-full text-[11px] font-bold shrink-0 cursor-pointer active-press shadow-sm font-headline"
                    >
                      {isSwapped ? t.useStandard : t.useAlternative}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Target Nutrient completion indicator */}
      <section className="bg-white border border-[#becab9]/30 rounded-2xl p-5 meal-card-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#ff9800]" />
            <h3 className="font-headline text-base sm:text-lg font-bold text-[#1b1c1c]">
              {t.targetTitle}
            </h3>
          </div>
          <span className="text-sm font-black text-[#006e1c]">
            {t.completeRate.replace('{p}', String(completePercentage))}
          </span>
        </div>

        <div className="space-y-4">
          {/* Protein Bar */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-[#3f4a3c] mb-1.5">
              <span>{t.proteinTitle}</span>
              <span>{eatenCount >= 2 ? '14g' : eatenCount === 1 ? '11g' : '8g'} / 15g</span>
            </div>
            <div className="w-full h-3 bg-[#eae8e7] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#006e1c] rounded-full transition-all duration-1000"
                style={{ width: `${Math.min(100, Math.round(( (eatenCount * 4 + 8) / 15 ) * 100))}%` }}
              />
            </div>
          </div>

          {/* Vitamins Bar */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-[#3f4a3c] mb-1.5">
              <span>{t.vitaminTitle}</span>
              <span>{eatenCount >= 2 ? t.veryHigh : t.moderate}</span>
            </div>
            <div className="w-full h-3 bg-[#eae8e7] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#ff9800] rounded-full transition-all duration-1000"
                style={{ width: `${eatenCount >= 2 ? 90 : eatenCount === 1 ? 60 : 35}%` }}
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
