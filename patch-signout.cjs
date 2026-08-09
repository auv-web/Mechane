const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setView("landing");
  };`;

const replacement = `  const handleSignOut = async () => {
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
  };`;

if(code.includes(target)) {
    code = code.replace(target, replacement);
    fs.writeFileSync('src/App.tsx', code);
    console.log("Success");
} else {
    console.log("Target not found");
}
