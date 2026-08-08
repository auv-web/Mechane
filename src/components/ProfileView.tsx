import React, { useState, useEffect } from 'react';
import { User, LogOut, Medal, Edit2, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function ProfileView({ xp, streak, inventory, onBack, onSignOut, session, onAvatarUpdate }: any) {
  const userId = session?.user?.id || 'guest';
  const storageKey = `mechane_username_${userId}`;

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(() => {
    return localStorage.getItem(storageKey) || 'Student Engineer';
  });
  const [editName, setEditName] = useState(name);
  const avatarStorageKey = `mechane_avatar_${userId}`;
  const [avatarUrl, setAvatarUrl] = useState(() => {
    return localStorage.getItem(avatarStorageKey) || '';
  });

  useEffect(() => {
    const currentName = localStorage.getItem(storageKey) || 'Student Engineer';
    setName(currentName);
    setEditName(currentName);
    
    const currentAvatar = localStorage.getItem(avatarStorageKey) || '';
    setAvatarUrl(currentAvatar);
  }, [storageKey, avatarStorageKey]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        setAvatarUrl(base64String);
        localStorage.setItem(avatarStorageKey, base64String);
        if (onAvatarUpdate) onAvatarUpdate(base64String);
        
        if (session && supabase) {
          try {
            // Try to update with avatar_url column (if schema is updated)
            const { error: avatarErr } = await supabase.from('profiles').upsert({
              id: session.user.id,
              updated_at: new Date(),
              xp: xp,
              inventory: inventory,
              streak: streak,
              username: name,
              avatar_url: base64String
            });
          } catch (e) {
            console.error("Failed to sync avatar to Supabase", e);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const saveName = async () => {
    const newName = editName.trim() || 'Student Engineer';
    setName(newName);
    localStorage.setItem(storageKey, newName);
    setIsEditing(false);

    if (session && supabase) {
      try {
        // Try to update with username column (and avatar_url)
        const { error: userErr } = await supabase.from('profiles').upsert({
          id: session.user.id,
          updated_at: new Date(),
          xp: xp,
          inventory: inventory,
          streak: streak,
          username: newName,
          avatar_url: avatarUrl
        });

        if (userErr && userErr.message.includes("avatar_url")) {
          // Fallback if avatar_url isn't supported yet
          const { error: fallbackErr } = await supabase.from('profiles').upsert({
            id: session.user.id,
            updated_at: new Date(),
            xp: xp,
            inventory: inventory,
            streak: streak,
            username: newName,
          });

          if (fallbackErr) {
             // Fallback if the column is not yet present on their remote tables
            await supabase.from('profiles').upsert({
              id: session.user.id,
              updated_at: new Date(),
              xp: xp,
              inventory: inventory,
              streak: streak,
            });
          }
        }
      } catch (e) {
        console.error("Failed to sync username to Supabase profile", e);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveName();
    } else if (e.key === 'Escape') {
      setEditName(name);
      setIsEditing(false);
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

        <h2 className="text-3xl font-light tracking-tight mb-12">User Profile</h2>

        <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-8 mb-8 flex flex-col items-center shadow-2xl">
          <input 
            type="file" 
            id="avatar-upload" 
            accept="image/*" 
            className="hidden" 
            onChange={handleAvatarUpload} 
          />
          {inventory && inventory.includes('frame-gold') ? (
            <div 
              className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-500 to-amber-600 border-4 border-yellow-400 flex items-center justify-center mb-6 shadow-xl relative cursor-pointer group hover:scale-105 transition-transform"
              onClick={() => document.getElementById('avatar-upload')?.click()}
            >
              <div className="absolute inset-0 rounded-full flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <Edit2 className="w-6 h-6 text-white" />
              </div>
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover rounded-full" />
              ) : (
                <User className="w-12 h-12 text-yellow-100" />
              )}
              <div className="absolute -top-1.5 -right-1.5 bg-yellow-500 text-white rounded-full p-1 border border-yellow-300 shadow-[0_0_10px_rgba(234,179,8,0.5)] z-20">
                <Medal className="w-3 h-3" />
              </div>
            </div>
          ) : (
            <div 
              className="w-24 h-24 rounded-full bg-gradient-to-tr from-green-500 to-emerald-600 border-4 border-[#0F172A] flex items-center justify-center mb-6 shadow-xl relative cursor-pointer group hover:scale-105 transition-transform overflow-hidden"
              onClick={() => document.getElementById('avatar-upload')?.click()}
            >
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <Edit2 className="w-6 h-6 text-white" />
              </div>
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-12 h-12 text-white" />
              )}
            </div>
          )}
          
          <div className="flex items-center gap-3 mb-2 h-10">
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  className="bg-white/10 border border-blue-500 rounded-lg px-3 py-1 text-xl font-bold text-white w-48 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="Enter your name"
                />
                <button
                  onClick={saveName}
                  className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors"
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 group">
                <h3 className="text-xl font-bold">{name}</h3>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1.5 rounded-lg text-white/30 hover:text-white/80 hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          
          <p className="text-white/50 text-sm font-medium mb-6">Learning Robotics & Code</p>

          <div className="flex w-full gap-4 max-w-md">
            <div className="flex-1 bg-white/5 rounded-2xl p-4 text-center border border-white/5">
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-1">Total XP</p>
              <p className="text-2xl font-mono text-blue-400">{xp}</p>
            </div>
            <div className="flex-1 bg-white/5 rounded-2xl p-4 text-center border border-white/5">
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-1">Current Streak</p>
              <p className="text-2xl font-mono text-orange-400">{streak} 🔥</p>
            </div>
          </div>
        </div>

        <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-8 mb-8">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2 text-white/60">
            <Medal className="w-4 h-4 text-yellow-500" />
            Inventory & Tags
          </h3>
          {inventory && inventory.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {inventory.map((item: string, idx: number) => {
                let displayName = item;
                let colorClass = "bg-white/5 border-white/10 text-white/80";
                if (item === "freeze") {
                  displayName = "❄️ Streak Freeze Active";
                  colorClass = "bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.1)] animate-pulse";
                } else if (item === "theme-cosmic") {
                  displayName = "🌌 Cosmic Theme Active";
                  colorClass = "bg-purple-500/10 border-purple-500/30 text-purple-400";
                } else if (item === "frame-gold") {
                  displayName = "👑 Gold Avatar Frame";
                  colorClass = "bg-yellow-500/10 border-yellow-500/30 text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.15)]";
                }
                return (
                  <div key={idx} className={`px-4 py-2 rounded-full border text-sm font-bold ${colorClass}`}>
                    {displayName}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm font-medium text-white/40">Your inventory is empty. Complete lessons and visit the store to earn badges!</p>
          )}
        </div>

        <button
          onClick={onSignOut}
          className="flex items-center justify-center gap-2 w-full py-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 font-bold hover:bg-red-500/20 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          SIGN OUT
        </button>
      </div>
    </div>
  );
}
