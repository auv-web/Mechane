const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `      if (data && !error) {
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
        }
        
        const savedAvatarUrl = localStorage.getItem(\`mechane_avatar_\${session.user.id}\`) || '';
        if (pfAvatarUrl) {
          setAppAvatarUrl(pfAvatarUrl);
        } else if (savedAvatarUrl) {
          setAppAvatarUrl(savedAvatarUrl);
        }
        
        try {
          localStorage.setItem("mechane_xp", String(pfXp));
          localStorage.setItem("mechane_streak", String(pfStreak));
          localStorage.setItem("mechane_inventory", JSON.stringify(pfInventory));
          if (pfUsername) localStorage.setItem(\`mechane_username_\${session.user.id}\`, pfUsername);
          if (pfLastCompleted) localStorage.setItem("mechane_last_completed_date", pfLastCompleted);
        } catch (e) {}
      }`;

const replacement = `      if (data && !error) {
        const pfXp = data.xp || 0;
        const pfStreak = data.streak || 0;
        const pfInventory = data.inventory || [];
        const pfUsername = data.username || '';
        const pfAvatarUrl = data.avatar_url || '';
        const pfLastCompleted = data.last_completed_date || '';

        setXp(pfXp);
        setStreak(pfStreak);
        setInventory(pfInventory);
        setLastCompletedDate(pfLastCompleted || null);
        
        const savedAvatarUrl = localStorage.getItem(\`mechane_avatar_\${session.user.id}\`) || '';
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
          if (pfUsername) localStorage.setItem(\`mechane_username_\${session.user.id}\`, pfUsername);
          if (pfLastCompleted) localStorage.setItem("mechane_last_completed_date", pfLastCompleted);
        } catch (e) {}
      } else {
        // No data found for the new user, so reset all local state to default
        setXp(0);
        setStreak(0);
        setInventory([]);
        setLastCompletedDate(null);
        setAppAvatarUrl("");
        
        localStorage.removeItem("mechane_xp");
        localStorage.removeItem("mechane_streak");
        localStorage.removeItem("mechane_inventory");
        localStorage.removeItem("mechane_last_completed_date");
      }`;

if(code.includes(target)) {
    code = code.replace(target, replacement);
    fs.writeFileSync('src/App.tsx', code);
    console.log("Success");
} else {
    console.log("Target not found");
}
