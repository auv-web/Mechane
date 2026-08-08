const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');
code = code.replace(
`export function computeStreakStatus(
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
  const todayStr = new Date().toDateString();`,
`export function computeStreakStatus(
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
  const todayStr = getTodayDateStr();`);
  
code = code.replace(
`  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lastDate = new Date(lastCompleted);
  lastDate.setHours(0, 0, 0, 0);`,
`  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let lastDate = new Date(lastCompleted);
  if (lastCompleted.includes("-") && lastCompleted.split("-").length === 3) {
    const [y, m, d] = lastCompleted.split("-").map(Number);
    lastDate = new Date(y, m - 1, d);
  }
  lastDate.setHours(0, 0, 0, 0);`);
fs.writeFileSync('src/App.tsx', code);
