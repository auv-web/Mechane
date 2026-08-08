import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Volume2, Moon, Sun, Sparkles, Target } from 'lucide-react';
import { playCorrectSound } from '../lib/soundEffects';

export function SettingsView({ onBack, theme, onToggleTheme, onChangeTheme, onDeleteAccount, dailyGoalXp, onUpdateDailyGoal }: any) {
  const [notifications, setNotifications] = useState(
    () => localStorage.getItem("mechane_notifications_enabled") !== "false"
  );
  const [notificationBlocked, setNotificationBlocked] = useState(
    () => typeof Notification !== "undefined" && Notification.permission === "denied"
  );
  const [sound, setSound] = useState(
    () => localStorage.getItem("mechane_sound_effects_enabled") !== "false"
  );
  const [showPrivacySettings, setShowPrivacySettings] = useState(false);
  const [publicProfile, setPublicProfile] = useState(
    () => localStorage.getItem("mechane_public_profile") !== "false"
  );
  const [shareData, setShareData] = useState(
    () => localStorage.getItem("mechane_share_analytics") === "true"
  );
  const [isDeleting, setIsDeleting] = useState(false);

  const toggleNotifications = async () => {
    const next = !notifications;
    setNotifications(next);
    localStorage.setItem("mechane_notifications_enabled", String(next));

    if (next && typeof Notification !== "undefined" && Notification.permission === "default") {
      const permission = await Notification.requestPermission();
      setNotificationBlocked(permission === "denied");
    } else if (next && typeof Notification !== "undefined") {
      setNotificationBlocked(Notification.permission === "denied");
    }
  };

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    localStorage.setItem("mechane_sound_effects_enabled", String(next));
    if (next) playCorrectSound();
  };

  const togglePublicProfile = () => {
    const next = !publicProfile;
    setPublicProfile(next);
    localStorage.setItem("mechane_public_profile", String(next));
  };

  const toggleShareData = () => {
    const next = !shareData;
    setShareData(next);
    localStorage.setItem("mechane_share_analytics", String(next));
  };

  const handleDeleteAccount = async () => {
    if (isDeleting) return;
    const confirmed = window.confirm(
      "This permanently deletes your progress, XP, streak, and profile data. This cannot be undone. Continue?"
    );
    if (!confirmed) return;
    setIsDeleting(true);
    try {
      if (onDeleteAccount) await onDeleteAccount();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex-1 bg-[#0F172A] relative pt-8 pb-28 px-4 md:p-12 overflow-y-auto w-full text-white flex flex-col items-center">
      <div className="max-w-2xl w-full">
        <button
          onClick={onBack}
          className="text-white/40 hover:text-white mb-8 text-sm font-bold uppercase tracking-widest transition-colors"
        >
          ← Back to Dashboard
        </button>

        <h2 className="text-3xl font-light tracking-tight mb-8 flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-white/50" />
          Settings
        </h2>

        <div className="space-y-4">
          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-1 text-white/90">Visual Theme</h3>
              <p className="text-xs text-white/50 font-medium">Select your preferred workspace styling aesthetic</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onToggleTheme ? onToggleTheme('glass') : onChangeTheme ? onChangeTheme('glass') : null}
                className={`px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-1.5 cursor-pointer ${theme === 'glass' ? 'bg-white text-black border-white shadow-lg' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/70'}`}
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                Glass
              </button>
              <button
                onClick={() => onToggleTheme ? onToggleTheme('cosmic') : onChangeTheme ? onChangeTheme('cosmic') : null}
                className={`px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-1.5 cursor-pointer ${theme === 'cosmic' ? 'bg-purple-600 border-purple-500 text-white shadow-lg' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/70'}`}
              >
                <Moon className="w-3.5 h-3.5 text-purple-300" />
                Cosmic
              </button>
              <button
                onClick={() => onToggleTheme ? onToggleTheme('night') : onChangeTheme ? onChangeTheme('night') : null}
                className={`px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-1.5 cursor-pointer ${theme === 'night' ? 'bg-blue-950 border-blue-500 text-white ring-2 ring-white/10 shadow-lg' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/70'}`}
              >
                <span>❄️</span>
                Night Mode
              </button>
              <button
                onClick={() => onToggleTheme ? onToggleTheme('light') : onChangeTheme ? onChangeTheme('light') : null}
                className={`px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-1.5 cursor-pointer ${theme === 'light' ? 'bg-amber-500 border-amber-400 text-white shadow-lg ring-2 ring-amber-300/30' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/70'}`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-100" />
                Light Mode
              </button>
            </div>
          </div>

          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-1 text-white/90 flex items-center gap-2">
                <Bell className="w-4 h-4 text-blue-400" /> Notifications
              </h3>
              <p className="text-xs text-white/50 font-medium">Daily practice reminders and streak alerts</p>
              {notifications && notificationBlocked && (
                <p className="text-xs text-amber-400 font-medium mt-1">Blocked in your browser — enable notifications for this site to receive alerts.</p>
              )}
            </div>
            <button
              onClick={toggleNotifications}
              className={`w-14 h-8 rounded-full p-1 transition-colors ${notifications ? 'bg-blue-500' : 'bg-white/10'}`}
            >
              <div className={`w-6 h-6 rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-1 text-white/90 flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-purple-400" /> Sound Effects
              </h3>
              <p className="text-xs text-white/50 font-medium">In-lesson feedback and completion sounds</p>
            </div>
            <button
              onClick={toggleSound}
              className={`w-14 h-8 rounded-full p-1 transition-colors ${sound ? 'bg-purple-500' : 'bg-white/10'}`}
            >
              <div className={`w-6 h-6 rounded-full bg-white transition-transform ${sound ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-1 text-white/90 flex items-center gap-2">
                <Target className="w-4 h-4 text-orange-400" /> Daily XP Goal
              </h3>
              <p className="text-xs text-white/50 font-medium">Target XP to earn each day</p>
            </div>
            <div className="flex items-center gap-3">
              <input 
                type="range" 
                min="10" 
                max="200" 
                step="10" 
                value={dailyGoalXp || 50} 
                onChange={(e) => onUpdateDailyGoal?.(Number(e.target.value))}
                className="w-32 accent-orange-500"
              />
              <span className="text-white font-bold font-mono min-w-[3rem] text-right">{dailyGoalXp || 50} XP</span>
            </div>
          </div>

          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-1 text-white/90 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-400" /> Privacy & Security
                </h3>
                <p className="text-xs text-white/50 font-medium">Manage account data and session constraints</p>
              </div>
              <button 
                onClick={() => setShowPrivacySettings(!showPrivacySettings)}
                className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors bg-transparent font-bold text-sm tracking-wide text-white"
              >
                {showPrivacySettings ? 'Close' : 'Manage'}
              </button>
            </div>
            
            {showPrivacySettings && (
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-6 animate-in slide-in-from-top-4 fade-in duration-300">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-white/90 mb-1">Public Profile</h4>
                    <p className="text-xs text-white/50">Allow other users to see your achievements and XP</p>
                  </div>
                  <button
                    onClick={togglePublicProfile}
                    className={`w-12 h-6 rounded-full p-1 transition-colors shrink-0 ${publicProfile ? 'bg-green-500' : 'bg-white/10'}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${publicProfile ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-white/90 mb-1">Share Analytics Data</h4>
                    <p className="text-xs text-white/50">Help us improve by sharing anonymous usage data</p>
                  </div>
                  <button
                    onClick={toggleShareData}
                    className={`w-12 h-6 rounded-full p-1 transition-colors shrink-0 ${shareData ? 'bg-green-500' : 'bg-white/10'}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${shareData ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleDeleteAccount}
                    disabled={isDeleting}
                    className="text-sm font-bold text-red-400 hover:text-red-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isDeleting ? 'Deleting...' : 'Delete Account & Data'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
