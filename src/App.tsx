/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  Bell, 
  Home, 
  Utensils, 
  TrendingUp, 
  User, 
  Baby, 
  Plus, 
  ChevronRight, 
  X, 
  Sparkles,
  Award,
  Globe
} from 'lucide-react';
import { ChildProfile, MealDetail, LoggedIntake, GrowthEntry } from './types';
import Onboarding from './components/Onboarding';
import MealsTab from './components/MealsTab';
import GrowthTab from './components/GrowthTab';
import ProfileTab from './components/ProfileTab';
import AuthScreen from './components/AuthScreen';
import { DEFAULT_MEALS, INITIAL_INTAKE_LOG, INITIAL_GROWTH_LOG } from './data';
import { Language, TRANSLATIONS } from './translations';

export default function App() {
  // Authentication status
  const [loggedInUser, setLoggedInUser] = useState<string | null>(() => {
    return localStorage.getItem('childbowl_logged_in_user');
  });

  // Global Language system state
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    return (localStorage.getItem('childbowl_language') as Language) || 'ms';
  });

  // Profiles state
  const [profiles, setProfiles] = useState<ChildProfile[]>([]);
  const [activeProfileId, setActiveProfileId] = useState<string>('');
  
  // App settings state
  const [activeTab, setActiveTab] = useState<'meals' | 'growth' | 'profile'>('meals');
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  
  // Custom meals, intake and growth logs loaded per profile
  const [mealsState, setMealsState] = useState<MealDetail[]>([]);
  const [intakeState, setIntakeState] = useState<LoggedIntake[]>([]);
  const [growthState, setGrowthState] = useState<GrowthEntry[]>([]);

  const t = TRANSLATIONS[currentLanguage];

  // Simulated notifications
  const notificationList = currentLanguage === 'ms' ? [
    { id: 1, title: 'Waktu Makan Tengahari!', desc: 'Harith dijadualkan makan Nasi Lemak (Mild) jam 12:30 PM.', read: false },
    { id: 2, title: 'Analisis Pertumbuhan', desc: 'Kemaskini data berat Harith baru sahaja ditambah! Lihat perkembangan BMI.', read: false },
  ] : [
    { id: 1, title: 'Lunchtime Alert!', desc: 'Harith is scheduled to eat Mild Kampong Nasi Lemak at 12:30 PM.', read: false },
    { id: 2, title: 'Growth Standard Analytics', desc: "Harith's updated weight entry has been integrated. Check BMI standard curve.", read: false },
  ];

  // Persistent language switch
  const handleLanguageChange = (lang: Language) => {
    setCurrentLanguage(lang);
    localStorage.setItem('childbowl_language', lang);
  };

  // Login session initialization
  const handleLoginSuccess = (email: string, isPremiumFlag: boolean) => {
    setLoggedInUser(email);
    localStorage.setItem('childbowl_logged_in_user', email);
    setIsPremium(isPremiumFlag);
    localStorage.setItem(`childbowl_premium_${email}`, String(isPremiumFlag));
  };

  // Sign out user cleanly
  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem('childbowl_logged_in_user');
    setProfiles([]);
    setActiveProfileId('');
    setMealsState([]);
    setIntakeState([]);
    setGrowthState([]);
    setActiveTab('meals');
  };

  // Load Initial State from local storage and seed defaults if empty, specific to loggedInUser
  useEffect(() => {
    if (!loggedInUser) return;

    const email = loggedInUser;
    const cachedProfiles = localStorage.getItem(`childbowl_profiles_${email}`);
    const cachedPremium = localStorage.getItem(`childbowl_premium_${email}`);
    
    if (cachedPremium) {
      setIsPremium(cachedPremium === 'true');
    } else {
      setIsPremium(false); // default basic
    }

    if (cachedProfiles) {
      const parsed = JSON.parse(cachedProfiles) as ChildProfile[];
      setProfiles(parsed);
      if (parsed.length > 0) {
        // Find designated active or first profile
        const lastActiveId = localStorage.getItem(`childbowl_active_profile_${email}`);
        const activeItem = parsed.find(k => k.id === lastActiveId) || parsed[0];
        setActiveProfileId(activeItem.id);
      } else {
        setActiveProfileId('');
      }
    } else {
      // Special Seed: If this is the quick demo user "ibu_sarah@gmail.com", seed "Harith" default profiles for standard fidelity!
      if (email.toLowerCase() === 'ibu_sarah@gmail.com') {
        const seedProfile: ChildProfile = {
          id: 'harith-seed-id',
          name: 'Harith',
          ageGroup: '2-3',
          preferences: ['rice_dishes', 'tropical_fruits'],
          allergies: [],
          createdAt: Date.now(),
        };
        const seedList = [seedProfile];
        localStorage.setItem(`childbowl_profiles_${email}`, JSON.stringify(seedList));
        localStorage.setItem(`childbowl_active_profile_${email}`, 'harith-seed-id');
        setProfiles(seedList);
        setActiveProfileId('harith-seed-id');

        // Seed initial growth records for Harith
        localStorage.setItem(`childbowl_growth_${email}_harith-seed-id`, JSON.stringify(INITIAL_GROWTH_LOG['2-3']));
        // Seed initial intake records
        localStorage.setItem(`childbowl_intake_${email}_harith-seed-id`, JSON.stringify(INITIAL_INTAKE_LOG));
      } else {
        // Newly signed up user begins with empty list so they see the Onboarding setup cleanly!
        setProfiles([]);
        setActiveProfileId('');
      }
    }
  }, [loggedInUser]);

  // Update dynamic child record details upon switching profile
  useEffect(() => {
    if (!loggedInUser || !activeProfileId) return;

    const email = loggedInUser;
    // Persist current active profile ID
    localStorage.setItem(`childbowl_active_profile_${email}`, activeProfileId);

    const activeKid = profiles.find(p => p.id === activeProfileId);
    if (!activeKid) return;

    // Load custom sub-meal plans
    const mealCacheKey = `childbowl_meals_${email}_${activeProfileId}`;
    const cachedMeals = localStorage.getItem(mealCacheKey);
    if (cachedMeals) {
      setMealsState(JSON.parse(cachedMeals));
    } else {
      // Seed default segment meals
      const matchedMeals = DEFAULT_MEALS[activeKid.ageGroup];
      setMealsState(matchedMeals);
      localStorage.setItem(mealCacheKey, JSON.stringify(matchedMeals));
    }

    // Load custom intake logs
    const intakeCacheKey = `childbowl_intake_${email}_${activeProfileId}`;
    const cachedIntake = localStorage.getItem(intakeCacheKey);
    if (cachedIntake) {
      setIntakeState(JSON.parse(cachedIntake));
    } else {
      const seedIntake = activeKid.name === 'Harith' ? INITIAL_INTAKE_LOG : [];
      setIntakeState(seedIntake);
      localStorage.setItem(intakeCacheKey, JSON.stringify(seedIntake));
    }

    // Load custom growth updates
    const growthCacheKey = `childbowl_growth_${email}_${activeProfileId}`;
    const cachedGrowth = localStorage.getItem(growthCacheKey);
    if (cachedGrowth) {
      setGrowthState(JSON.parse(cachedGrowth));
    } else {
      const seedGrowth = INITIAL_GROWTH_LOG[activeKid.ageGroup];
      setGrowthState(seedGrowth);
      localStorage.setItem(growthCacheKey, JSON.stringify(seedGrowth));
    }
  }, [activeProfileId, profiles, loggedInUser]);

  // Handle addition of a completed Profile from onboarding
  const handleOnboardingComplete = (newProfile: Omit<ChildProfile, 'id' | 'createdAt'>) => {
    if (!loggedInUser) return;
    const email = loggedInUser;
    const freshProfile: ChildProfile = {
      ...newProfile,
      id: `profile-${Date.now()}`,
      createdAt: Date.now(),
    };

    const updated = [...profiles, freshProfile];
    localStorage.setItem(`childbowl_profiles_${email}`, JSON.stringify(updated));
    setProfiles(updated);
    setActiveProfileId(freshProfile.id);
    setActiveTab('meals');
  };

  // Switch Premium Status (Subscription toggles)
  const handleUpgradeStatus = (upgraded: boolean) => {
    if (!loggedInUser) return;
    const email = loggedInUser;
    setIsPremium(upgraded);
    localStorage.setItem(`childbowl_premium_${email}`, String(upgraded));
    
    // Also update this inside the registered list of users if it exists
    const storedUsersStr = localStorage.getItem('childbowl_registered_users');
    if (storedUsersStr) {
      const users = JSON.parse(storedUsersStr);
      const updatedUsers = users.map((u: any) => {
        if (u.email.toLowerCase() === email.toLowerCase()) {
          return { ...u, isPremium: upgraded };
        }
        return u;
      });
      localStorage.setItem('childbowl_registered_users', JSON.stringify(updatedUsers));
    }
  };

  // Add individual growth/measurement records
  const handleAddGrowthEntry = (latestData: Omit<GrowthEntry, 'id'>) => {
    if (!loggedInUser || !activeProfileId) return;
    const email = loggedInUser;

    const freshEntry: GrowthEntry = {
      ...latestData,
      id: `growth-${Date.now()}`
    };

    const updated = [...growthState, freshEntry];
    setGrowthState(updated);
    localStorage.setItem(`childbowl_growth_${email}_${activeProfileId}`, JSON.stringify(updated));
  };

  // Add intake journal food entry
  const handleAddIntakeLog = (foodData: Omit<LoggedIntake, 'id' | 'timestamp'>) => {
    if (!loggedInUser || !activeProfileId) return;
    const email = loggedInUser;

    const freshLog: LoggedIntake = {
      ...foodData,
      id: `intake-${Date.now()}`,
      timestamp: Date.now()
    };

    const updated = [freshLog, ...intakeState];
    setIntakeState(updated);
    localStorage.setItem(`childbowl_intake_${email}_${activeProfileId}`, JSON.stringify(updated));
  };

  // Delete logged meal entries
  const handleDeleteIntakeLog = (logId: string) => {
    if (!loggedInUser || !activeProfileId) return;
    const email = loggedInUser;

    const updated = intakeState.filter(item => item.id !== logId);
    setIntakeState(updated);
    localStorage.setItem(`childbowl_intake_${email}_${activeProfileId}`, JSON.stringify(updated));
  };

  // Swap meals standard recipe state
  const handleSwapMeal = (mealId: string, alternate: boolean) => {
    if (!loggedInUser || !activeProfileId) return;
    const email = loggedInUser;

    const activeKid = profiles.find(p => p.id === activeProfileId);
    if (!activeKid) return;

    const updatedMeals = mealsState.map((m) => {
      if (m.id === mealId) {
        // Find equivalent list segment to recover meal details
        const matchedBase = DEFAULT_MEALS[activeKid.ageGroup].find(b => b.id === mealId);
        
        if (alternate) {
          // Alternative option values
          return {
            ...m,
            name: m.altMeal.name,
            portion: currentLanguage === 'ms' ? '1 Hidangan sesuai snek' : '1 Snack sized portion',
            tags: currentLanguage === 'ms' ? ['Pilihan Sihat', 'Alternatif Ibu'] : ['Healthy Choice', 'Mother Option'],
            isCustomSwap: true
          };
        } else {
          // Recover standard
          return {
            ...m,
            name: matchedBase ? matchedBase.name : m.name,
            portion: matchedBase ? matchedBase.portion : m.portion,
            tags: matchedBase ? matchedBase.tags : m.tags,
            isCustomSwap: false
          };
        }
      }
      return m;
    });

    setMealsState(updatedMeals);
    localStorage.setItem(`childbowl_meals_${email}_${activeProfileId}`, JSON.stringify(updatedMeals));
  };

  // Toggle meal checklist as eaten
  const handleToggleEaten = (mealId: string) => {
    if (!loggedInUser || !activeProfileId) return;
    const email = loggedInUser;

    const updatedMeals = mealsState.map((m) => {
      if (m.id === mealId) {
        const hasEaten = m.tags.includes('Eaten');
        const nextTags = hasEaten 
          ? m.tags.filter(t => t !== 'Eaten') 
          : [...m.tags, 'Eaten'];
        return {
          ...m,
          tags: nextTags
        };
      }
      return m;
    });

    setMealsState(updatedMeals);
    localStorage.setItem(`childbowl_meals_${email}_${activeProfileId}`, JSON.stringify(updatedMeals));
  };

  // Remove child profiles completely
  const handleDeleteProfile = (profileToDeleteId: string) => {
    if (!loggedInUser) return;
    const email = loggedInUser;

    const updated = profiles.filter(p => p.id !== profileToDeleteId);
    localStorage.setItem(`childbowl_profiles_${email}`, JSON.stringify(updated));
    setProfiles(updated);

    // Clean dynamic caches
    localStorage.removeItem(`childbowl_meals_${email}_${profileToDeleteId}`);
    localStorage.removeItem(`childbowl_intake_${email}_${profileToDeleteId}`);
    localStorage.removeItem(`childbowl_growth_${email}_${profileToDeleteId}`);

    if (profileToDeleteId === activeProfileId) {
      if (updated.length > 0) {
        setActiveProfileId(updated[0].id);
      } else {
        setActiveProfileId('');
      }
    }
  };

  // Trigger setup for a new child
  const handleTriggerNewChild = () => {
    setActiveProfileId('');
    setShowDrawer(false);
  };

  // If NOT logged in, return credential form immediately
  if (!loggedInUser) {
    return (
      <AuthScreen 
        currentLanguage={currentLanguage} 
        onLanguageChange={handleLanguageChange}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  // Find active child profile metadata
  const activeChild = profiles.find(p => p.id === activeProfileId);

  // If active file state holds no valid kids, initialize onboarding wizard flow right away
  if (!activeChild) {
    return (
      <Onboarding 
        currentLanguage={currentLanguage}
        onComplete={handleOnboardingComplete} 
        onExit={profiles.length > 0 ? () => setActiveProfileId(profiles[0].id) : undefined}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#fbf9f8] text-[#1b1c1c] pb-24 font-sans selection:bg-[#4caf50]/20 flex flex-col justify-between">
      
      {/* Top Application Navigation Bar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#fbf9f8] border-b border-[#becab9]/20 h-16 flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-2">
          {/* Menu Drawer Toggle */}
          <button 
            onClick={() => setShowDrawer(true)}
            className="p-2 -ml-2 text-[#3f4a3c] rounded-full hover:bg-[#f5f3f3] transition-colors active-press cursor-pointer"
            title={currentLanguage === 'ms' ? 'Menu Utama' : 'Main Menu'}
          >
            <Menu className="w-5 h-5 text-[#006e1c]" />
          </button>
          
          {/* Logo Title */}
          <h1 className="font-headline text-lg sm:text-2xl font-extrabold text-[#006e1c] tracking-tight flex items-center gap-1.5">
            <Baby className="w-5 h-5" />
            <span>ChildBowl</span>
          </h1>
        </div>

        {/* Dynamic Activity actions */}
        <div className="flex items-center gap-2.5">
          
          {/* Global Toggle Selector inside header */}
          <div className="flex items-center gap-1 bg-white border border-[#becab9]/40 rounded-full px-2.5 py-1 shadow-sm shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#006e1c]" />
            <select 
              value={currentLanguage} 
              onChange={(e) => handleLanguageChange(e.target.value as Language)}
              className="text-[10px] sm:text-[11px] font-bold text-[#1b1c1c] bg-transparent focus:outline-none border-none pr-1 cursor-pointer"
            >
              <option value="ms">Melayu</option>
              <option value="en">English</option>
            </select>
          </div>

          {/* Toggle notifications drawer */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-[#3f4a3c] rounded-full hover:bg-[#f5f3f3] transition-colors active-press relative cursor-pointer"
              title={currentLanguage === 'ms' ? 'Notifikasi' : 'Notifications'}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff9800] rounded-full animate-bounce" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 bg-white border border-[#becab9]/30 rounded-2xl p-4 shadow-xl w-72 z-[60] space-y-3 animate-in slide-in-from-top-3 duration-200">
                <div className="flex justify-between items-center border-b pb-2 border-[#becab9]/20">
                  <h4 className="font-headline text-xs font-black uppercase text-[#1b1c1c]">{t.smartNotif}</h4>
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="text-xs text-[#006e1c] font-black hover:underline"
                  >
                    {t.close}
                  </button>
                </div>
                
                <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1 text-left">
                  {notificationList.map(n => (
                    <div key={n.id} className="text-xs space-y-0.5 border-b pb-2 last:border-0 border-[#becab9]/10">
                      <p className="font-black text-[#1b1c1c]">{n.title}</p>
                      <p className="text-[#3f4a3c] leading-normal font-medium">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar preset */}
          <div 
            onClick={() => setActiveTab('profile')}
            className="w-8 h-8 rounded-full bg-[#ffb870] overflow-hidden shadow-inner cursor-pointer active-press border-2 border-[#006e1c]/10"
            title={currentLanguage === 'ms' ? 'Profil' : 'Profile Settings'}
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZDFDfCuI1eKguuiad3g8Ncc_8mRAR4F_5B3oEwvmHLD-T7vDoe-9aNmKsI4-BrNMqsUqTeHYIucMDM2JG_7-ZL3WaWxmCWrmGLmJJXjMDiDXzfUQJiAJP0eQZ36tjw-MHLFHduGplG93gVDAIdkV2TcjUFLENZUfFCYCD4vSWWHnOvye6QseKopFV4dWedHvnTey9BmhcSt6RYsvh-ocEkKX6PXRBNCKn72IXH23TbBg3fz8NcDctX9A-mW1uv7u28XDqaN3uJdLK" 
              alt="Profil Ibu Malaysia" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      {/* Main tab workspace container */}
      <main className="flex-grow pt-20 px-5 max-w-lg sm:max-w-xl mx-auto w-full">
        {activeTab === 'meals' && (
          <MealsTab 
            currentLanguage={currentLanguage}
            child={activeChild}
            meals={mealsState}
            onSwapMeal={handleSwapMeal}
            onToggleEaten={handleToggleEaten}
          />
        )}

        {activeTab === 'growth' && (
          <GrowthTab 
            currentLanguage={currentLanguage}
            child={activeChild}
            growthHistory={growthState}
            intakeLogs={intakeState}
            isPremium={isPremium}
            onUpgradePrompt={() => setActiveTab('profile')}
            onAddGrowthEntry={handleAddGrowthEntry}
            onAddIntakeLog={handleAddIntakeLog}
            onDeleteIntakeLog={handleDeleteIntakeLog}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileTab 
            currentLanguage={currentLanguage}
            childrenList={profiles}
            activeProfileId={activeProfileId}
            isPremium={isPremium}
            onSelectProfile={setActiveProfileId}
            onDeleteProfile={handleDeleteProfile}
            onAddNewChild={handleTriggerNewChild}
            onUpgradeStatus={handleUpgradeStatus}
            loggedInUserEmail={loggedInUser}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Persistent Bottom Tab Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-20 px-4 pb-safe bg-white border-t border-[#becab9]/20 z-50 rounded-t-2xl shadow-sm max-w-lg sm:max-w-xl mx-auto left-1/2 -translate-x-1/2">
        <button 
          onClick={() => setActiveTab('meals')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 hover:bg-[#f5f3f3] rounded-xl transition-all cursor-pointer active-press max-w-[80px] w-full ${
            activeTab === 'meals' ? 'text-[#006e1c] font-black font-headline' : 'text-[#3f4a3c]'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-bold">{t.tabHome}</span>
        </button>

        <button 
          onClick={() => setActiveTab('meals')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all cursor-pointer active-press max-w-[80px] w-full ${
            activeTab === 'meals' 
              ? 'bg-[#4caf50]/20 text-[#006e1c] font-black' 
              : 'text-[#3f4a3c] hover:bg-[#f5f3f3] rounded-xl'
          }`}
        >
          <Utensils className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-bold">{t.tabMeals}</span>
        </button>

        <button 
          onClick={() => setActiveTab('growth')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 hover:bg-[#f5f3f3] rounded-xl transition-all cursor-pointer active-press max-w-[80px] w-full ${
            activeTab === 'growth' ? 'text-[#006e1c] font-black font-headline' : 'text-[#3f4a3c]'
          }`}
        >
          <TrendingUp className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-bold">{t.tabGrowth}</span>
        </button>

        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 hover:bg-[#f5f3f3] rounded-xl transition-all cursor-pointer active-press max-w-[80px] w-full ${
            activeTab === 'profile' ? 'text-[#006e1c] font-black font-headline' : 'text-[#3f4a3c]'
          }`}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-bold">{t.tabProfile}</span>
        </button>
      </nav>

      {/* Main Drawer Shell Navigation Panel */}
      {showDrawer && (
        <div className="fixed inset-0 z-[110] flex animate-in fade-in duration-200">
          {/* Backdrop overlay */}
          <div 
            onClick={() => setShowDrawer(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-[1.5px]" 
          />

          {/* Drawer contents */}
          <div className="relative bg-[#fbf9f8] w-72 max-w-[80%] h-full p-6 flex flex-col justify-between shadow-2xl border-r border-[#becab9]/20 animate-in slide-in-from-left duration-300">
            <div className="space-y-6">
              {/* Profile brand info */}
              <div className="flex justify-between items-center border-b pb-4 border-[#becab9]/20">
                <div className="flex items-center gap-2">
                  <Baby className="w-6 h-6 text-[#006e1c]" />
                  <span className="font-headline font-black text-[#006e1c] text-lg sm:text-xl">ChildBowl App</span>
                </div>
                <button 
                  onClick={() => setShowDrawer(false)}
                  className="p-1 rounded-full text-[#6f7a6b] hover:bg-[#f5f3f3]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Kid switching shortcuts inside sidebar */}
              <div className="space-y-3 text-left">
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#3f4a3c] block font-headline">
                  {t.switchProfileLabel}
                </span>
                
                {profiles.map(p => (
                  <button 
                    key={p.id}
                    onClick={() => {
                      setActiveProfileId(p.id);
                      setShowDrawer(false);
                    }}
                    className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left text-xs font-semibold ${
                      p.id === activeProfileId 
                        ? 'border-[#006e1c] bg-[#4caf50]/5 text-[#006e1c]' 
                        : 'border-[#becab9]/40 bg-white hover:border-[#4caf50]'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-headline">
                      <Baby className="w-4 h-4 text-[#006e1c]" />
                      {p.name}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ))}

                <button 
                  onClick={handleTriggerNewChild}
                  className="w-full py-2.5 border border-dashed border-[#006e1c] text-[#006e1c] font-black rounded-xl text-xs flex items-center justify-center gap-1 hover:bg-[#006e1c]/5"
                >
                  <Plus className="w-3.5 h-3.5" /> {t.newChildBtn}
                </button>
              </div>

              {/* Shortcut Navigation links inside the drawer */}
              <div className="space-y-1 pt-4 border-t border-[#becab9]/20 text-left">
                <button 
                  onClick={() => {
                    setActiveTab('meals');
                    setShowDrawer(false);
                  }}
                  className="w-full text-left font-headline text-xs p-3 font-extrabold rounded-xl text-[#1b1c1c] hover:bg-[#f5f3f3] flex items-center gap-2"
                >
                  <Utensils className="w-4 h-4 text-[#006e1c]" /> {t.tabMeals}
                </button>
                <button 
                  onClick={() => {
                    setActiveTab('growth');
                    setShowDrawer(false);
                  }}
                  className="w-full text-left font-headline text-xs p-3 font-extrabold rounded-xl text-[#1b1c1c] hover:bg-[#f5f3f3] flex items-center gap-2"
                >
                  <TrendingUp className="w-4 h-4 text-[#006e1c]" /> {t.tabGrowth}
                </button>
                <button 
                  onClick={() => {
                    setActiveTab('profile');
                    setShowDrawer(false);
                  }}
                  className="w-full text-left font-headline text-xs p-3 font-extrabold rounded-xl text-[#1b1c1c] hover:bg-[#f5f3f3] flex items-center gap-2"
                >
                  <Award className="w-4 h-4 text-[#8b5000]" /> {t.sidebarPremium}
                </button>
              </div>
            </div>

            {/* Sidebar credit information */}
            <div className="border-t pt-4 border-[#becab9]/20 text-[10px] text-[#3f4a3c] space-y-1 opacity-90 select-none text-left">
              <div className="flex items-center gap-1 font-bold text-[#006e1c]">
                <Sparkles className="w-3 h-3 text-[#ff9800]" /> 
                <span>Malaysian Pediatric Gold Standards</span>
              </div>
              <p>© 2026 ChildBowl. {currentLanguage === 'ms' ? 'Hak Cipta Terpelihara.' : 'All Rights Reserved.'}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
