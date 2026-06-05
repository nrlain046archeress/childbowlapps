/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Baby, 
  Lock, 
  Mail, 
  Sparkles, 
  Globe, 
  ArrowRight, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface AuthScreenProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  onLoginSuccess: (email: string, isPremium: boolean) => void;
}

export default function AuthScreen({
  currentLanguage,
  onLanguageChange,
  onLoginSuccess
}: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const t = TRANSLATIONS[currentLanguage];

  const handleDemoLogin = () => {
    // Standard Malaysian demo profile
    const demoEmail = 'ibu_sarah@gmail.com';
    const demoPass = 'sarah123';
    
    // Check if user registry exists in localStorage
    const storedUsersStr = localStorage.getItem('childbowl_registered_users');
    let users = storedUsersStr ? JSON.parse(storedUsersStr) : [];
    
    const exists = users.find((u: any) => u.email.toLowerCase() === demoEmail.toLowerCase());
    if (!exists) {
      users.push({ email: demoEmail, password: demoPass, isPremium: true });
      localStorage.setItem('childbowl_registered_users', JSON.stringify(users));
    }
    
    // Log in as demo user with Premium activated for instant high-fidelity exploration
    onLoginSuccess(demoEmail, true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg(t.loginError);
      return;
    }

    const storedUsersStr = localStorage.getItem('childbowl_registered_users');
    let users = storedUsersStr ? JSON.parse(storedUsersStr) : [];

    if (isSignUp) {
      // Sign Up flow
      const userExists = users.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
      if (userExists) {
        setErrorMsg(t.userExist);
        return;
      }

      users.push({ email, password, isPremium: false });
      localStorage.setItem('childbowl_registered_users', JSON.stringify(users));
      
      setSuccessMsg(t.signUpSuccess);
      setIsSignUp(false);
      setPassword('');
    } else {
      // Sign In flow
      const foundUser = users.find(
        (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (foundUser) {
        onLoginSuccess(foundUser.email, foundUser.isPremium);
      } else {
        // Allow automatic user creation or check demo defaults
        if (email.toLowerCase() === 'ibu_sarah@gmail.com' && password === 'sarah123') {
          onLoginSuccess(email, true);
        } else {
          setErrorMsg(t.loginError);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf9f8] flex flex-col justify-between p-5 selection:bg-[#4caf50]/20">
      
      {/* Top Header & Language Selector */}
      <header className="max-w-md w-full mx-auto flex justify-between items-center py-3">
        <div className="flex items-center gap-1.5">
          <div className="bg-[#006e1c] text-white p-1 rounded-lg">
            <Baby className="w-5 h-5" />
          </div>
          <span className="font-headline font-black text-[#006e1c] text-lg sm:text-xl tracking-tight">ChildBowl</span>
        </div>

        {/* Translation Choice Language Picker */}
        <div className="flex items-center gap-1.5 bg-white border border-[#becab9]/40 rounded-full px-2.5 py-1 shadow-sm">
          <Globe className="w-3.5 h-3.5 text-[#006e1c]" />
          <select 
            value={currentLanguage} 
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="text-[11px] font-bold text-[#1b1c1c] bg-transparent focus:outline-none border-none pr-1 cursor-pointer"
          >
            <option value="ms">Melayu</option>
            <option value="en">English</option>
          </select>
        </div>
      </header>

      {/* Main Form Centerpiece */}
      <main className="max-w-md w-full mx-auto bg-white rounded-2xl border border-[#becab9]/30 p-6 sm:p-7 shadow-md space-y-6 animate-in fade-in duration-300">
        
        {/* Banner with modern local branding */}
        <div className="text-center space-y-1">
          <span className="inline-flex items-center gap-1 text-[10px] font-black tracking-widest text-[#006e1c] uppercase bg-[#4caf50]/10 px-2.5 py-0.5 rounded-full">
            <Sparkles className="w-3 h-3 text-[#ff9800]" /> {t.goldStandard}
          </span>
          <h2 className="font-headline text-xl sm:text-2xl font-extrabold text-[#1b1c1c]">
            {isSignUp ? t.signUp : t.welcomeBack}
          </h2>
          <p className="text-[#3f4a3c] text-xs leading-relaxed max-w-xs mx-auto font-medium">
            {t.tagline}
          </p>
        </div>

        {/* Form elements */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {errorMsg && (
            <div className="p-3 bg-[#ba1a1a]/10 border border-[#ba1a1a]/30 text-[#ba1a1a] rounded-xl text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-[#4caf50]/10 border border-[#4caf50]/30 text-[#006e1c] rounded-xl text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#3f4a3c] uppercase tracking-wider">{t.email}</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#6f7a6b]">
                <Mail className="w-4 h-4" />
              </span>
              <input 
                type="text" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isSignUp ? 'contoh@gmail.com' : 'ibu_sarah@gmail.com'}
                className="w-full pl-9 pr-4 py-2.5 bg-[#fbf9f8] border border-[#becab9]/40 rounded-xl text-sm focus:border-[#006e1c] focus:ring-1 focus:ring-[#006e1c] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#3f4a3c] uppercase tracking-wider">{t.password}</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#6f7a6b]">
                <Lock className="w-4 h-4" />
              </span>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-4 py-2.5 bg-[#fbf9f8] border border-[#becab9]/40 rounded-xl text-sm focus:border-[#006e1c] focus:ring-1 focus:ring-[#006e1c] focus:outline-none"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full h-11 bg-[#006e1c] hover:bg-[#005313] text-white font-black font-headline text-sm rounded-full flex items-center justify-center gap-1 shadow-lg shadow-[#006e1c]/15 active-press transition-colors cursor-pointer"
          >
            <span>{isSignUp ? t.signUp : t.login}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Divider & Switch Flow options */}
        <div className="space-y-4">
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-[#becab9]/25 hover:border-gray-300"></div>
            <span className="flex-shrink mx-3 text-[10px] text-[#3f4a3c] font-bold uppercase tracking-wider">ATAU</span>
            <div className="flex-grow border-t border-[#becab9]/25 hover:border-gray-300"></div>
          </div>

          {/* Quick Demo Assist */}
          <div className="bg-[#ffdcbe]/25 border border-[#ffb870]/20 rounded-xl p-3.5 text-center space-y-2">
            <div className="text-xs font-bold text-[#8b5000] flex justify-center items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#ff9800] fill-[#ff9800]/10 animate-pulse" />
              <span>{t.demoUser}</span>
            </div>
            <p className="text-[10px] text-[#3f4a3c] leading-normal font-medium">
              E-Mel: <span className="font-bold text-gray-800">ibu_sarah@gmail.com</span><br/>
              Kata Laluan: <span className="font-bold text-gray-800">sarah123</span>
            </p>
            <button 
              onClick={handleDemoLogin}
              className="px-4 py-1.5 bg-white border border-[#ffb870]/45 rounded-full text-[11px] font-black text-[#8b5000] hover:bg-[#ffb870]/10 transition-colors active-press cursor-pointer"
            >
              {t.useDemo}
            </button>
          </div>

          {/* Alternating choice tabs */}
          <div className="text-center">
            <button 
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className="text-xs font-bold text-[#006e1c] hover:underline cursor-pointer"
            >
              {isSignUp ? t.haveAccount : t.noAccount}
            </button>
          </div>
        </div>

      </main>

      {/* Trust Footnotes */}
      <footer className="text-center font-headline text-[10px] text-[#6f7a6b] font-bold py-1 select-none">
        {t.goldStandard} • {t.copyright}
      </footer>

    </div>
  );
}
