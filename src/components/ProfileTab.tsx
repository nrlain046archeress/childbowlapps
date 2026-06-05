/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  X, 
  Star, 
  Plus, 
  Trash2,
  LockKeyhole,
  Check,
  CreditCard,
  Baby,
  Scale,
  LogOut,
  UserCheck
} from 'lucide-react';
import { ChildProfile } from '../types';
import { Language, TRANSLATIONS } from '../translations';

interface ProfileTabProps {
  currentLanguage: Language;
  childrenList: ChildProfile[];
  activeProfileId: string;
  isPremium: boolean;
  onSelectProfile: (id: string) => void;
  onDeleteProfile: (id: string) => void;
  onAddNewChild: () => void;
  onUpgradeStatus: (upgraded: boolean) => void;
  loggedInUserEmail: string;
  onLogout: () => void;
}

export default function ProfileTab({
  currentLanguage,
  childrenList,
  activeProfileId,
  isPremium,
  onSelectProfile,
  onDeleteProfile,
  onAddNewChild,
  onUpgradeStatus,
  loggedInUserEmail,
  onLogout
}: ProfileTabProps) {
  const [showPayment, setShowPayment] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const t = TRANSLATIONS[currentLanguage];

  const handleStartTrial = () => {
    if (isPremium) {
      alert(currentLanguage === 'ms' ? 'Anda sudah menggunakan akaun premium ChildBowl+!' : 'You already have an active ChildBowl+ premium account!');
      return;
    }
    setShowPayment(true);
  };

  const handlePay = () => {
    if (!selectedGateway) {
      alert(currentLanguage === 'ms' ? 'Sila pilih kaedah pembayaran tempatan.' : 'Please select a local payment method.');
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsDone(true);
      setTimeout(() => {
        onUpgradeStatus(true);
        setShowPayment(false);
        setIsDone(false);
        setSelectedGateway(null);
      }, 1500);
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-12">
      
      {/* Logged in User Identification Section & Logout button */}
      <section className="bg-[#4caf50]/5 border border-[#006e1c]/15 rounded-2xl p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#006e1c]/10 flex items-center justify-center text-[#006e1c]">
            <UserCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#3f4a3c] block">{t.loggedAs}</span>
            <span className="text-xs sm:text-sm font-bold text-[#1b1c1c] block truncate max-w-[150px] sm:max-w-[200px]" title={loggedInUserEmail}>
              {loggedInUserEmail}
            </span>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-[#ba1a1a]/10 hover:bg-[#ba1a1a]/20 text-[#ba1a1a] rounded-full text-xs font-bold transition-all active-press cursor-pointer font-headline shrink-0"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t.logout}</span>
        </button>
      </section>

      {/* Dynamic Profile Management */}
      <section className="bg-white rounded-2xl p-5 border border-[#becab9]/30 shadow-sm">
        <h3 className="font-headline text-base sm:text-lg font-bold text-[#1b1c1c] mb-3">
          {t.childProfilesHeader}
        </h3>

        <div className="space-y-2.5">
          {childrenList.map((c) => {
            const isActive = c.id === activeProfileId;
            return (
              <div 
                key={c.id}
                className={`p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  isActive 
                    ? 'border-[#006e1c] bg-[#4caf50]/5 shadow-sm' 
                    : 'border-[#becab9]/40 bg-[#fbf9f8] hover:border-[#4caf50]'
                }`}
                onClick={() => onSelectProfile(c.id)}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-[#006e1c] text-white' : 'bg-[#eae8e7] text-[#3f4a3c]'
                  }`}>
                    <Baby className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-headline text-sm font-bold text-[#1b1c1c]">{c.name}</h4>
                    <p className="text-[10px] text-[#3f4a3c] font-semibold">
                      {currentLanguage === 'ms' ? 'Umur' : 'Age'}: {c.ageGroup} {currentLanguage === 'ms' ? 'Tahun' : 'Years'} • 
                      {currentLanguage === 'ms' ? ' Alahan' : ' Allergies'}: {c.allergies.length || c.otherAllergies?.length ? t.yesAllergy : t.noAllergy}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  {isActive && (
                    <span className="text-[9px] font-extrabold uppercase text-[#006e1c] bg-[#4caf50]/20 px-2 py-0.5 rounded-full font-headline">
                      {t.activeTag}
                    </span>
                  )}
                  {childrenList.length > 1 && (
                    <button 
                      onClick={() => onDeleteProfile(c.id)}
                      className="text-[#6f7a6b] hover:text-[#ba1a1a] p-1.5 rounded-full transition-colors active-press cursor-pointer"
                      title="Padam"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          <button 
            onClick={onAddNewChild}
            className="w-full py-3 border-2 border-dashed border-[#006e1c] text-[#006e1c] hover:bg-[#006e1c]/5 font-black font-headline text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 active-press cursor-pointer mt-2"
          >
            <Plus className="w-4 h-4" /> {t.newChildBtn}
          </button>
        </div>
      </section>

      {/* Hero Premium Header */}
      <section className="text-center space-y-1 mt-2">
        <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-[#1b1c1c] tracking-tight leading-tight">
          {t.upgradeTitle}
        </h2>
        <p className="text-[#3f4a3c] text-xs sm:text-sm leading-relaxed max-w-sm mx-auto font-medium">
          {t.upgradeDesc}
        </p>
      </section>

      {/* Subscription cards layout style */}
      <div className="space-y-4">
        
        {/* Free Plan Card */}
        <article className="bg-[#fbf9f8] border border-[#becab9]/40 rounded-2xl p-5 shadow-sm space-y-4 transition-all hover:border-[#006e1c]/20">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] font-black text-[#3f4a3c] uppercase tracking-wider font-headline">{t.freePlanTitle}</span>
              <h3 className="font-headline text-base sm:text-lg font-black text-[#1b1c1c]">{t.freePlanName}</h3>
            </div>
            <span className="text-xs font-bold text-[#3f4a3c] bg-[#eae8e7] px-3 py-1 rounded-full">
              {t.freeCost}
            </span>
          </div>

          <ul className="space-y-2.5 text-xs font-semibold text-[#3f4a3c]">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#006e1c] shrink-0" />
              <span>{t.freeFeat1}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#006e1c] shrink-0" />
              <span>{t.freeFeat2}</span>
            </li>
            <li className="flex items-center gap-2.5 text-[#3f4a3c]/50">
              <X className="w-4 h-4 text-[#6f7a6b] shrink-0" />
              <span>{t.freeFeat3}</span>
            </li>
          </ul>

          <button className="w-full py-2.5 rounded-full border-2 border-gray-300 text-gray-400 font-bold text-xs cursor-not-allowed">
            {isPremium ? (currentLanguage === 'ms' ? 'Asas' : 'Basic') : t.activeAccount}
          </button>
        </article>

        {/* Premium ChildBowl Plus Upgrade Card */}
        <article className="bg-white border-2 border-[#006e1c] rounded-2xl p-5 shadow-md relative overflow-hidden space-y-4">
          
          {/* Most popular badge marker */}
          <div className="absolute top-0 right-0 bg-[#006e1c] text-white px-3.5 py-1 rounded-bl-xl font-bold font-headline text-[9px] flex items-center gap-1 uppercase select-none tracking-widest">
            <Star className="w-3 h-3 fill-white text-white" />
            {t.popularBadge}
          </div>

          <div className="space-y-1">
            <span className="text-[9px] font-black text-[#006e1c] uppercase tracking-wider font-headline">{t.premiumPlanTitle}</span>
            <h3 className="font-headline text-lg sm:text-xl font-black text-[#1b1c1c]">{t.premiumPlanName}</h3>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="font-headline text-2xl sm:text-3xl font-black text-[#1b1c1c]">{t.premiumCost}</span>
            <span className="text-xs font-black text-[#3f4a3c]">{t.premiumPeriod}</span>
          </div>

          <ul className="space-y-2.5 text-xs font-bold text-[#1b1c1c]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-[#006e1c] shrink-0 mt-0.5 fill-[#006e1c]/10" />
              <div>
                <span className="block font-black">{t.premiumFeat1Title}</span>
                <span className="text-[10px] text-[#3f4a3c] font-medium leading-tight block">{t.premiumFeat1Desc}</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-[#006e1c] shrink-0 mt-0.5 fill-[#006e1c]/10" />
              <div>
                <span className="block font-black">{t.premiumFeat2Title}</span>
                <span className="text-[10px] text-[#3f4a3c] font-medium leading-tight block">{t.premiumFeat2Desc}</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-[#006e1c] shrink-0 mt-0.5 fill-[#006e1c]/10" />
              <div>
                <span className="block font-black">{t.premiumFeat3Title}</span>
                <span className="text-[10px] text-[#3f4a3c] font-medium leading-tight block">{t.premiumFeat3Desc}</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-[#006e1c] shrink-0 mt-0.5 fill-[#006e1c]/10" />
              <div>
                <span className="block font-black">{t.premiumFeat4Title}</span>
                <span className="text-[10px] text-[#3f4a3c] font-medium leading-tight block">{t.premiumFeat4Desc}</span>
              </div>
            </li>
          </ul>

          <button 
            onClick={handleStartTrial}
            className={`w-full py-3.5 rounded-full font-bold font-headline text-xs sm:text-sm shadow-md transition-all active-press cursor-pointer ${
              isPremium 
                ? 'bg-[#eae8e7] text-[#3f4a3c] border border-[#becab9]/40' 
                : 'bg-[#006e1c] text-white hover:bg-[#005313] shadow-[#006e1c]/20'
            }`}
          >
            {isPremium ? t.premiumActiveBtn : t.startTrialBtn}
          </button>
        </article>
      </div>

      {/* Secured local payment gateways branding */}
      <section className="bg-[#f5f3f3] rounded-2xl p-5 text-center space-y-4">
        <h4 className="font-headline text-xs font-black uppercase text-[#3f4a3c] tracking-wider">{t.gatewaysHeader}</h4>
        
        <div className="flex justify-center items-center gap-5 sm:gap-7 opacity-90">
          {/* GrabPay */}
          <div className="flex flex-col items-center gap-1 select-none">
            <div className="w-12 h-8 bg-[#00B14F] rounded-md flex items-center justify-center shadow-sm">
              <span className="text-white font-black text-[9px] uppercase tracking-wider">Grab</span>
            </div>
            <span className="text-[9px] font-bold text-[#3f4a3c]">GrabPay</span>
          </div>

          {/* TnG */}
          <div className="flex flex-col items-center gap-1 select-none">
            <div className="w-12 h-8 bg-[#005BAA] rounded-md flex items-center justify-center shadow-sm">
              <span className="text-white font-black text-[9px] uppercase tracking-wider">TnG</span>
            </div>
            <span className="text-[9px] font-bold text-[#3f4a3c]">TnG eWallet</span>
          </div>

          {/* FPX */}
          <div className="flex flex-col items-center gap-1 select-none">
            <div className="w-12 h-8 bg-white border border-[#becab9]/30 rounded-md flex items-center justify-center overflow-hidden shadow-sm">
              <div className="w-full h-full bg-[#052d5b] flex items-center justify-center text-white font-black italic text-[11px]">FPX</div>
            </div>
            <span className="text-[9px] font-semibold text-[#3f4a3c]">FPX</span>
          </div>

          {/* Card representation */}
          <div className="flex flex-col items-center gap-1 select-none">
            <div className="w-12 h-8 bg-white border border-[#becab9]/30 rounded-md flex items-center justify-center gap-0.5 shadow-sm">
              <div className="w-4.5 h-4.5 rounded-full bg-[#ea1515] -mr-1.5" />
              <div className="w-4.5 h-4.5 rounded-full bg-[#fca205] bg-opacity-80" />
            </div>
            <span className="text-[9px] font-semibold text-[#3f4a3c]">{currentLanguage === 'ms' ? 'Kad' : 'Cards'}</span>
          </div>
        </div>

        <p className="text-[10px] text-[#3f4a3c] max-w-xs mx-auto leading-normal px-2 font-medium">
          {t.gatewaysSubtitle}
        </p>
      </section>

      {/* Comparison Bento grid checklist */}
      <section className="space-y-3 text-left">
        <h4 className="font-headline text-base font-extrabold text-[#1b1c1c]">{t.whyUpgrade}</h4>
        <div className="grid grid-cols-2 gap-3.5">
          <div className="col-span-2 bg-[#ffdcbe]/40 rounded-xl p-4 flex items-center gap-4 border border-[#ffb870]/25">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzu2u8WzlmWHQuc5Zun52d2zdr_T_dquWEBVcaA7TfFLGXZVaKrrfZGS7lfYI3mYA7jYNqRCfdZwvdTN8chv-U0Fq0U1pAVJiiKa8ZYmIDYHTisjOxphFYrDhd8XrX1v_U2AXdRayd2KKdMxIHuDsfCoE1WeFBN9Fluw8GR1vhUUYjXW0hugENemFcFb6UYvVxYiFldrRIlet63ojgq_0mgYBKg2XKUAqwkf_qMGjg6XngW7jC8iQV8SP3JTaVwMpSB0E9U4CBdvNK" 
              alt="Personalized Toddler Dish"
              className="w-14 h-14 rounded-lg object-cover bg-white shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <h5 className="font-headline text-xs font-bold text-[#1b1c1c]">{t.upgradeCard1Title}</h5>
              <p className="text-[10px] text-[#3f4a3c] font-medium leading-tight">{t.upgradeCard1Desc}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 flex flex-col gap-1.5 border border-[#becab9]/40 shadow-sm">
            <Scale className="w-5 h-5 text-[#006e1c]" />
            <h5 className="font-headline text-xs font-bold text-[#1b1c1c]">{t.upgradeCard2Title}</h5>
            <p className="text-[10px] text-[#3f4a3c] leading-tight font-medium">{t.upgradeCard2Desc}</p>
          </div>

          <div className="bg-white rounded-xl p-4 flex flex-col gap-1.5 border border-[#becab9]/40 shadow-sm">
            <LockKeyhole className="w-5 h-5 text-[#8b5000]" />
            <h5 className="font-headline text-xs font-bold text-[#1b1c1c]">{t.upgradeCard3Title}</h5>
            <p className="text-[10px] text-[#3f4a3c] leading-tight font-medium">{t.upgradeCard3Desc}</p>
          </div>
        </div>
      </section>

      {/* Local Payment gateway drawer modal */}
      {showPayment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/60 backdrop-blur-[3px] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full border border-[#f0eded] shadow-2xl space-y-4 text-left animate-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center border-b pb-3 border-[#f0eded]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-white bg-[#006e1c] rounded-full p-0.5 stroke-[4px]" />
                <h3 className="font-headline text-sm sm:text-base font-extrabold text-[#1b1c1c]">{currentLanguage === 'ms' ? 'Pembayaran ChildBowl+' : 'ChildBowl+ Payment'}</h3>
              </div>
              <button 
                onClick={() => setShowPayment(false)}
                className="text-[#6f7a6b] hover:text-[#1b1c1c] rounded-full p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isDone ? (
              <div className="py-8 text-center space-y-2 animate-in zoom-in duration-300">
                <div className="w-14 h-14 bg-[#4caf50]/20 rounded-full flex items-center justify-center mx-auto text-[#006e1c]">
                  <CheckCircle2 className="w-9 h-9 fill-[#006e1c]/10 stroke-[2.5px]" />
                </div>
                <h4 className="font-headline text-base font-black text-[#006e1c]">{t.paymentSuccess}</h4>
                <p className="text-xs text-[#3f4a3c] font-medium">{t.welcomePremium}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3 bg-[#fbf9f8] rounded-xl border border-[#becab9]/40 flex justify-between items-center text-xs font-bold">
                  <span>{t.premiumPlanName} ({currentLanguage === 'ms' ? 'Langganan Bulanan' : 'Monthly Subscription'})</span>
                  <span className="text-[#006e1c]">{t.premiumCost}</span>
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-[#1b1c1c] uppercase tracking-wider">{t.chooseLocalGateway}</label>
                  
                  <div className="space-y-2">
                    <button 
                      onClick={() => setSelectedGateway('TnG')}
                      className={`w-full p-3 rounded-xl border-2 flex items-center justify-between text-xs font-bold transition-all ${
                        selectedGateway === 'TnG' ? 'border-[#006e1c] bg-[#4caf50]/5' : 'border-[#becab9]/40 bg-white hover:border-[#006e1c]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="bg-[#005BAA] text-white px-2 py-0.5 rounded text-[10px] font-bold">TnG</span>
                        Touch 'n Go eWallet
                      </span>
                      {selectedGateway === 'TnG' && <Check className="w-4 h-4 text-[#006e1c] stroke-[3px]" />}
                    </button>

                    <button 
                      onClick={() => setSelectedGateway('Grab')}
                      className={`w-full p-3 rounded-xl border-2 flex items-center justify-between text-xs font-bold transition-all ${
                        selectedGateway === 'Grab' ? 'border-[#006e1c] bg-[#4caf50]/5' : 'border-[#becab9]/40 bg-white hover:border-[#006e1c]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="bg-[#00B14F] text-white px-2 py-0.5 rounded text-[10px] font-bold">Grab</span>
                        GrabPay Malaysia
                      </span>
                      {selectedGateway === 'Grab' && <Check className="w-4 h-4 text-[#006e1c] stroke-[3px]" />}
                    </button>

                    <button 
                      onClick={() => setSelectedGateway('FPX')}
                      className={`w-full p-3 rounded-xl border-2 flex items-center justify-between text-xs font-bold transition-all ${
                        selectedGateway === 'FPX' ? 'border-[#006e1c] bg-[#4caf50]/5' : 'border-[#becab9]/40 bg-white hover:border-[#006e1c]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="bg-[#052d5b] text-white px-2 py-0.5 rounded text-[10px] font-bold italic">FPX</span>
                        {t.fpxOnline}
                      </span>
                      {selectedGateway === 'FPX' && <Check className="w-4 h-4 text-[#006e1c] stroke-[3px]" />}
                    </button>

                    <button 
                      onClick={() => setSelectedGateway('Card')}
                      className={`w-full p-3 rounded-xl border-2 flex items-center justify-between text-xs font-bold transition-all ${
                        selectedGateway === 'Card' ? 'border-[#006e1c] bg-[#4caf50]/5' : 'border-[#becab9]/40 bg-white hover:border-[#006e1c]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#8b5000]" />
                        {t.creditDebit}
                      </span>
                      {selectedGateway === 'Card' && <Check className="w-4 h-4 text-[#006e1c] stroke-[3px]" />}
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={handlePay}
                    disabled={isProcessing || !selectedGateway}
                    className="w-full h-12 bg-[#006e1c] hover:bg-[#005313] text-white font-bold font-headline text-sm rounded-full flex items-center justify-center shadow-lg active-press disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? t.processingPayment : `${t.payNow} - ${t.premiumCost}`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
