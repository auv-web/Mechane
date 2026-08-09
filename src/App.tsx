import React, { useState } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";
import { CodeBits } from "./components/CodeBits";
import {
  ArrowRight,
  Check,
  X,
  Lock,
  Target,
  Crown,
  ShoppingCart,
  ExternalLink,
  Code2,
  MessageSquare,
  BookOpen,
  Zap,
  AlertTriangle,
  User,
  Settings,
  Hexagon,
  Terminal,
  Cpu,
  Palette,
  Flame,
  Server,
  Database,
  Headphones,
  Volume2,
  UserPlus,
  UserMinus,
  Menu,
  Search,
} from "lucide-react";

import { supabase } from "./lib/supabase";
import { noiseGenerator } from "./lib/noiseGenerator";
import { playCorrectSound, playIncorrectSound, playCompleteSound } from "./lib/soundEffects";
import { fonts, getThemeColors, getTrackAccent } from "./lib/designTokens";
import {
  SpikeMoveBlock,
  SpikeWaitBlock,
  SpikeIfElseBlock,
  SpikeMyBlock,
  EV3ActionBlock,
  EV3VariableBlock,
  SpikeColorSensorBlock,
  SpikeButtonMenuBlock,
  SpikeStallDetectionBlock,
  SpikeDataListBlock,
  EV3MissionMenuBlock,
  EV3LineTrackerBlock,
  RITiltEventBlock,
  RILightMatrixBlock,
  RIDistanceTriggerBlock,
} from "./components/ScratchBlocks";
import spikeMovementImg from "./assets/images/spike_movement_block_1781272329221.jpg";
import spikeWaitImg from "./assets/images/spike_wait_block_1781272346839.jpg";
import spikeIfElseImg from "./assets/images/spike_ifelse_block_1781272361189.jpg";
import spikeMyblockImg from "./assets/images/spike_myblock_1781272374535.jpg";
import ev3MoveSteeringImg from "./assets/images/ev3_move_steering_1781272393321.jpg";
import ev3VariablesImg from "./assets/images/ev3_variables_1781272405980.jpg";
import { LandingPage } from "./components/LandingPage";
import { MechaneLogoMark } from "./components/MechaneLogoMark";

import { AuthPage } from "./components/AuthPage";
import { ProfileView } from "./components/ProfileView";
import { SettingsView } from "./components/SettingsView";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { TRACK_DATA } from "./data/courses";

const SafeChart = ({ children, width, height }: any) => {
  if (!width || !height || width <= 0 || height <= 0) return null;
  return React.cloneElement(children, { width, height });
};

const BLOCK_COMPONENTS: Record<string, React.FC> = {
  SpikeMoveBlock, SpikeWaitBlock, SpikeIfElseBlock, SpikeMyBlock,
  EV3ActionBlock, EV3VariableBlock,
  SpikeColorSensorBlock, SpikeButtonMenuBlock, SpikeStallDetectionBlock,
  SpikeDataListBlock, EV3MissionMenuBlock, EV3LineTrackerBlock,
  RITiltEventBlock, RILightMatrixBlock, RIDistanceTriggerBlock,
};
const IMAGE_MAP: Record<string, string> = {
  "spike-movement": spikeMovementImg, "spike-wait": spikeWaitImg,
  "spike-ifelse": spikeIfElseImg, "spike-myblock": spikeMyblockImg,
  "ev3-move-steering": ev3MoveSteeringImg, "ev3-variables": ev3VariablesImg,
};

const MechaneLogo = ({ isLight }: { isLight?: boolean }) => (
  <div className="flex items-center gap-4 cursor-pointer hover:opacity-90 transition-opacity">
    <MechaneLogoMark isLight={isLight} size="lg" />
    <div className="flex flex-col">
      <span className="text-xl font-bold tracking-tight text-white leading-none">
        MECHANE
      </span>
      <span className="text-[10px] text-blue-400 uppercase tracking-[0.3em] mt-1 font-mono hover:text-blue-300 transition-colors">
        LEARN
      </span>
    </div>
  </div>
);


const TRACK_META: any = {
  "spike-python": {
    color: "text-violet-400",
    bg: "bg-gradient-to-b from-violet-500 to-fuchsia-500",
    glow: "shadow-[0_10px_30px_rgba(139,92,246,0.4)]",
    border: "border-violet-500",
    icon: Terminal,
    label: "SPIKE (PY)",
    line: "from-violet-500/70 via-violet-500/20",
  },
  "spike-scratch": {
    color: "text-fuchsia-400",
    bg: "bg-gradient-to-b from-fuchsia-500 to-pink-500",
    glow: "shadow-[0_10px_30px_rgba(217,70,239,0.4)]",
    border: "border-fuchsia-500",
    icon: Settings,
    label: "SPIKE (BL)",
    line: "from-fuchsia-500/70 via-fuchsia-500/20",
  },
  "ev3-python": {
    color: "text-amber-400",
    bg: "bg-gradient-to-b from-amber-400 to-orange-500",
    glow: "shadow-[0_10px_30px_rgba(245,158,11,0.4)]",
    border: "border-amber-400",
    icon: Terminal,
    label: "EV3 (PY)",
    line: "from-amber-400/70 via-amber-400/20",
  },
  "ev3-scratch": {
    color: "text-orange-400",
    bg: "bg-gradient-to-b from-orange-400 to-red-500",
    glow: "shadow-[0_10px_30px_rgba(249,115,22,0.4)]",
    border: "border-orange-400",
    icon: Hexagon,
    label: "EV3 (BL)",
    line: "from-orange-400/70 via-orange-400/20",
  },
  "robot-inventor": {
    color: "text-teal-400",
    bg: "bg-gradient-to-b from-teal-400 to-cyan-500",
    glow: "shadow-[0_10px_30px_rgba(45,212,191,0.4)]",
    border: "border-teal-400",
    icon: Cpu,
    label: "ROBOT INV.",
    line: "from-teal-400/70 via-teal-400/20",
  },
  "raspberry-pi": {
    color: "text-red-400",
    bg: "bg-gradient-to-b from-red-500 to-rose-600",
    glow: "shadow-[0_10px_30px_rgba(239,68,68,0.4)]",
    border: "border-red-500",
    icon: Server,
    label: "RPI HAT",
    line: "from-red-400/70 via-red-400/20",
  },
  "nxt-platform": {
    color: "text-yellow-400",
    bg: "bg-gradient-to-b from-yellow-400 to-amber-500",
    glow: "shadow-[0_10px_30px_rgba(250,204,21,0.4)]",
    border: "border-yellow-400",
    icon: Database,
    label: "NXT",
    line: "from-yellow-400/70 via-yellow-400/20",
  },
  python: {
    color: "text-blue-400",
    bg: "bg-gradient-to-b from-blue-400 to-indigo-500",
    glow: "shadow-[0_10px_30px_rgba(96,165,250,0.4)]",
    border: "border-blue-400",
    icon: Terminal,
    label: "PYTHON",
    line: "from-blue-400/70 via-blue-400/20",
  },
};

// --- Practice Arena: exercises are pulled live from TRACK_DATA (real course content) ---
// and rotate daily via a date-seeded deterministic shuffle, so today's set is stable all
// day but automatically replaced with a fresh set at midnight.

type PracticeExercise = {
  key: string;
  trackId: string;
  trackLabel: string;
  nodeId: string;
  nodeTitle: string;
  module: string;
  step: any;
};

type PracticeSession = {
  id: string;
  slotIndex: number;
  generation: number;
  trackId: string;
  trackLabel: string;
  topics: string[];
  exercises: PracticeExercise[];
};

const PRACTICE_SLOT_COUNT = 3;

function mulberry32(seed: number) {
  let a = seed | 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFromString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return h;
}

function shuffleSeeded<T>(arr: T[], rng: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getTodayDateStr(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Every real XP gain from completing a lesson/exercise/practice session is logged as a
// dated tag (xp_log:<YYYY-MM-DD>:<amount>) in the same inventory array the app already
// uses for other event tags. This lets the Daily Stats chart show genuine activity
// instead of placeholder numbers, with no database migration needed.
const XP_LOG_RETENTION_DAYS = 30;

export function pruneOldXpLogs(inventory: string[], todayStr: string): string[] {
  const cutoff = new Date(todayStr + "T00:00:00");
  cutoff.setDate(cutoff.getDate() - XP_LOG_RETENTION_DAYS);
  return (inventory || []).filter((tag) => {
    const m = tag.match(/^xp_log:(\d{4}-\d{2}-\d{2}):/);
    if (!m) return true;
    return new Date(m[1] + "T00:00:00") >= cutoff;
  });
}

export function getWeeklyXpData(inventory: string[], today: Date = new Date()): { day: string; xp: number }[] {
  const totals: Record<string, number> = {};
  (inventory || []).forEach((tag) => {
    const m = tag.match(/^xp_log:(\d{4}-\d{2}-\d{2}):(\d+)$/);
    if (m) {
      totals[m[1]] = (totals[m[1]] || 0) + parseInt(m[2], 10);
    }
  });

  const dayLetters = ["S", "M", "T", "W", "T", "F", "S"];
  const result: { day: string; xp: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = getTodayDateStr(d);
    result.push({ day: dayLetters[d.getDay()], xp: totals[key] || 0 });
  }
  return result;
}

export function getTodayXpTotal(inventory: string[], todayStr: string): number {
  let total = 0;
  (inventory || []).forEach((tag) => {
    const m = tag.match(/^xp_log:(\d{4}-\d{2}-\d{2}):(\d+)$/);
    if (m && m[1] === todayStr) total += parseInt(m[2], 10);
  });
  return total;
}

export function buildExercisePool(trackData: any = TRACK_DATA): PracticeExercise[] {
  const pool: PracticeExercise[] = [];
  Object.values(trackData).forEach((track: any) => {
    (track.nodes || []).forEach((node: any) => {
      (node.lessonData?.steps || []).forEach((step: any, stepIdx: number) => {
        if (step.type === "mcq" || step.type === "fill-blank") {
          pool.push({
            key: `${track.id}::${node.id}::${stepIdx}`,
            trackId: track.id,
            trackLabel: track.title,
            nodeId: node.id,
            nodeTitle: node.title,
            module: node.module,
            step,
          });
        }
      });
    });
  });
  return pool;
}

// Practice sessions are keyed by a per-slot "generation" number, not by date.
// A slot's featured track + exercise selection is 100% determined by its generation,
// so it stays completely stable across any number of days/visits until that slot's
// session is actually completed — completion is the only thing that advances the
// generation (see the onComplete handler in the "practice" view), which then produces
// a brand new deterministic set for that slot.
export function getPracticeSlotGenerations(inventory: string[]): number[] {
  const gens = new Array(PRACTICE_SLOT_COUNT).fill(0);
  (inventory || []).forEach((tag) => {
    const m = tag.match(/^practice_gen:(\d+):(\d+)$/);
    if (m) {
      const slot = parseInt(m[1], 10);
      const gen = parseInt(m[2], 10);
      if (slot >= 0 && slot < gens.length) gens[slot] = gen;
    }
  });
  return gens;
}

export function getPracticeSlots(generations: number[], trackData: any = TRACK_DATA): PracticeSession[] {
  const pool = buildExercisePool(trackData);
  const byTrack: Record<string, PracticeExercise[]> = {};
  pool.forEach((ex) => {
    (byTrack[ex.trackId] = byTrack[ex.trackId] || []).push(ex);
  });
  const eligibleTracks = Object.keys(byTrack).filter((t) => byTrack[t].length >= 4);

  const usedTracks: string[] = [];
  return generations.map((gen, slotIndex) => {
    const seedBase = `slot${slotIndex}::gen${gen}`;
    const trackRng = mulberry32(seedFromString(seedBase + "::track"));
    const shuffledTracks = shuffleSeeded(eligibleTracks, trackRng).filter((t) => !usedTracks.includes(t));
    const trackId = shuffledTracks[0] || eligibleTracks[slotIndex % eligibleTracks.length];
    usedTracks.push(trackId);

    const exRng = mulberry32(seedFromString(seedBase + "::exercises::" + trackId));
    const chosen = shuffleSeeded(byTrack[trackId] || [], exRng).slice(0, 5);
    const topics = Array.from(new Set(chosen.map((c) => c.module))).slice(0, 3);
    return {
      id: `slot${slotIndex}`,
      slotIndex,
      generation: gen,
      trackId,
      trackLabel: trackData[trackId]?.title || trackId,
      topics,
      exercises: chosen,
    };
  });
}

export function computeStreakStatus(
  currentStreak: number,
  lastCompleted: string,
  currentInventory: string[],
  isCompletingLesson: boolean
): { 
  newStreak: number; 
  newInventory: string[]; 
  newLastCompleted: string; 
  streakLost: boolean; 
  freezeUsed: boolean 
} {
  const todayStr = getTodayDateStr();
  const defaultRes = {
    newStreak: currentStreak,
    newInventory: currentInventory,
    newLastCompleted: lastCompleted,
    streakLost: false,
    freezeUsed: false
  };

  if (!lastCompleted) {
    if (isCompletingLesson) {
      return { ...defaultRes, newStreak: 1, newLastCompleted: todayStr };
    }
    return { ...defaultRes, newStreak: 0 };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let lastDate = new Date(lastCompleted);
  if (lastCompleted.includes("-") && lastCompleted.split("-").length === 3) {
    const [y, m, d] = lastCompleted.split("-").map(Number);
    lastDate = new Date(y, m - 1, d);
  }
  lastDate.setHours(0, 0, 0, 0);

  const diffTime = today.getTime() - lastDate.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  
  let { newStreak, newInventory, newLastCompleted } = defaultRes;
  let streakLost = false;
  let freezeUsed = false;
  const hasFreeze = currentInventory.includes("freeze");

  const consumeOneFreeze = (inv: string[]) => {
    const idx = inv.indexOf("freeze");
    if (idx !== -1) {
      const copy = [...inv];
      copy.splice(idx, 1);
      return copy;
    }
    return inv;
  };

  if (isCompletingLesson) {
    if (diffDays <= 0) {
      newStreak = currentStreak; // Already completed today or future date?
      newLastCompleted = todayStr;
    } else if (diffDays === 1) {
      newStreak = currentStreak + 1;
      newLastCompleted = todayStr;
    } else if (diffDays === 2 && hasFreeze) {
      newStreak = currentStreak + 1;
      newInventory = consumeOneFreeze(currentInventory);
      newLastCompleted = todayStr;
      freezeUsed = true;
    } else {
      newStreak = 1;
      newLastCompleted = todayStr;
      streakLost = true;
    }
  } else {
    // Just checking decay on app load
    if (diffDays > 1) {
      if (diffDays === 2 && hasFreeze) {
         // Freeze protects us for yesterday.
         // We consume it, keep our streak, and simulate that we completed yesterday.
         newStreak = currentStreak;
         newInventory = consumeOneFreeze(currentInventory);
         
         const yesterday = new Date(today);
         yesterday.setDate(yesterday.getDate() - 1);
         newLastCompleted = getTodayDateStr(yesterday);
         freezeUsed = true;
      } else {
         // Lost streak
         newStreak = 0;
         streakLost = true;
      }
    }
  }

  return { newStreak, newInventory, newLastCompleted, streakLost, freezeUsed };
}

export default function App() {
  const [activePracticeSession, setActivePracticeSession] = useState<PracticeSession | null>(null);
  const todayStr = React.useMemo(() => getTodayDateStr(), []);
  const [view, setView] = useState(() => {
    if (window.location.pathname.startsWith("/dashboard")) {
      return "dashboard";
    }
    return "landing";
  }); // 'landing', 'dashboard', 'lesson', 'practice'
  const [currentTab, setCurrentTab] = useState("courses"); // courses, practice, leaderboard, store
  const [showLeftSidebar, setShowLeftSidebar] = useState(false);
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const [leaderboardUsers, setLeaderboardUsers] = useState<any[]>([]);
  const [isLoadingLeaderboard, setIsLoadingLeaderboard] = useState(false);
  const [currentTrackId, setCurrentTrackId] = useState("spike-python");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTheme, setActiveTheme] = useState<"glass" | "cosmic" | "night" | "light">(() => {
    try {
      const saved = localStorage.getItem("mechane_theme");
      if (saved === "glass" || saved === "cosmic" || saved === "night" || saved === "light") {
        return saved;
      }
    } catch (e) {}
    return "cosmic";
  });

  React.useEffect(() => {
    try {
      localStorage.setItem("mechane_theme", activeTheme);
      const themeColors = getThemeColors(activeTheme);
      document.documentElement.style.backgroundColor = themeColors.page;
      document.body.style.backgroundColor = themeColors.page;
    } catch (e) {}
  }, [activeTheme]);
  const [isPlayingNoise, setIsPlayingNoise] = useState(false);
  const [showNoiseMenu, setShowNoiseMenu] = useState(false);
  const [selectedNoiseType, setSelectedNoiseType] = useState<"white" | "pink" | "brown">("pink");
  const [noiseVolume, setNoiseVolume] = useState(0.15);
  const [dailyGoalXp, setDailyGoalXp] = useState(() => {
    try {
      return Number(localStorage.getItem("mechane_daily_goal_xp")) || 50;
    } catch {
      return 50;
    }
  });
  const [lastCompletedDate, setLastCompletedDate] = useState(() => {
    try {
      return localStorage.getItem("mechane_last_completed_date") || "";
    } catch {
      return "";
    }
  });
  const [isToastDismissed, setIsToastDismissed] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [authErrorMessage, setAuthErrorMessage] = useState<string | null>(null);
  const [showFreezeToast, setShowFreezeToast] = useState(false);
  const [showResetToast, setShowResetToast] = useState(false);
  const [showDailyGoalToast, setShowDailyGoalToast] = useState<{type: 'close' | 'met'} | null>(null);

  const [xp, setXp] = useState(() => {
    try {
      const saved = localStorage.getItem("mechane_xp");
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });
  const [streak, setStreak] = useState(() => {
    try {
      const saved = localStorage.getItem("mechane_streak");
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });
  const [inventory, setInventory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("mechane_inventory");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [appAvatarUrl, setAppAvatarUrl] = useState(() => {
    const session = supabase.auth.getSession();
    // we don't have session userId synchronously here easily, so we can just wait for useEffect
    return "";
  });

  const currentInventorySafe = Array.isArray(inventory) ? inventory : [];
  const practiceSlotGenerations = React.useMemo(
    () => getPracticeSlotGenerations(currentInventorySafe),
    [currentInventorySafe.join("|")]
  );
  const practiceSessions = React.useMemo(
    () => getPracticeSlots(practiceSlotGenerations),
    [practiceSlotGenerations.join("|")]
  );
  const weeklyXpData = React.useMemo(
    () => getWeeklyXpData(currentInventorySafe),
    [currentInventorySafe.join("|")]
  );
  const todayXpTotal = React.useMemo(
    () => getTodayXpTotal(currentInventorySafe, todayStr),
    [currentInventorySafe.join("|"), todayStr]
  );

  const prevStreak = React.useRef(streak);
  const [animateTrigger, setAnimateTrigger] = useState(0);

  React.useEffect(() => {
    if (streak > prevStreak.current) {
      setAnimateTrigger((prev) => prev + 1);
    }
    prevStreak.current = streak;
  }, [streak]);

  const hasCheckedStreakGuest = React.useRef(false);
  const hasCheckedStreakUser = React.useRef(false);

  const saveDBProfile = async (
    targetXp: number,
    targetInventory: string[],
    targetStreak: number,
    targetLastCompleted: string = lastCompletedDate
  ) => {
    if (!session || !supabase) return;
    try {
      const savedName = localStorage.getItem(`mechane_username_${session.user.id}`) || 'Student Engineer';
      const savedAvatar = localStorage.getItem(`mechane_avatar_${session.user.id}`) || '';

      const payload: any = {
        id: session.user.id,
        updated_at: new Date(),
        xp: targetXp,
        inventory: targetInventory,
        streak: targetStreak,
        username: savedName,
        avatar_url: savedAvatar,
        last_completed_date: targetLastCompleted,
      };

      const { error: errFull } = await supabase.from("profiles").upsert(payload);
      if (errFull) {
        if (errFull.message.includes("last_completed_date")) {
          delete payload.last_completed_date;
          const { error: errNoDate } = await supabase.from("profiles").upsert(payload);
          if (errNoDate) {
            if (errNoDate.message.includes("avatar_url")) {
              delete payload.avatar_url;
              const { error: errNoAvatar } = await supabase.from("profiles").upsert(payload);
              if (errNoAvatar) {
                if (errNoAvatar.message.includes("username")) {
                  delete payload.username;
                  await supabase.from("profiles").upsert(payload);
                }
              }
            } else if (errNoDate.message.includes("username")) {
              delete payload.username;
              await supabase.from("profiles").upsert(payload);
            }
          }
        } else if (errFull.message.includes("avatar_url")) {
          delete payload.avatar_url;
          const { error: errNoAvatar } = await supabase.from("profiles").upsert(payload);
          if (errNoAvatar && errNoAvatar.message.includes("username")) {
            delete payload.username;
            await supabase.from("profiles").upsert(payload);
          }
        } else if (errFull.message.includes("username")) {
          delete payload.username;
          await supabase.from("profiles").upsert(payload);
        } else {
          await supabase.from("profiles").upsert({
            id: session.user.id,
            updated_at: new Date(),
            xp: targetXp,
            inventory: targetInventory,
            streak: targetStreak,
          });
        }
      }
    } catch (e) {
      console.error("Error saving DB profile:", e);
    }
  };

  const checkStreakDecay = async (currentStreak: number, currentInventory: string[], lastCompleted: string, currentXp: number = xp) => {
    if (!lastCompleted) return;
    const { newStreak, newInventory, newLastCompleted, streakLost, freezeUsed } = computeStreakStatus(currentStreak, lastCompleted, currentInventory, false);

    if (streakLost || freezeUsed) {
      setStreak(newStreak);
      setInventory(newInventory);
      setLastCompletedDate(newLastCompleted);
      
      if (freezeUsed) setShowFreezeToast(true);
      if (streakLost) setShowResetToast(true);

      try {
        localStorage.setItem("mechane_inventory", JSON.stringify(newInventory));
        localStorage.setItem("mechane_streak", String(newStreak));
        localStorage.setItem("mechane_last_completed_date", newLastCompleted);
      } catch (e) {}

      await saveDBProfile(currentXp, newInventory, newStreak, newLastCompleted);
    }
  };

  React.useEffect(() => {
    // Guest initial check
    if (!session && !hasCheckedStreakGuest.current) {
      checkStreakDecay(streak, inventory, lastCompletedDate);
      hasCheckedStreakGuest.current = true;
    }
  }, [session, streak, inventory, lastCompletedDate]);

  const hasCheckedNotification = React.useRef(false);
  React.useEffect(() => {
    if (hasCheckedNotification.current) return;
    if (typeof Notification === "undefined") return;
    if (localStorage.getItem("mechane_notifications_enabled") === "false") return;
    if (Notification.permission !== "granted") return;
    if (lastCompletedDate === todayStr) return;
    if (localStorage.getItem("mechane_last_notified_date") === todayStr) return;

    hasCheckedNotification.current = true;
    localStorage.setItem("mechane_last_notified_date", todayStr);
    const body = streak > 0
      ? `You have a ${streak}-day streak going. Complete a lesson today to keep it alive!`
      : "Jump back in and complete a lesson to start your streak.";
    new Notification("Mechane Learn", { body });
  }, [lastCompletedDate, todayStr, streak]);
  const [completedNodes, setCompletedNodes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("mechane_completed_nodes");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activeLessonNode, setActiveLessonNode] = useState<any>(null);
  const [leaderboardFilter, setLeaderboardFilter] = useState("global");

  React.useEffect(() => {
    if (!supabase) return;

    const queryParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const code = queryParams.get("code");
    const accessToken = hashParams.get("access_token");
    const refreshToken = hashParams.get("refresh_token");
    const errorMsg =
      queryParams.get("error_description") ||
      hashParams.get("error_description");

    const isRedirect = !!(code || (accessToken && refreshToken) || errorMsg);

    // Handle PKCE authorization code exchange and auth redirect hash errors
    const handleAuthRedirects = async () => {
      if (errorMsg) {
        setAuthErrorMessage(decodeURIComponent(errorMsg).replace(/\+/g, " "));
        setView("landing");
        const newUrl = window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
        return;
      }

      if (code) {
        try {
          const { data, error } =
            await supabase.auth.exchangeCodeForSession(code);
          if (error) {
            console.error("Error exchanging code for session:", error);
            setAuthErrorMessage(error.message);
            setView("landing");
          } else if (data?.session) {
            setSession(data.session);
            setView("dashboard");
            // Clean URL search parameters
            const newUrl = window.location.pathname;
            window.history.replaceState({}, document.title, newUrl);
          } else {
            setView("landing");
          }
        } catch (e: any) {
          console.error("Failed to exchange code", e);
          setView("landing");
        }
      } else if (accessToken && refreshToken) {
        try {
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (error) {
            console.error("Error setting session from hash:", error);
            setAuthErrorMessage(error.message);
            setView("landing");
          } else if (data?.session) {
            setSession(data.session);
            setView("dashboard");
            // Clean URL parameters
            const newUrl = window.location.pathname;
            window.history.replaceState({}, document.title, newUrl);
          } else {
            setView("landing");
          }
        } catch (e: any) {
          console.error("Failed to set session from hash", e);
          setView("landing");
        }
      }
    };

    if (isRedirect) {
      handleAuthRedirects();
    }

    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setSession(session);
        setView("dashboard");
      } else if (!isRedirect) {
        setView("landing");
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      
      if (_event === "SIGNED_OUT") {
        setXp(0);
        setStreak(0);
        setInventory([]);
        setAppAvatarUrl("");
        setCompletedNodes([]);
        setLastCompletedDate(null);
        setDailyGoalXp(50);
        
        localStorage.removeItem("mechane_xp");
        localStorage.removeItem("mechane_streak");
        localStorage.removeItem("mechane_inventory");
        localStorage.removeItem("mechane_completed_nodes");
        localStorage.removeItem("mechane_last_completed_date");
        localStorage.removeItem("mechane_public_profile");
        localStorage.removeItem("mechane_share_analytics");
      }

      if (session) {
        setView("dashboard");
      } else if (!isRedirect) {
        setView("landing");
        if (window.location.pathname !== "/") {
          window.history.replaceState({}, document.title, "/");
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Sync profile data when session changes
  React.useEffect(() => {
    if (!session || !supabase) return;
    
    const savedAvatarUrl = localStorage.getItem(`mechane_avatar_${session.user.id}`);
    if (savedAvatarUrl) {
      setAppAvatarUrl(savedAvatarUrl);
    }
    
    const fetchProfile = async () => {
      const possibleCols = ["xp", "inventory", "streak", "username", "avatar_url", "last_completed_date"];
      let data: any = null;
      let error: any = null;
      let activeCols = [...possibleCols];

      while (activeCols.length > 0) {
        const { data: qData, error: qErr } = await supabase
          .from("profiles")
          .select(activeCols.join(", "))
          .eq("id", session.user.id)
          .single();

        if (qErr) {
          const isMissingCol = qErr.message.includes("does not exist") || qErr.message.includes("column");
          if (isMissingCol) {
            const missingCol = activeCols.find(col => qErr.message.includes(col));
            if (missingCol) {
              activeCols = activeCols.filter(col => col !== missingCol);
              continue;
            }
          }
          data = null;
          error = qErr;
          break;
        } else {
          data = qData;
          error = null;
          break;
        }
      }

      if (!data) {
        const fb = await supabase
          .from("profiles")
          .select("xp, inventory, streak")
          .eq("id", session.user.id)
          .single();
        data = fb.data;
        error = fb.error;
      }

      if (data && !error) {
        const pfXp = data.xp || 0;
        const pfStreak = data.streak || 0;
        const pfInventory = data.inventory || [];
        const pfUsername = data.username || '';
        const pfAvatarUrl = data.avatar_url || '';
        const pfLastCompleted = data.last_completed_date || '';

        setXp(pfXp);
        setStreak(pfStreak);
        setInventory(pfInventory);
        if (pfLastCompleted) {
          setLastCompletedDate(pfLastCompleted);
        } else {
          setLastCompletedDate(null);
        }
        
        const savedAvatarUrl = localStorage.getItem(`mechane_avatar_${session.user.id}`) || '';
        if (pfAvatarUrl) {
          setAppAvatarUrl(pfAvatarUrl);
        } else if (savedAvatarUrl) {
          setAppAvatarUrl(savedAvatarUrl);
        } else {
          setAppAvatarUrl("");
        }
        
        try {
          localStorage.setItem("mechane_xp", String(pfXp));
          localStorage.setItem("mechane_streak", String(pfStreak));
          localStorage.setItem("mechane_inventory", JSON.stringify(pfInventory));
          if (pfUsername) {
            localStorage.setItem(`mechane_username_${session.user.id}`, pfUsername);
          }
          if (pfAvatarUrl) {
            localStorage.setItem(`mechane_avatar_${session.user.id}`, pfAvatarUrl);
          }
          if (pfLastCompleted) {
            localStorage.setItem("mechane_last_completed_date", pfLastCompleted);
          }
        } catch (e) {}

        if (!hasCheckedStreakUser.current) {
          const finalLastCompletedVal = pfLastCompleted || localStorage.getItem("mechane_last_completed_date") || "";
          checkStreakDecay(pfStreak, pfInventory, finalLastCompletedVal, pfXp);
          hasCheckedStreakUser.current = true;
        }
      } else {
        setXp(0);
        setStreak(0);
        setInventory([]);
        setLastCompletedDate(null);
        setAppAvatarUrl("");
        localStorage.removeItem("mechane_xp");
        localStorage.removeItem("mechane_streak");
        localStorage.removeItem("mechane_inventory");
        localStorage.removeItem("mechane_last_completed_date");
      }
    };
    fetchProfile();
  }, [session]);

  // Fetch leaderboard data from Supabase DB
  React.useEffect(() => {
    if (!supabase) return;
    const fetchLeaderboard = async () => {
      setIsLoadingLeaderboard(true);
      try {
        let { data, error } = await supabase
          .from("profiles")
          .select("id, xp, streak, inventory, username")
          .order("xp", { ascending: false })
          .limit(50);

        if (error && error.message.includes("username")) {
          // Fallback if the database does not have username column yet
          const fb = await supabase
            .from("profiles")
            .select("id, xp, streak, inventory")
            .order("xp", { ascending: false })
            .limit(50);
          data = fb.data;
          error = fb.error;
        }

        if (data && !error) {
          // Map profiles to standard leaderboard list structure
          const mapped = data.map((profile: any, index: number) => {
            let defaultName = `Engineer_${profile.id.substring(0, 4)}`;
            
            // Try to resolve username from local storage if match, or use profile database value
            let nameSource = profile.username;
            if (!nameSource && session && profile.id === session.user.id) {
              nameSource = localStorage.getItem(`mechane_username_${session.user.id}`);
            }
            
            return {
              rank: index + 1,
              id: profile.id,
              name: nameSource || defaultName,
              score: profile.xp || 0,
              streak: profile.streak || 0,
            };
          });
          setLeaderboardUsers(mapped);
        }
      } catch (err) {
        console.error("Error loading database leaderboard data:", err);
      } finally {
        setIsLoadingLeaderboard(false);
      }
    };

    fetchLeaderboard();
  }, [currentTab, session, xp]);

  const updateProgress = async (newXp: number, newInventory: string[], isCompletingLesson: boolean = false) => {
    const xpDelta = newXp - xp;
    
    let oldTodayXp = 0;
    let newTodayXp = 0;
    
    if (isCompletingLesson && xpDelta > 0) {
      const todayForLog = getTodayDateStr();
      oldTodayXp = getTodayXpTotal(inventory, todayForLog);
      
      const withLog = [...(Array.isArray(newInventory) ? newInventory : []), `xp_log:${todayForLog}:${xpDelta}`];
      newInventory = pruneOldXpLogs(withLog, todayForLog);
      
      newTodayXp = getTodayXpTotal(newInventory, todayForLog);
      
      if (oldTodayXp < dailyGoalXp && newTodayXp >= dailyGoalXp) {
        setShowDailyGoalToast({ type: 'met' });
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ffed4a', '#ff7300', '#f59e0b', '#ef4444', '#10b981', '#3b82f6'],
          zIndex: 9999
        });
      } else if (oldTodayXp < dailyGoalXp * 0.8 && newTodayXp >= dailyGoalXp * 0.8 && newTodayXp < dailyGoalXp) {
        setShowDailyGoalToast({ type: 'close' });
      }
    }

    setXp(newXp);
    setInventory(newInventory);
    try {
      localStorage.setItem("mechane_xp", String(newXp));
      localStorage.setItem("mechane_inventory", JSON.stringify(newInventory));
    } catch (e) {}

    const savedLastCompleted = localStorage.getItem("mechane_last_completed_date") || lastCompletedDate || "";
    const { newStreak, newInventory: updatedInv, newLastCompleted, streakLost, freezeUsed } = computeStreakStatus(
      streak, 
      savedLastCompleted, 
      newInventory, 
      isCompletingLesson
    );

    let finalStreak = streak;
    let finalInventory = newInventory;
    let finalLastCompleted = savedLastCompleted;

    if (isCompletingLesson || streakLost || freezeUsed) {
      finalStreak = newStreak;
      finalInventory = updatedInv;
      finalLastCompleted = newLastCompleted;

      setStreak(finalStreak);
      setInventory(finalInventory);
      setLastCompletedDate(finalLastCompleted);

      if (isCompletingLesson && finalStreak > streak && [3, 7, 14, 30, 50, 100, 365].includes(finalStreak)) {
        const end = Date.now() + 2 * 1000;
        const colors = ['#f59e0b', '#eab308', '#facc15'];

        (function frame() {
          confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors,
            zIndex: 9999
          });
          confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors,
            zIndex: 9999
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        }());
      }

      if (freezeUsed) setShowFreezeToast(true);
      if (streakLost && streak > 0) setShowResetToast(true);

      try {
        localStorage.setItem("mechane_inventory", JSON.stringify(finalInventory));
        localStorage.setItem("mechane_streak", String(finalStreak));
        localStorage.setItem("mechane_last_completed_date", finalLastCompleted);
      } catch (e) {}
    } else {
      if (streak === 0 && !isCompletingLesson) {
          finalStreak = 0;
      }
    }

    if (session && supabase) {
      await saveDBProfile(newXp, finalInventory, finalStreak, finalLastCompleted);
    }
  };

  const handleLessonComplete = () => {
    if (activeLessonNode && !completedNodes.includes(activeLessonNode.id)) {
      const newCompleted = [...completedNodes, activeLessonNode.id];
      setCompletedNodes(newCompleted);
      localStorage.setItem(
        "mechane_completed_nodes",
        JSON.stringify(newCompleted),
      );
      updateProgress(xp + 50, inventory, true);
    } else {
      updateProgress(xp, inventory, true);
    }
    setView("dashboard");
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    
    setXp(0);
    setStreak(0);
    setInventory([]);
    setAppAvatarUrl("");
    setCompletedNodes([]);
    setLastCompletedDate(null);
    setDailyGoalXp(50);
    
    localStorage.removeItem("mechane_xp");
    localStorage.removeItem("mechane_streak");
    localStorage.removeItem("mechane_inventory");
    localStorage.removeItem("mechane_completed_nodes");
    localStorage.removeItem("mechane_last_completed_date");
    localStorage.removeItem("mechane_public_profile");
    localStorage.removeItem("mechane_share_analytics");
    
    setView("landing");
  };

  const handleDeleteAccount = async () => {
    const uid = session?.user?.id;

    if (supabase && uid) {
      try {
        await supabase.from("profiles").delete().eq("id", uid);
      } catch (e) {
        console.error("Failed to delete profile row", e);
      }
      localStorage.removeItem(`mechane_username_${uid}`);
      localStorage.removeItem(`mechane_avatar_${uid}`);
    }

    localStorage.removeItem("mechane_xp");
    localStorage.removeItem("mechane_streak");
    localStorage.removeItem("mechane_inventory");
    localStorage.removeItem("mechane_completed_nodes");
    localStorage.removeItem("mechane_last_completed_date");
    localStorage.removeItem("mechane_public_profile");
    localStorage.removeItem("mechane_share_analytics");

    if (supabase) {
      await supabase.auth.signOut();
    }
    
    setXp(0);
    setStreak(0);
    setInventory([]);
    setAppAvatarUrl("");
    setCompletedNodes([]);
    setLastCompletedDate(null);
    setDailyGoalXp(50);

    setView("landing");
  };

  if (view === "auth:signin" || view === "auth:signup") {
    return (
      <AuthPage
        mode={view === "auth:signin" ? "signin" : "signup"}
        onBack={() => setView("landing")}
        activeTheme={activeTheme}
      />
    );
  }

  if (view === "landing") {
    return (
      <LandingPage
        onSignIn={() => setView("auth:signin")}
        onSignUp={() => setView("auth:signup")}
        onStart={() => setView("dashboard")}
        activeTheme={activeTheme}
        session={session}
      />
    );
  }

  if (view === "lesson") {
    const lesson = activeLessonNode?.lessonData || {
      title: "Coming Soon",
      steps: [
        {
          type: "concept",
          title: "Work in Progress",
          text: "This lesson is currently being built. Check back soon!",
          code: "",
        },
      ],
    };
    return (
      <LessonView
        lesson={lesson}
        nodeType={activeLessonNode?.nodeType}
        onClose={() => setView("dashboard")}
        onComplete={handleLessonComplete}
        theme={activeTheme}
      />
    );
  }

  if (view === "practice") {
    const session = activePracticeSession || practiceSessions[0];
    const practiceContent = {
      title: `${session?.trackLabel || "Practice"} Session`,
      steps: [
        {
          type: "concept",
          title: "This Session's Practice",
          text: `${session?.exercises.length || 0} exercises pulled from ${session?.trackLabel || "your courses"}, covering: ${(session?.topics || []).join(", ")}. This exact set stays here until you finish it — completing it (and saving your progress) is what unlocks a brand new set for this slot.`,
          code: "",
        },
        ...((session?.exercises || []).map((ex: PracticeExercise) => ex.step)),
      ],
    };
    return (
      <LessonView
        lesson={practiceContent}
        onClose={() => setView("dashboard")}
        onComplete={async () => {
          if (session) {
            const currentInv = Array.isArray(inventory) ? inventory : [];
            const slotPrefix = `practice_gen:${session.slotIndex}:`;
            const pruned = currentInv.filter((tag: string) => !tag.startsWith(slotPrefix));
            const newGenTag = `${slotPrefix}${session.generation + 1}`;
            const newInventory = [...pruned, newGenTag];
            await updateProgress(xp + 25, newInventory, true);
          } else {
            await updateProgress(xp, inventory, true);
          }
          setView("dashboard");
        }}
        theme={activeTheme}
      />
    );
  }

  const activeTrack = TRACK_DATA[currentTrackId];

  const handleBuy = (id: string, price: number) => {
    if (xp >= price && !inventory.includes(id)) {
      updateProgress(xp - price, [...inventory, id]);
    }
  };

  const renderTabContent = () => {
    if (view === "profile") {
      return (
        <ProfileView
          xp={xp}
          streak={streak}
          inventory={inventory}
          onBack={() => setView("dashboard")}
          onSignOut={handleSignOut}
          session={session}
          onAvatarUpdate={(url: string) => setAppAvatarUrl(url)}
        />
      );
    }

    if (view === "settings") {
      return (
        <SettingsView
          theme={activeTheme}
          onToggleTheme={(t: any) => setActiveTheme(t)}
          onBack={() => setView("dashboard")}
          userId={session?.user?.id || null}
          onDeleteAccount={handleDeleteAccount}
          dailyGoalXp={dailyGoalXp}
          onUpdateDailyGoal={(val: number) => {
            setDailyGoalXp(val);
            localStorage.setItem("mechane_daily_goal_xp", String(val));
          }}
        />
      );
    }

    if (currentTab === "practice") {
      return (
        <div className="flex-1 flex flex-col bg-[#0F172A] p-6 md:p-10 pb-28 md:pb-12 max-w-5xl mx-auto w-full overflow-y-auto">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-light text-white mb-2 tracking-tight">
              Practice Arena
            </h2>
            <p className="text-white/50 leading-relaxed max-w-2xl">
              Each set below is pulled live from your courses and stays exactly as-is until you complete it — finish a session and save your progress to unlock a brand new set in its place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {practiceSessions.map((session) => {
              const meta = TRACK_META[session.trackId] || {};
              const Icon = meta.icon || Target;
              return (
                <div
                  key={session.id}
                  className="flex flex-col rounded-3xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.07] hover:-translate-y-1 shadow-lg transition-all duration-300 bg-white/5 h-full"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-white/5 rounded-2xl">
                      <Icon className={`w-8 h-8 ${meta.color || "text-blue-400"}`} />
                    </div>
                    <span className="bg-white/10 text-white/60 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {session.exercises.length} EXERCISES
                    </span>
                  </div>

                  <div className="flex-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-1">
                      {meta.label || session.trackLabel}
                    </span>
                    <h3 className="text-xl font-medium text-white mb-2">
                      {session.trackLabel} Set
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-4">
                      Exercises drawn straight from your {session.trackLabel} course content. Complete this set to unlock a new one here.
                    </p>
                  </div>

                  {/* Topics List */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {session.topics.map((t) => (
                      <span key={t} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-white/40 font-mono">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setActivePracticeSession(session);
                      setView("practice");
                    }}
                    className="w-full py-3 px-4 rounded-xl font-bold uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-[0.98] bg-orange-500 hover:bg-orange-600 text-white shadow-[0_0_15px_rgba(249,115,22,0.2)]"
                  >
                    Start Session (+25 XP)
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (currentTab === "leaderboard") {
      const myName = session ? (localStorage.getItem(`mechane_username_${session.user.id}`) || 'Student Engineer') : 'Guest';

      // Build the unified network users list
      const dbUsersPool = leaderboardUsers.length > 0 ? leaderboardUsers : [];
      let basePool = [...dbUsersPool];

      // Add active user to the pool
      if (session) {
        const meIndex = basePool.findIndex(u => u.id === session.user.id);
        if (meIndex !== -1) {
          // Update details from live state
          basePool[meIndex] = {
            ...basePool[meIndex],
            name: myName,
            score: xp,
            streak: streak
          };
        } else {
          basePool.push({
            id: session.user.id,
            name: myName,
            score: xp,
            streak: streak
          });
        }
      }

      // Sort by score/XP descending
      const rankedPool = basePool
        .sort((a, b) => b.score - a.score)
        .map((u, idx) => ({
          ...u,
          rank: idx + 1
        }));

      const myUserIndex = session ? rankedPool.findIndex(u => u.id === session.user.id) : -1;
      const myRank = myUserIndex !== -1 ? rankedPool[myUserIndex].rank : 1;

      // Find friend entries
      const currentInventory = Array.isArray(inventory) ? inventory : [];
      let displayUsers = [];
      
      if (leaderboardFilter === "friends") {
        if (!session) {
          // Guest state
          displayUsers = [];
        } else {
          // Display only followed friends plus yourself
          const friendsSet = new Set(
            currentInventory
              .filter((item: string) => item.startsWith("friend:"))
              .map((item: string) => item.replace("friend:", ""))
          );
          
          const matchingUsers = rankedPool.filter(u => u.id === session.user.id || friendsSet.has(u.id));
          
          // Map ranks within friends domain sequentially
          displayUsers = matchingUsers.map((u, index) => ({
            ...u,
            rank: index + 1
          }));
        }
      } else {
        // Global list from our unified ranked pool
        displayUsers = rankedPool;
      }

      const containerBg = activeTheme === "light"
        ? "bg-slate-50 text-slate-900"
        : activeTheme === "glass"
          ? "theme-glass bg-slate-950/20 text-white"
          : activeTheme === "night"
            ? "bg-black text-white"
            : "bg-[#0F172A] text-[#E0E0E0]";

      const titleColor = activeTheme === "light" ? "text-slate-900" : "text-white";
      const descColor = activeTheme === "light" ? "text-slate-500" : "text-white/40";

      return (
        <div className={`flex-1 flex flex-col items-center justify-start pt-4 pb-28 md:py-12 overflow-y-auto w-full ${containerBg}`}>
          <div className="text-center max-w-md w-full p-8 flex-1">
            <Crown className="w-16 h-16 mx-auto mb-6 text-yellow-500 opacity-80 animate-bounce" />
            <h2 className={`text-3xl font-light mb-2 tracking-tight ${titleColor}`}>
              Leaderboard
            </h2>
            <p className={`${descColor} text-xs mb-6`}>Real-time learning stats across all engineers</p>

            <div className="flex justify-center gap-4 mb-8">
              <button
                onClick={() => setLeaderboardFilter("global")}
                className={`px-4 py-2 rounded-full text-sm font-bold cursor-pointer transition-all ${
                  leaderboardFilter === "global" 
                    ? (activeTheme === "light" ? "bg-slate-200 text-slate-900 shadow-sm" : "bg-white/20 text-white shadow-md") 
                    : (activeTheme === "light" ? "text-slate-500 hover:text-slate-900" : "text-white/40 hover:text-white")
                }`}
              >
                GLOBAL
              </button>
              <button
                onClick={() => setLeaderboardFilter("friends")}
                className={`px-4 py-2 rounded-full text-sm font-bold cursor-pointer transition-all ${
                  leaderboardFilter === "friends" 
                    ? (activeTheme === "light" ? "bg-slate-200 text-slate-900 shadow-sm" : "bg-white/20 text-white shadow-md") 
                    : (activeTheme === "light" ? "text-slate-500 hover:text-slate-900" : "text-white/40 hover:text-white")
                }`}
              >
                FRIENDS
              </button>
            </div>

            {isLoadingLeaderboard ? (
              <div className="py-12 flex flex-col items-center gap-3">
                <div className="w-8 h-8 rounded-full border-4 border-t-blue-500 border-white/10 animate-spin"></div>
                <p className={`text-sm font-medium ${descColor}`}>Fetching active engineers...</p>
              </div>
            ) : leaderboardFilter === "global" && displayUsers.length === 0 ? (
              <div className={`py-8 px-6 border rounded-2xl text-center ${activeTheme === "light" ? "bg-white border-slate-200 shadow-sm" : "bg-white/5 border-white/10"}`}>
                <Crown className="w-12 h-12 mx-auto mb-4 text-slate-400 opacity-60 animate-pulse" />
                <h4 className={`text-lg font-medium mb-2 ${titleColor}`}>Leaderboard is Empty</h4>
                <p className={`text-xs leading-relaxed ${activeTheme === "light" ? "text-slate-500" : "text-white/50"}`}>
                  Be the first engineer to earn XP and claim the top rank!
                </p>
              </div>
            ) : leaderboardFilter === "friends" && (!session || displayUsers.length <= 1) ? (
              <div className={`py-8 px-6 border rounded-2xl text-center ${activeTheme === "light" ? "bg-white border-slate-200 shadow-sm" : "bg-white/5 border-white/10"}`}>
                <UserPlus className="w-12 h-12 mx-auto mb-4 text-blue-400 opacity-80" />
                {!session ? (
                  <>
                    <h4 className={`text-lg font-medium mb-2 ${titleColor}`}>Connect to Track Friends</h4>
                    <p className={`text-xs leading-relaxed mb-6 ${activeTheme === "light" ? "text-slate-500" : "text-white/50"}`}>
                      Sign in or create an account to follow other educators and engineers across the network.
                    </p>
                    <button
                      onClick={() => setView("auth:signin")}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-6 rounded-full cursor-pointer uppercase tracking-widest transition-all"
                    >
                      Sign In Now
                    </button>
                  </>
                ) : (
                  <>
                    <h4 className={`text-lg font-medium mb-2 ${titleColor}`}>Climbing Solo!</h4>
                    <p className={`text-xs leading-relaxed mb-6 ${activeTheme === "light" ? "text-slate-500" : "text-white/50"}`}>
                      No other engineers are followed yet. Navigate to the **GLOBAL** leaderboard and press the follow icon next to active records.
                    </p>
                    <button
                      onClick={() => setLeaderboardFilter("global")}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-6 rounded-full cursor-pointer uppercase tracking-widest transition-all"
                    >
                      Explore Engineers
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-3 text-left animate-in fade-in duration-300">
                {displayUsers
                  .slice(0, 10)
                  .map((u, i) => {
                    const isMe = session && u.id === session.user.id;
                    const isFollowed = currentInventory.includes(`friend:${u.id}`);
                    return (
                      <div
                        key={i}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                          isMe 
                            ? "border-blue-500/50 bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)] animate-pulse" 
                            : i === 0 
                              ? (activeTheme === "light" ? "border-yellow-400/50 bg-yellow-50/80" : "border-yellow-500/50 bg-yellow-500/10") 
                              : i === 1 
                                ? (activeTheme === "light" ? "border-slate-300 bg-slate-100/80" : "border-slate-400/30 bg-slate-400/5") 
                                : i === 2 
                                  ? (activeTheme === "light" ? "border-amber-600/30 bg-amber-50" : "border-amber-700/30 bg-amber-700/5") 
                                  : (activeTheme === "light" ? "border-slate-200 bg-white shadow-sm hover:border-slate-300" : "border-white/10 bg-white/5")
                        }`}
                      >
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                          <span className={`font-mono text-xs w-6 flex-shrink-0 ${i === 0 ? "text-yellow-500 font-bold" : i === 1 ? (activeTheme === "light" ? "text-slate-600 font-bold" : "text-slate-300 font-bold") : i === 2 ? "text-amber-600 font-bold" : (activeTheme === "light" ? "text-slate-400" : "text-white/40")}`}>
                            {u.rank < 10 ? `0${u.rank}` : u.rank}
                          </span>
                          <span className={`font-medium truncate flex items-center gap-1.5 min-w-0 ${activeTheme === "light" ? "text-slate-800" : "text-white"}`}>
                            <span className="truncate">{u.name}</span>
                            {isMe && <span className="text-[9px] bg-blue-500 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider flex-shrink-0">YOU</span>}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-4 flex-shrink-0">
                          <span className={`font-mono font-bold whitespace-nowrap ${activeTheme === "light" ? "text-slate-700" : "text-white/80"}`}>
                            {u.score} XP
                          </span>
                          {u.streak > 0 && (
                            <div className="flex items-center gap-0.5 text-orange-500" title={`${u.streak} day streak`}>
                              <Flame className="w-3.5 h-3.5 fill-current" />
                              <span className="text-[10px] font-mono font-bold">{u.streak}</span>
                            </div>
                          )}

                          {/* Follow / Unfollow Toggles */}
                          {session && !isMe && (
                            <button
                              onClick={async () => {
                                let newInventory;
                                if (isFollowed) {
                                  newInventory = currentInventory.filter((x: string) => x !== `friend:${u.id}`);
                                } else {
                                  newInventory = [...currentInventory, `friend:${u.id}`];
                                }
                                await updateProgress(xp, newInventory, false);
                              }}
                              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                isFollowed 
                                  ? "border-emerald-500/30 text-emerald-400 bg-emerald-50 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                                  : (activeTheme === "light" ? "border-slate-200 text-slate-400 hover:text-slate-700 hover:border-slate-300 bg-white" : "border-white/10 text-white/40 hover:text-white hover:border-white/30")
                              }`}
                              title={isFollowed ? "Unfollow Engineer" : "Follow Engineer"}
                            >
                              {isFollowed ? (
                                <UserMinus className="w-4 h-4" />
                              ) : (
                                <UserPlus className="w-4 h-4" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}

                {/* Always make sure current logged-in user knows where they sit globally */}
                {session && leaderboardFilter === "global" && !displayUsers.some(u => u.id === session.user.id) && (
                  <div className={`flex items-center justify-between p-4 rounded-xl border mt-6 relative ${activeTheme === "light" ? "border-blue-300 bg-blue-50" : "border-blue-500/50 bg-blue-500/10"}`}>
                    <div className="absolute -top-3 left-4 text-[10px] bg-blue-500 text-white px-2 py-0.5 rounded font-bold tracking-widest uppercase shadow">
                      YOU
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`font-mono w-6 ${activeTheme === "light" ? "text-slate-400" : "text-white/40"}`}>{myRank}</span>
                      <span className={`font-medium ${activeTheme === "light" ? "text-slate-800" : "text-white"}`}>{myName}</span>
                    </div>
                    <span className="font-mono font-bold text-blue-500">
                      {xp} XP
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }
    if (currentTab === "codebits") {
      return <CodeBits activeTheme={activeTheme} session={session} />;
    }
    if (currentTab === "store") {
      const STORE_ITEMS = [
        {
          id: "theme-cosmic",
          name: "Cosmic Theme",
          price: 500,
          icon: Settings,
        },
        { id: "freeze", name: "Streak Freeze", price: 200, icon: Zap },
        { id: "frame-gold", name: "Gold Frame", price: 1000, icon: Crown },
      ];

      return (
        <div className="flex-1 flex flex-col items-center justify-start bg-[#0F172A] pt-4 pb-28 md:py-12 overflow-y-auto w-full">
          <div className="text-center max-w-md w-full p-8 flex-1">
            <ShoppingCart className="w-16 h-16 mx-auto mb-6 text-blue-500 opacity-80" />
            <h2 className="text-3xl font-light text-white mb-4 tracking-tight">
              Mechane Store
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              Spend your hard-earned XP on avatar frames, custom IDE themes, and
              streak freezes.
            </p>

            <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
              <span className="text-sm font-bold text-white/60">
                YOUR BALANCE
              </span>
              <span className="text-xl font-mono text-white font-bold">
                {xp} XP
              </span>
            </div>

            <div className="space-y-4 text-left">
              {STORE_ITEMS.map((item) => {
                const owned = inventory.includes(item.id);
                const canAfford = xp >= item.price;
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border flex items-center justify-between ${owned ? "border-green-500/30 bg-green-500/10" : canAfford ? "border-white/10 bg-white/5 hover:bg-white/10" : "border-white/5 bg-white/5 opacity-50"}`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-lg ${owned ? "bg-green-500/20 text-green-400" : "bg-white/10 text-white"}`}
                      >
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{item.name}</p>
                        <p className="text-xs font-mono text-white/50">
                          {item.price} XP
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleBuy(item.id, item.price)}
                      disabled={owned || !canAfford}
                      className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest ${owned ? "bg-green-500/20 text-green-400" : canAfford ? "bg-white text-black hover:scale-105 active:scale-95" : "bg-white/10 text-white/30"}`}
                    >
                      {owned ? "Owned" : "Buy"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // Default 'courses' view
    const dashTheme = getThemeColors(activeTheme);
    return (
      <div
        className="flex-1 flex overflow-hidden relative"
        style={{ backgroundColor: dashTheme.page }}
      >
        {/* Sidebar Tracks */}
        <aside style={{ borderColor: dashTheme.border }} className="hidden lg:flex w-64 shrink-0 border-r p-6 flex-col gap-6 overflow-y-auto">
          <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide px-1">
            Tracks
          </p>
          <div className="space-y-1.5">
            {Object.values(TRACK_DATA).map((track: any) => {
              const accent = getTrackAccent(track.id);
              const meta = TRACK_META[track.id];
              const Icon = meta?.icon || Zap;
              const isSelected = currentTrackId === track.id;
              return (
                <button
                  key={track.id}
                  onClick={() => setCurrentTrackId(track.id)}
                  style={isSelected ? { backgroundColor: accent.bg, color: accent.fg } : { color: dashTheme.inkMuted }}
                  className="w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors hover:bg-white/[0.06]"
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={2.25} />
                  <span className="truncate">{meta?.label || track.title}</span>
                </button>
              );
            })}
          </div>

          <div style={{ backgroundColor: dashTheme.surface, borderColor: dashTheme.border }} className="mt-auto p-5 rounded-2xl border">
            <p style={{ color: dashTheme.brand, fontFamily: fonts.body }} className="text-xs font-bold mb-2 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Pro tip
            </p>
            <p style={{ color: dashTheme.inkMuted }} className="text-[13px] leading-relaxed line-clamp-5">
              {activeTrack.proTip}
            </p>
          </div>
        </aside>

        {/* Interactive Path */}
        <main style={{ backgroundColor: dashTheme.page }} className="flex-1 min-w-0 relative p-6 md:p-12 overflow-y-auto">
          {/* Mobile adaptive panels quick access bar */}
          <div style={{ backgroundColor: dashTheme.surface, borderColor: dashTheme.border }} className="lg:hidden flex sm:items-center justify-between gap-3 mb-6 border p-3 rounded-2xl relative z-20">
            <button
              onClick={() => setShowLeftSidebar(true)}
              style={{ backgroundColor: dashTheme.isLight ? "rgba(59,130,246,0.1)" : "rgba(59,130,246,0.14)", color: dashTheme.brand }}
              className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              Change Track
            </button>
            <button
              onClick={() => setShowRightSidebar(true)}
              style={{ backgroundColor: dashTheme.goldBg, color: dashTheme.gold }}
              className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
            >
              <Flame className="w-4 h-4" />
              Daily Stats
            </button>
          </div>

          {/* Search Bar */}
          <div className="w-full mb-8 relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2" style={{ color: dashTheme.inkFaint }} />
            <input
              type="text"
              placeholder="Search lessons across all courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ backgroundColor: dashTheme.surface, borderColor: dashTheme.border, color: dashTheme.ink }}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>

          {/* Courses Preview (Mobile & Desktop) */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: dashTheme.ink, fontFamily: fonts.body }} className="text-sm font-bold flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: dashTheme.brand }} />
                Available courses
              </h3>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-4 snap-x hide-scrollbar">
              {Object.values(TRACK_DATA).map((track: any) => {
                const accent = getTrackAccent(track.id);
                const meta = TRACK_META[track.id];
                const Icon = meta?.icon || Zap;
                const isSelected = currentTrackId === track.id;

                return (
                  <button
                    key={track.id}
                    onClick={() => setCurrentTrackId(track.id)}
                    style={{
                      backgroundColor: isSelected ? accent.bg : dashTheme.surface,
                      borderColor: isSelected ? accent.fg : dashTheme.border,
                    }}
                    className="min-w-[220px] flex-shrink-0 snap-start text-left p-4 rounded-2xl border transition-all"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        style={{ backgroundColor: accent.bg, color: accent.fg }}
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                      >
                        <Icon strokeWidth={2.25} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p style={{ color: accent.fg }} className="text-[10px] font-bold uppercase tracking-wide">
                          {track.id.includes("python") ? "Code" : "Blocks"}
                        </p>
                        <p style={{ color: dashTheme.ink }} className="font-bold text-sm truncate">
                          {meta?.label || track.title}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="max-w-xl mx-auto flex flex-col items-center">

            {/* CTA */}
            {!searchQuery.trim() && (
              <button
                onClick={() => {
                  const allExpanded = (activeTrack.nodes as any[]).flatMap((node: any) => {
                    const cSteps = (node.lessonData?.steps || []).filter((s: any) => s.type === "concept");
                    const pSteps = (node.lessonData?.steps || []).filter((s: any) => s.type !== "concept");
                    return [
                      { ...node, nodeType: "lesson", lessonData: { ...node.lessonData, steps: cSteps } },
                      { ...node, id: node.id + "-ex", nodeType: "exercise", lessonData: { ...node.lessonData, steps: pSteps } },
                    ];
                  });
                  
                  const lastCompleted = allExpanded.slice().reverse().find((n: any) => completedNodes.includes(n.id));
                  const targetNode = lastCompleted || allExpanded[0];
                  
                  if (targetNode) {
                    setActiveLessonNode(targetNode);
                    setView("lesson");
                  }
                }}
                style={{ backgroundColor: dashTheme.brand }}
                className="mb-12 text-white font-bold py-3.5 px-10 rounded-full text-sm hover:brightness-110 active:scale-95 transition-all"
              >
                Continue track
              </button>
            )}

            {/* Skill Nodes */}
            <div className="flex flex-col items-center gap-2.5 w-full pb-16">
                {(() => {
                  const isSearching = searchQuery.trim().length > 0;
                  let baseNodes = [];
                  
                  if (isSearching) {
                    baseNodes = Object.values(TRACK_DATA).flatMap((track: any) => 
                      track.nodes.map((n: any) => ({ ...n, trackId: track.id, trackTitle: track.title }))
                    ).filter((n: any) => n.title.toLowerCase().includes(searchQuery.toLowerCase()));
                  } else {
                    baseNodes = activeTrack.nodes.map((n: any) => ({ ...n, trackId: activeTrack.id, trackTitle: activeTrack.title }));
                  }
                  
                  const expandedNodes = baseNodes.flatMap((node: any) => {
                    const conceptSteps = (node.lessonData?.steps || []).filter((s: any) => s.type === "concept");
                    const practiceSteps = (node.lessonData?.steps || []).filter((s: any) => s.type !== "concept");
                    return [
                      { ...node, nodeType: "lesson", lessonData: { ...node.lessonData, steps: conceptSteps } },
                      { ...node, id: node.id + "-ex", nodeType: "exercise", title: node.title + " — PRACTICE", lessonData: { ...node.lessonData, title: (node.lessonData?.title || "") + " — Practice", steps: practiceSteps } },
                    ];
                  });
                  
                  if (expandedNodes.length === 0 && isSearching) {
                    return (
                      <div className="text-center py-12">
                        <p style={{ color: dashTheme.inkMuted }} className="text-sm">No lessons found matching "{searchQuery}"</p>
                      </div>
                    );
                  }

                  return expandedNodes.map((node: any, idx: number) => {
                  const trackAccent = getTrackAccent(node.trackId || currentTrackId);
                  const NodeIcon = node.nodeType === "exercise" ? Target : BookOpen;
                  const isCompleted = completedNodes.includes(node.id);
                  const isActive =
                    !isCompleted &&
                    (idx === 0 ||
                      completedNodes.includes(expandedNodes[idx - 1].id));
                  const isLocked = false; // !isCompleted && !isActive;
                  const showModuleHeader = isSearching 
                    ? (idx === 0 || expandedNodes[idx - 1].trackId !== node.trackId)
                    : (idx === 0 || expandedNodes[idx - 1].module !== node.module);

                  return (
                    <React.Fragment key={node.id}>
                      {showModuleHeader && (
                        <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide text-center mt-6 mb-1">
                          {isSearching ? node.trackTitle : (node.module || "General")}
                        </p>
                      )}
                      <div
                        onClick={() => {
                          setActiveLessonNode(node);
                          setView("lesson");
                        }}
                        style={{
                          backgroundColor: dashTheme.surface,
                          borderColor: dashTheme.border,
                          opacity: isLocked ? 0.55 : 1,
                        }}
                        className="w-full flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-colors hover:border-white/20"
                      >
                        <div
                          style={{
                            backgroundColor: isCompleted ? dashTheme.successBg : isActive ? trackAccent.bg : dashTheme.surfaceMuted,
                            color: isCompleted ? dashTheme.success : isActive ? trackAccent.fg : dashTheme.inkFaint,
                          }}
                          className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                        >
                          {isCompleted ? (
                            <Check className="w-5 h-5" strokeWidth={2.5} />
                          ) : isLocked ? (
                            <Lock className="w-4 h-4" strokeWidth={2.25} />
                          ) : (
                            <NodeIcon className="w-4 h-4" strokeWidth={2.25} />
                          )}
                        </div>
                        <div className="min-w-0 text-left">
                          <p style={{ color: dashTheme.ink, fontFamily: fonts.body }} className="font-bold text-sm truncate">
                            {node.title}
                          </p>
                          <p style={{ color: isActive ? trackAccent.fg : dashTheme.inkFaint }} className="text-xs font-semibold mt-0.5">
                            {isCompleted
                              ? "Completed"
                              : isLocked
                                ? "Locked"
                                : node.nodeType === "exercise"
                                  ? "Practice · Up next"
                                  : "Lesson · Up next"}
                          </p>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                });
              })()}
            </div>

            {(() => {
              const courseSources = new Set<string>();
              if (activeTrack.source) {
                courseSources.add(activeTrack.source);
              }
              (activeTrack.nodes || []).forEach((node: any) => {
                if (node.lessonData?.steps) {
                  node.lessonData.steps.forEach((step: any) => {
                    if (step.source) {
                      courseSources.add(step.source.label || step.source);
                    }
                  });
                }
              });
              const sourcesList = Array.from(courseSources);
              if (sourcesList.length === 0) return null;
              return (
                <div className="mt-8 text-center opacity-50 flex flex-col items-center gap-2 pb-16 px-4">
                  <p className="text-[10px] font-mono uppercase tracking-wide line-clamp-5">
                    &copy; {new Date().getFullYear()} {sourcesList.join(", ")}. All rights reserved.
                  </p>
                </div>
              );
            })()}
          </div>
        </main>

        {/* Stats Panel */}
        <aside style={{ borderColor: dashTheme.border }} className="hidden xl:flex w-80 shrink-0 border-l p-8 flex-col gap-8 overflow-y-auto">
          <section>
            <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide mb-5">
              Daily goal
            </p>
            <div className="relative h-32 flex items-center justify-center">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  fill="transparent"
                  stroke={dashTheme.border}
                  strokeWidth="7"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  fill="transparent"
                  stroke={dashTheme.brand}
                  strokeWidth="7"
                  strokeDasharray="364"
                  strokeDashoffset={364 - Math.min(1, todayXpTotal / dailyGoalXp) * 364}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span style={{ color: dashTheme.ink, fontFamily: fonts.display }} className="text-2xl font-medium">
                  {Math.min(100, Math.round((todayXpTotal / dailyGoalXp) * 100))}%
                </span>
                <span style={{ color: dashTheme.inkFaint }} className="text-[10px] uppercase font-mono mt-0.5">
                  {todayXpTotal} / {dailyGoalXp} XP today
                </span>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide flex items-center gap-2">
                <Flame className="w-3.5 h-3.5" style={{ color: dashTheme.gold }} /> Weekly progress
              </p>
            </div>
            <div className="h-40 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <SafeChart>
                  <LineChart
                    data={weeklyXpData}
                    margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                  >
                    <Tooltip
                      contentStyle={{
                        backgroundColor: dashTheme.surface,
                        borderColor: dashTheme.border,
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: dashTheme.ink,
                      }}
                      itemStyle={{ color: dashTheme.brand }}
                      cursor={{ stroke: dashTheme.border, strokeWidth: 1 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="xp"
                      stroke={dashTheme.brand}
                      strokeWidth={3}
                      dot={{ r: 4, fill: dashTheme.surface, stroke: dashTheme.brand, strokeWidth: 2 }}
                      activeDot={{ r: 6, fill: dashTheme.brand }}
                    />
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: dashTheme.inkFaint, fontSize: 10 }}
                      dy={10}
                    />
                  </LineChart>
                </SafeChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="mt-auto">
            <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
              <Crown className="w-3.5 h-3.5" style={{ color: dashTheme.gold }} /> Top builders
            </p>
            <div className="space-y-3">
              {(leaderboardUsers.length > 0
                ? leaderboardUsers.slice(0, 2)
                : [{ id: "kyle_builder35", name: "kyle_builder35", score: 4209 }, { id: "robot_inv_101", name: "robot_inv_101", score: 3882 }]
              ).map((u: any, i: number) => (
                <div key={u.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span style={{ color: dashTheme.inkFaint }} className="font-mono">{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ color: dashTheme.ink }} className="font-medium">{u.name}</span>
                  </div>
                  <span style={{ color: dashTheme.inkFaint }} className="font-mono">{(u.score ?? 0).toLocaleString()} XP</span>
                </div>
              ))}
            </div>
          </section>
        </aside>

        {/* --- LEFT OVERLAY DRAWER FOR MOBILE RESPONSIVENESS (TRACKS SELECTOR) --- */}
        <AnimatePresence>
          {showLeftSidebar && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowLeftSidebar(false)}
                className="absolute inset-0 bg-black/60"
              />
              {/* Drawer Content */}
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 26, stiffness: 220 }}
                style={{ backgroundColor: dashTheme.page, borderColor: dashTheme.border, color: dashTheme.ink }}
                className="relative w-72 max-w-[85vw] h-full p-6 flex flex-col gap-6 shadow-2xl overflow-y-auto border-r"
              >
                <div style={{ borderColor: dashTheme.border }} className="flex items-center justify-between pb-3 border-b">
                  <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide">
                    Tracks
                  </p>
                  <button
                    onClick={() => setShowLeftSidebar(false)}
                    style={{ color: dashTheme.inkMuted }}
                    className="text-xs font-bold hover:opacity-70 transition-opacity"
                  >
                    Close
                  </button>
                </div>

                <div className="space-y-1.5 text-left">
                  {Object.values(TRACK_DATA).map((track: any) => {
                    const accent = getTrackAccent(track.id);
                    const meta = TRACK_META[track.id];
                    const Icon = meta?.icon || Zap;
                    const isSelected = currentTrackId === track.id;
                    return (
                      <button
                        key={track.id}
                        onClick={() => {
                          setCurrentTrackId(track.id);
                          setShowLeftSidebar(false);
                        }}
                        style={isSelected ? { backgroundColor: accent.bg, color: accent.fg } : { color: dashTheme.inkMuted }}
                        className="w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                      >
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={2.25} />
                        <span className="truncate">{meta?.label || track.title}</span>
                      </button>
                    );
                  })}
                </div>

                <div style={{ backgroundColor: dashTheme.surface, borderColor: dashTheme.border }} className="mt-auto p-5 rounded-2xl border">
                  <p style={{ color: dashTheme.brand, fontFamily: fonts.body }} className="text-xs font-bold mb-2 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" /> Pro tip
                  </p>
                  <p style={{ color: dashTheme.inkMuted }} className="text-[13px] leading-relaxed line-clamp-5">
                    {activeTrack.proTip}
                  </p>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* --- RIGHT OVERLAY DRAWER FOR MOBILE RESPONSIVENESS (STATS & PROGRESS) --- */}
        <AnimatePresence>
          {showRightSidebar && (
            <div className="xl:hidden fixed inset-0 z-50 flex justify-end">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowRightSidebar(false)}
                className="absolute inset-0 bg-black/60"
              />
              {/* Drawer Content */}
              <motion.aside
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 26, stiffness: 220 }}
                style={{ backgroundColor: dashTheme.page, borderColor: dashTheme.border, color: dashTheme.ink }}
                className="relative w-80 max-w-[85vw] h-full p-6 flex flex-col gap-8 shadow-2xl overflow-y-auto border-l"
              >
                <div style={{ borderColor: dashTheme.border }} className="flex items-center justify-between pb-3 border-b">
                  <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide">
                    Daily progress
                  </p>
                  <button
                    onClick={() => setShowRightSidebar(false)}
                    style={{ color: dashTheme.inkMuted }}
                    className="text-xs font-bold hover:opacity-70 transition-opacity"
                  >
                    Close
                  </button>
                </div>

                <section className="text-left">
                  <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide mb-5">
                    Daily goal
                  </p>
                  <div className="relative h-32 flex items-center justify-center">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="58"
                        fill="transparent"
                        stroke={dashTheme.border}
                        strokeWidth="7"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="58"
                        fill="transparent"
                        stroke={dashTheme.brand}
                        strokeWidth="7"
                        strokeDasharray="364"
                        strokeDashoffset={364 - Math.min(1, todayXpTotal / dailyGoalXp) * 364}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span style={{ color: dashTheme.ink, fontFamily: fonts.display }} className="text-2xl font-medium">
                        {Math.min(100, Math.round((todayXpTotal / dailyGoalXp) * 100))}%
                      </span>
                      <span style={{ color: dashTheme.inkFaint }} className="text-[10px] uppercase font-mono mt-0.5">
                        {todayXpTotal} / {dailyGoalXp} XP today
                      </span>
                    </div>
                  </div>
                </section>

                <section className="text-left">
                  <div className="flex items-center justify-between mb-4">
                    <p style={{ color: dashTheme.inkFaint, fontFamily: fonts.body }} className="text-xs font-bold uppercase tracking-wide flex items-center gap-2">
                      <Flame className="w-3.5 h-3.5" style={{ color: dashTheme.gold }} /> Weekly progress
                    </p>
                  </div>
                  <div className="h-40 w-full mt-2">
                    <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                      <SafeChart>
                        <LineChart
                          data={weeklyXpData}
                          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                        >
                          <Tooltip
                            contentStyle={{
                              backgroundColor: dashTheme.surface,
                              borderColor: dashTheme.border,
                              borderRadius: "8px",
                              fontSize: "12px",
                              color: dashTheme.ink,
                            }}
                            itemStyle={{ color: dashTheme.brand }}
                            cursor={{ stroke: dashTheme.border, strokeWidth: 1 }}
                          />
                          <Line
                            type="monotone"
                            dataKey="xp"
                            stroke={dashTheme.brand}
                            strokeWidth={3}
                            dot={{ r: 4, fill: dashTheme.surface, stroke: dashTheme.brand, strokeWidth: 2 }}
                            activeDot={{ r: 6, fill: dashTheme.brand }}
                          />
                          <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: dashTheme.inkFaint, fontSize: 10 }}
                            dy={10}
                          />
                        </LineChart>
                      </SafeChart>
                    </ResponsiveContainer>
                  </div>
                </section>

              </motion.aside>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div
      className={`w-full h-full font-sans flex flex-col overflow-hidden relative ${activeTheme === "glass" ? "theme-glass text-white" : activeTheme === "night" ? "theme-night text-white" : activeTheme === "light" ? "theme-light text-slate-900" : "text-[#E0E0E0]"}`}
    >
      {authErrorMessage && (
        <div className="z-50 fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md px-4 animate-in slide-in-from-top-4 duration-300">
          <div className="bg-red-500/15 border border-red-500/30 backdrop-blur-xl p-4 rounded-2xl flex items-start gap-3 shadow-2xl">
            <div className="w-8 h-8 rounded-full bg-red-500/20 flex flex-shrink-0 items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-red-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1">
                Authentication Notice
              </p>
              <p className="text-sm text-red-100/90 font-medium leading-relaxed">
                {authErrorMessage}
              </p>
            </div>
            <button
              onClick={() => setAuthErrorMessage(null)}
              className="text-white/40 hover:text-white/80 transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Decorative Glass BG */}
      {activeTheme === "glass" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[140px]" />
          <div className="absolute bottom-[0%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
          <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] bg-teal-500/10 rounded-full blur-[100px]" />
        </div>
      )}

      {/* Header Navigation */}
      <nav
        className={`h-20 border-b flex items-center justify-between px-4 md:px-6 lg:px-10 flex-shrink-0 z-50 relative ${activeTheme === "glass" ? "border-white/10 bg-transparent" : activeTheme === "night" ? "theme-night border-white/20 bg-black" : "border-white/5 bg-[#0B1120]"}`}
      >
        <div onClick={() => setView("landing")} className="flex-1 cursor-pointer">
          <MechaneLogo isLight={activeTheme === "light"} />
        </div>
        <div className="hidden md:flex items-center gap-4 lg:gap-8 xl:gap-12 text-sm font-medium tracking-wide text-white/40">
          <button
            onClick={() => {
              setCurrentTab("courses");
              if (view !== "dashboard") setView("dashboard");
            }}
            className={`py-6 translate-y-[1px] transition-colors border-b-2 hover:text-white hover:border-white/50 ${currentTab === "courses" && view === "dashboard" ? "text-white border-white" : "border-transparent text-white/40"}`}
          >
            COURSES
          </button>
          <button
            onClick={() => {
              setCurrentTab("practice");
              if (view !== "dashboard") setView("dashboard");
            }}
            className={`py-6 translate-y-[1px] transition-colors border-b-2 hover:text-white hover:border-white/50 ${currentTab === "practice" && view === "dashboard" ? "text-white border-white" : "border-transparent text-white/40"}`}
          >
            PRACTICE
          </button>
          <button
            onClick={() => {
              setCurrentTab("leaderboard");
              if (view !== "dashboard") setView("dashboard");
            }}
            className={`py-6 translate-y-[1px] transition-colors border-b-2 hover:text-white hover:border-white/50 ${currentTab === "leaderboard" && view === "dashboard" ? "text-white border-white" : "border-transparent text-white/40"}`}
          >
            LEADERBOARD
          </button>
          <button
            onClick={() => {
              setCurrentTab("store");
              if (view !== "dashboard") setView("dashboard");
            }}
            className={`py-6 translate-y-[1px] transition-colors border-b-2 hover:text-white hover:border-white/50 ${currentTab === "store" && view === "dashboard" ? "text-white border-white" : "border-transparent text-white/40"}`}
          >
            STORE
          </button>
          <button
            onClick={() => {
              setCurrentTab("codebits");
              if (view !== "dashboard") setView("dashboard");
            }}
            className={`py-6 translate-y-[1px] transition-colors border-b-2 hover:text-white hover:border-white/50 ${currentTab === "codebits" && view === "dashboard" ? "text-white border-white" : "border-transparent text-white/40"}`}
          >
            CODE BITS
          </button>
        </div>
        <div className="flex-1 flex justify-end items-center gap-2 md:gap-4 lg:gap-6 overflow-x-auto scrollbar-none flex-nowrap max-w-[calc(100%-120px)] sm:max-w-none pr-1 select-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1.5 touch-pan-x">
          <div className="relative shrink-0">
            <button
              onClick={() => setShowNoiseMenu(!showNoiseMenu)}
              className={`p-2 rounded-full border shrink-0 transition-all ${isPlayingNoise ? "bg-blue-500/20 border-blue-500/50 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "bg-transparent border-white/10 text-white/50 hover:text-white"}`}
              title="Toggle White Noise Options"
            >
              <Headphones className="w-4 h-4" />
            </button>

            {showNoiseMenu && (
              <>
                <div
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setShowNoiseMenu(false)}
                />
                <div className="fixed md:absolute right-4 md:right-0 top-24 md:top-12 md:mt-2 w-[288px] max-w-[90vw] bg-[rgba(30,41,59,0.95)] backdrop-blur-md border border-white/10 shadow-2xl rounded-2xl p-4 z-50 text-white animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/60 flex items-center gap-2">
                      <Headphones className="w-3.5 h-3.5 text-blue-400" /> Focus Audio
                    </h4>
                    <button
                      onClick={() => {
                        const isPlaying = noiseGenerator.toggle(selectedNoiseType);
                        setIsPlayingNoise(isPlaying);
                      }}
                      className={`px-3 py-1 text-[10px] font-bold tracking-wider rounded-md uppercase transition-all ${
                        isPlayingNoise
                          ? "bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30"
                          : "bg-blue-50 hover:bg-blue-600 text-white"
                      }`}
                    >
                      {isPlayingNoise ? "Disable" : "Enable"}
                    </button>
                  </div>

                  {/* Noise Types */}
                  <div className="space-y-1.5 mb-3.5">
                    {[
                      { id: "pink", name: "Pink Noise", desc: "Warm, low rumble—ideal for deep focus", icon: "🌸" },
                      { id: "white", name: "White Noise", desc: "Bright static—blocks sudden background noises", icon: "🕊️" },
                      { id: "brown", name: "Brown Noise", desc: "Deep oceanic roar—incredibly calming", icon: "🌊" },
                    ].map((noise) => {
                      const isActive = selectedNoiseType === noise.id;
                      return (
                        <button
                          key={noise.id}
                          onClick={() => {
                            setSelectedNoiseType(noise.id as any);
                            if (isPlayingNoise) {
                              noiseGenerator.play(noise.id as any);
                            } else {
                              noiseGenerator.play(noise.id as any);
                              setIsPlayingNoise(true);
                            }
                          }}
                          className={`w-full text-left p-2 rounded-xl border transition-all flex items-start gap-2.5 ${
                            isActive
                              ? "bg-blue-500/10 border-blue-500/40 text-white"
                              : "bg-white/5 border-transparent text-white/60 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          <span className="text-base mt-0.5">{noise.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold">{noise.name}</span>
                              {isActive && isPlayingNoise && (
                                <span className="flex h-1.5 w-1.5 relative">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-550 bg-blue-400"></span>
                                </span>
                              )}
                            </div>
                            <p className="text-[9px] text-white/40 mt-0.5 leading-tight font-medium line-clamp-1">
                              {noise.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Volume Slider */}
                  <div className="space-y-1.5 border-t border-white/5 pt-3">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/50">
                      <span>Volume</span>
                      <span className="font-mono">{Math.round(noiseVolume * 200)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-3.5 h-3.5 text-white/40" />
                      <input
                        type="range"
                        min="0"
                        max="0.5"
                        step="0.01"
                        value={noiseVolume}
                        onChange={(e) => {
                          const newVol = parseFloat(e.target.value);
                          setNoiseVolume(newVol);
                          noiseGenerator.setVolume(newVol);
                        }}
                        className="flex-1 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
          <button
            onClick={() => setView("settings")}
            className={`p-2 rounded-full border shrink-0 transition-all ${view === "settings" ? "bg-white/10 border-white/20 text-white" : "bg-transparent border-white/10 text-white/50 hover:text-white"}`}
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={() =>
              setActiveTheme((t) => (t === "glass" ? "cosmic" : t === "cosmic" ? "night" : t === "night" ? "light" : "glass"))
            }
            className={`p-2 rounded-full border shrink-0 transition-all cursor-pointer ${
              activeTheme === "glass" 
                ? "bg-white/10 border-white/20 text-white shadow-lg" 
                : activeTheme === "night" 
                  ? "bg-blue-950/40 border-blue-500/40 text-blue-400 shadow-lg" 
                  : activeTheme === "light"
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-600 shadow-md"
                    : "bg-transparent border-white/10 text-white/50 hover:text-white"
            }`}
            title="Toggle Theme"
          >
            <Palette className="w-4 h-4" />
          </button>

          <motion.div
            key={animateTrigger}
            animate={animateTrigger > 0 ? {
              scale: [1, 1.25, 0.95, 1.05, 1],
              rotate: [0, -3, 3, 0],
            } : {}}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-full border shrink-0 shadow-sm ${streak > 0 ? "bg-orange-500/10 border-orange-500/20 animate-pulse" : "bg-white/5 border-white/10"}`}
            title="Lesson Streak"
          >
            <Flame
              className={`w-4 h-4 ${streak > 0 ? "text-orange-500" : "text-white/30"}`}
            />
            <span
              className={`text-xs font-bold ${streak > 0 ? "text-orange-500" : "text-white/40"}`}
            >
              {streak}
              <span className="hidden lg:inline-block xl:inline"> {streak !== 1 ? "DAYS" : "DAY"} STREAK</span>
              <span className="inline-block lg:hidden xl:hidden ml-0.5">D</span>
            </span>
          </motion.div>
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <span className="text-[10px] md:text-xs text-white/30 uppercase tracking-widest hidden sm:inline">
              XP
            </span>
            <span className="text-sm md:text-base lg:text-lg font-mono text-white leading-none">{xp}</span>
          </div>
          {session ? (
            <div
              className={`w-10 h-10 rounded-full border shrink-0 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity overflow-hidden ${view === "profile" ? "border-white border-2" : "border-white/10"} ${!appAvatarUrl ? "bg-gradient-to-tr from-green-500 to-emerald-600" : ""}`}
              onClick={() => setView("profile")}
              title="Profile"
            >
              {appAvatarUrl ? (
                <img src={appAvatarUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-5 h-5 text-white/90" />
              )}
            </div>
          ) : (
            <button
              onClick={() => setView("auth:signin")}
              className={`px-4 py-2 shrink-0 ${activeTheme === "glass" ? "bg-white/10 hover:bg-white/20 border border-white/20" : "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20"} text-white rounded-full text-xs font-bold tracking-widest transition-colors shadow-lg`}
            >
              SIGN IN
            </button>
          )}
        </div>
      </nav>

      {renderTabContent()}

      {/* Mobile Bottom Navigation Bar / Dock */}
      {view === "dashboard" && (
        <div className={`md:hidden fixed bottom-4 left-4 right-4 h-16 rounded-2xl border z-50 flex items-center justify-around backdrop-blur-md transition-all px-2 shadow-2xl ${
          activeTheme === "glass" 
            ? "bg-white/[0.04] border-white/10 text-white" 
            : activeTheme === "night" 
              ? "bg-black border-white/20 text-white" 
              : activeTheme === "light" 
                ? "bg-white/95 border-slate-200 text-slate-800" 
                : "bg-[rgba(11,17,32,0.95)] border-white/5 text-[#E0E0E0]"
        }`}>
          <button
            onClick={() => {
              setCurrentTab("courses");
              setView("dashboard");
            }}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-all p-1.5 ${
              currentTab === "courses" 
                ? (activeTheme === "light" ? "text-blue-600 scale-105 font-bold" : "text-blue-400 scale-105 font-bold") 
                : (activeTheme === "light" ? "text-slate-400 hover:text-slate-700" : "text-white/40 hover:text-white")
            }`}
          >
            <BookOpen className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Courses</span>
          </button>

          <button
            onClick={() => {
              setCurrentTab("practice");
              setView("dashboard");
            }}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-all p-1.5 ${
              currentTab === "practice" 
                ? (activeTheme === "light" ? "text-orange-600 scale-105 font-bold" : "text-orange-400 scale-105 font-bold") 
                : (activeTheme === "light" ? "text-slate-400 hover:text-slate-700" : "text-white/40 hover:text-white")
            }`}
          >
            <Target className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Practice</span>
          </button>

          <button
            onClick={() => {
              setCurrentTab("leaderboard");
              setView("dashboard");
            }}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-all p-1.5 ${
              currentTab === "leaderboard" 
                ? (activeTheme === "light" ? "text-yellow-600 scale-105 font-bold" : "text-yellow-400 scale-105 font-bold") 
                : (activeTheme === "light" ? "text-slate-400 hover:text-slate-700" : "text-white/40 hover:text-white")
            }`}
          >
            <Crown className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] uppercase font-bold tracking-wider">League</span>
          </button>

          <button
            onClick={() => {
              setCurrentTab("store");
              setView("dashboard");
            }}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-all p-1.5 ${
              currentTab === "store" 
                ? (activeTheme === "light" ? "text-purple-600 scale-105 font-bold" : "text-purple-400 scale-105 font-bold") 
                : (activeTheme === "light" ? "text-slate-400 hover:text-slate-700" : "text-white/40 hover:text-white")
            }`}
          >
            <ShoppingCart className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Store</span>
          </button>

          <button
            onClick={() => {
              setCurrentTab("codebits");
              setView("dashboard");
            }}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-all p-1.5 ${
              currentTab === "codebits" 
                ? (activeTheme === "light" ? "text-green-600 scale-105 font-bold" : "text-green-400 scale-105 font-bold") 
                : (activeTheme === "light" ? "text-slate-400 hover:text-slate-700" : "text-white/40 hover:text-white")
            }`}
          >
            <Code2 className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Codes</span>
          </button>
        </div>
      )}

      {/* Daily Study Streak Reminder Toast */}
      <AnimatePresence>
        {view === "dashboard" && streak > 0 && lastCompletedDate !== getTodayDateStr() && !isToastDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-slate-900/95 backdrop-blur-md border border-orange-550 border-orange-500/20 shadow-2xl rounded-2xl p-4 text-white flex gap-3.5 items-start"
          >
            <div className="p-2 bg-orange-500/10 rounded-xl text-orange-500 flex-shrink-0">
              <Flame className="w-5 h-5 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Time to learn!
              </h4>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">
                Your <span className="font-bold text-orange-400">{streak}-day streak</span> is active, but you haven't completed a lesson yet today. Keep the momentum going!
              </p>
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => {
                    setIsToastDismissed(true);
                    const activeTrack = TRACK_DATA[currentTrackId];
                    if (activeTrack && activeTrack.nodes) {
                      const allExpanded = (activeTrack.nodes as any[]).flatMap((node: any) => {
                        const cSteps = (node.lessonData?.steps || []).filter((s: any) => s.type === "concept");
                        const pSteps = (node.lessonData?.steps || []).filter((s: any) => s.type !== "concept");
                        return [
                          { ...node, nodeType: "lesson", lessonData: { ...node.lessonData, steps: cSteps } },
                          { ...node, id: node.id + "-ex", nodeType: "exercise", lessonData: { ...node.lessonData, steps: pSteps } },
                        ];
                      });
                      const firstActive = allExpanded.find(
                        (n: any, i: number) =>
                          !completedNodes.includes(n.id) &&
                          (i === 0 || completedNodes.includes(allExpanded[i - 1].id)),
                      );
                      if (firstActive) {
                        setActiveLessonNode(firstActive);
                        setView("lesson");
                      }
                    }
                  }}
                  className="text-[10px] font-bold uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white py-1.5 px-3 rounded-lg transition-transform active:scale-95 cursor-pointer"
                >
                  Start Lesson
                </button>
                <button
                  onClick={() => setIsToastDismissed(true)}
                  className="text-[10px] font-bold uppercase tracking-wider text-white/40 hover:text-white/70 transition-colors cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
            <button
              onClick={() => setIsToastDismissed(true)}
              className="text-white/20 hover:text-white/50 transition-colors p-1"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Streak Freeze Used Toast */}
      <AnimatePresence>
        {showFreezeToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-blue-950/95 backdrop-blur-md border border-blue-500/30 shadow-2xl rounded-2xl p-4 text-white flex gap-3.5 items-start"
          >
            <div className="p-2 bg-blue-500/20 rounded-xl text-blue-400 flex-shrink-0 animate-bounce">
              <span>❄️</span>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">
                Streak Freeze Used!
              </h4>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">
                You missed a day, but your <span className="font-bold text-orange-400">Streak Freeze</span> item was consumed to protect your active learning streak! Keep up the great work.
              </p>
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => setShowFreezeToast(false)}
                  className="text-[10px] font-bold uppercase tracking-wider bg-blue-500 hover:bg-blue-605 text-white py-1.5 px-3 rounded-lg transition-transform active:scale-95 cursor-pointer"
                >
                  Awesome
                </button>
              </div>
            </div>
            <button
              onClick={() => setShowFreezeToast(false)}
              className="text-white/20 hover:text-white/50 transition-colors p-1"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Streak Reset Warning Toast */}
      <AnimatePresence>
        {showResetToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-red-950/95 backdrop-blur-md border border-red-500/30 shadow-2xl rounded-2xl p-4 text-white flex gap-3.5 items-start"
          >
            <div className="p-2 bg-red-500/20 rounded-xl text-red-500 flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-red-400">
                Streak Reset
              </h4>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">
                You didn't complete a lesson for over a day, and you didn't have a Streak Freeze. Your progress streak has been reset to 0. Let's start a new streak today!
              </p>
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => {
                    setCurrentTab("courses");
                    setShowResetToast(false);
                  }}
                  className="text-[10px] font-bold uppercase tracking-wider bg-red-500 hover:bg-red-650 text-white py-1.5 px-3 rounded-lg transition-transform active:scale-95 cursor-pointer"
                >
                  Start Fresh
                </button>
                <button
                  onClick={() => setShowResetToast(false)}
                  className="text-[10px] font-bold uppercase tracking-wider text-white/40 hover:text-white/70 transition-colors cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
            <button
              onClick={() => setShowResetToast(false)}
              className="text-white/20 hover:text-white/50 transition-colors p-1"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Daily XP Goal Toast */}
      <AnimatePresence>
        {showDailyGoalToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-orange-950/95 backdrop-blur-md border border-orange-500/30 shadow-2xl rounded-2xl p-4 text-white flex gap-3.5 items-start"
          >
            <div className="p-2 bg-orange-500/20 rounded-xl text-orange-500 flex-shrink-0 animate-bounce">
              <Target className="w-5 h-5 text-orange-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400">
                {showDailyGoalToast.type === 'met' ? 'Daily Goal Met!' : 'Almost There!'}
              </h4>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">
                {showDailyGoalToast.type === 'met' 
                  ? "You've successfully reached your daily XP goal! Fantastic work!" 
                  : "You're very close to reaching your daily XP goal. Keep it up!"}
              </p>
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => setShowDailyGoalToast(null)}
                  className="text-[10px] font-bold uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white py-1.5 px-3 rounded-lg transition-transform active:scale-95 cursor-pointer"
                >
                  Awesome
                </button>
              </div>
            </div>
            <button
              onClick={() => setShowDailyGoalToast(null)}
              className="text-white/20 hover:text-white/50 transition-colors p-1"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponents: LessonView

function LessonView({ lesson, nodeType, onClose, onComplete, theme = "cosmic" }: any) {
  const [currentStep, setCurrentStep] = useState(0);

  // MCQ state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Fill in blank state
  const [blankValue, setBlankValue] = useState("");

  const [status, setStatus] = useState<"idle" | "correct" | "incorrect">(
    "idle",
  );
  const [showHint, setShowHint] = useState(false);

  // If lesson is not fully valid
  if (!lesson || !lesson.steps || lesson.steps.length === 0) {
    return (
      <div
        className={`flex-1 flex items-center justify-center ${theme === "glass" ? "theme-glass bg-transparent text-white" : theme === "night" ? "theme-night bg-black text-white" : "bg-[#0B1120]"}`}
      >
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-orange-500" />
          <h2 className="text-2xl font-bold text-white mb-4">
            Lesson Module Offline
          </h2>
          <p className="text-white/60 mb-6 max-w-sm mx-auto">
            This specific lesson sequence is currently undergoing maintenance.
            Please try another track.
          </p>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const step = lesson.steps[currentStep];
  const progress = (currentStep / lesson.steps.length) * 100;

  const handleCheck = () => {
    if (step.type === "concept") {
      advance();
      return;
    }

    let isCorrect = false;
    if (step.type === "mcq") {
      isCorrect = selectedOption === step.correct;
    } else if (step.type === "fill-blank") {
      // Basic fuzzy check
      isCorrect = blankValue.trim().toLowerCase() === step.answer.toLowerCase();
    }

    if (isCorrect) {
      setStatus("correct");
      setShowHint(false);
      playCorrectSound();
    } else {
      setStatus("incorrect");
      playIncorrectSound();
    }
  };

  const advance = () => {
    if (currentStep < lesson.steps.length - 1) {
      setCurrentStep((s) => s + 1);
      setStatus("idle");
      setSelectedOption(null);
      setBlankValue("");
      setShowHint(false);
    } else {
      playCompleteSound();
      if (onComplete) onComplete();
      onClose(); // Finish lesson
    }
  };

  const goBack = () => {
    if (currentStep === 0) return;
    setCurrentStep((s) => s - 1);
    setStatus("idle");
    setSelectedOption(null);
    setBlankValue("");
    setShowHint(false);
  };

  const canCheck = () => {
    if (step.type === "concept") return true;
    if (step.type === "mcq") return selectedOption !== null;
    if (step.type === "fill-blank") return blankValue.trim().length > 0;
    return false;
  };

  return (
    <div
      className={`w-full h-full text-white flex flex-col relative ${theme === "glass" ? "theme-glass" : theme === "night" ? "theme-night bg-black" : "bg-[#0B1120]"}`}
    >
      {theme === "glass" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[140px]" />
          <div className="absolute bottom-[0%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
        </div>
      )}

      {/* Top Bar */}
      <div
        className={`h-16 flex items-center px-6 gap-6 flex-shrink-0 border-b z-10 relative ${theme === "glass" ? "bg-white/[0.03] backdrop-blur-xl border-white/10" : theme === "night" ? "bg-black border-white/20" : "bg-[#1E293B] border-white/5"}`}
      >
        <button
          onClick={onClose}
          className="text-white/40 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden shadow-inner">
          <div
            className="h-full bg-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto flex flex-col items-center justify-start py-12 md:justify-center p-6 relative">
        <div className="max-w-xl w-full">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest">
                {lesson.title}
              </span>
              <span className="text-[10px] font-bold font-mono uppercase tracking-widest bg-white/10 text-white/60 px-2 py-0.5 rounded-full">
                {(lesson.id || "").replace(/-ex$/, "").toUpperCase()}
              </span>
              {nodeType === "exercise" ? (
                <span className="text-[10px] font-bold uppercase tracking-widest bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">Practice</span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full">Lesson</span>
              )}
            </div>
            <h1 className="text-4xl font-light tracking-tight">{step.title}</h1>
          </div>

          {step.type === "concept" && (
            <div className="space-y-6">
              <p className="text-lg text-white/80 leading-relaxed font-medium">
                {step.text}
              </p>
              {step.image && (
                <div className="my-4">
                  {typeof step.image === "string" ? (
                    BLOCK_COMPONENTS[step.image] ? (
                      <div className="w-full">{React.createElement(BLOCK_COMPONENTS[step.image])}</div>
                    ) : (
                      <div className="w-full rounded-xl overflow-hidden border border-white/10 shadow-lg">
                        <img src={IMAGE_MAP[step.image] || step.image} alt={step.title} className="w-full h-auto object-cover" />
                      </div>
                    )
                  ) : (
                    <div className="w-full">{React.createElement(step.image)}</div>
                  )}
                </div>
              )}
              {step.code && (
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                  <pre
                    className={`relative border rounded-xl p-6 font-mono text-blue-300 text-sm overflow-x-auto shadow-inner leading-relaxed ${theme === "glass" ? "bg-white/5 border-white/20" : "bg-[#1E293B] border-white/10"}`}
                  >
                    <code>{step.code}</code>
                  </pre>
                </div>
              )}
            </div>
          )}

          {step.type === "mcq" && (
            <div className="space-y-6">
              <p className="text-xl font-medium leading-relaxed">
                {step.question}
              </p>
              <div className="space-y-4">
                {step.options.map((opt: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (status !== "idle") return;
                      setSelectedOption(idx);
                    }}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-medium ${
                      selectedOption === idx
                        ? "border-blue-500 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                        : theme === "glass"
                          ? "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10"
                          : "border-white/5 bg-[#1E293B] hover:border-white/30 hover:bg-white/5"
                    } ${status !== "idle" ? "cursor-default" : "cursor-pointer"}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step.type === "fill-blank" && (
            <div className="space-y-8">
              <p className="text-xl font-medium leading-relaxed">
                {step.question}
              </p>
              <div
                className={`border rounded-2xl p-8 font-mono text-blue-300 text-lg flex flex-wrap items-center gap-3 shadow-inner ${theme === "glass" ? "bg-white/5 border-white/20" : "bg-[#1E293B] border-white/10"}`}
              >
                <span>{step.codePre}</span>
                <input
                  type="text"
                  value={blankValue}
                  onChange={(e) => setBlankValue(e.target.value)}
                  disabled={status !== "idle"}
                  className={`bg-transparent border-b-2 text-white outline-none w-32 px-2 py-1 text-center font-mono transition-colors ${
                    status === "idle"
                      ? "border-blue-500 focus:border-white"
                      : status === "correct"
                        ? "border-green-500"
                        : "border-red-500"
                  }`}
                  autoFocus
                  placeholder="..."
                />
                <span>{step.codePost}</span>
              </div>
            </div>
          )}

          {/* AI Hint Section (Visible on wrong answers) */}
          {status === "incorrect" && step.hint && (
            <div className="mt-8 animate-in slide-in-from-bottom-4 fade-in duration-300">
              {!showHint ? (
                <button
                  onClick={() => setShowHint(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-bold hover:bg-purple-500/20 transition-colors"
                >
                  <Zap className="w-4 h-4" /> Ask AI for a Hint
                </button>
              ) : (
                <div className="p-4 rounded-xl border border-purple-500/30 bg-purple-500/10 flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex flex-shrink-0 items-center justify-center">
                    <Zap className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">
                      AI Assistant
                    </p>
                    <p className="text-sm text-purple-100 font-medium leading-relaxed">
                      {step.hint}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className={`border-t flex-shrink-0 transition-colors duration-300 z-10 ${
          status === "idle"
            ? theme === "glass"
              ? "border-white/10 bg-white/[0.03] backdrop-blur-xl"
              : "border-white/10 bg-[#1E293B]"
            : status === "correct"
              ? "border-green-500/30 bg-green-950/40"
              : "border-red-500/30 bg-red-950/40"
        }`}
      >
        <div className="max-w-4xl mx-auto w-full px-6 py-6 sm:py-8 flex items-center justify-between gap-4">
          {currentStep > 0 ? (
            <button
              onClick={goBack}
              className="px-6 py-4 rounded-full font-bold uppercase tracking-widest text-sm border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-all shrink-0"
            >
              Previous
            </button>
          ) : (
            <div className="w-[104px] shrink-0" />
          )}
          <div className="flex-1">
            {status === "correct" && (
              <div className="flex items-center gap-4 text-green-400 font-bold text-2xl animate-in slide-in-from-bottom-2 fade-in">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                  <Check className="w-7 h-7" />
                </div>
                Brilliant!
              </div>
            )}
            {status === "incorrect" && (
              <div className="flex flex-col text-red-400 font-bold animate-in slide-in-from-bottom-2 fade-in">
                <div className="flex items-center gap-4 text-2xl mb-2">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                    <X className="w-7 h-7" />
                  </div>
                  Not quite right.
                </div>
                {step.type === "mcq" && (
                  <span className="text-sm font-medium text-red-200/80 pl-[64px]">
                    The correct answer was: {step.options[step.correct]}
                  </span>
                )}
                {step.type === "fill-blank" && (
                  <span className="text-sm font-medium text-red-200/80 pl-[64px]">
                    The correct answer was: {step.answer}
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            onClick={status === "idle" ? handleCheck : advance}
            disabled={!canCheck() && status === "idle"}
            className={`px-12 py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-all ${
              status === "idle"
                ? canCheck()
                  ? "bg-white text-black hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                  : "bg-white/5 text-white/30 cursor-not-allowed border border-white/10"
                : status === "correct"
                  ? "bg-green-500 text-white hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                  : "bg-red-500 text-white hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            }`}
          >
            {status === "idle" ? "Check" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
