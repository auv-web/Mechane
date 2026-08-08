const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lastDate = new Date(lastCompleted);
  lastDate.setHours(0, 0, 0, 0);`;

const replacement = `  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let lastDate = new Date(lastCompleted);
  if (lastCompleted.includes("-") && lastCompleted.split("-").length === 3) {
    const [y, m, d] = lastCompleted.split("-").map(Number);
    lastDate = new Date(y, m - 1, d);
  }
  lastDate.setHours(0, 0, 0, 0);`;

code = code.replace(target, replacement);
fs.writeFileSync('src/App.tsx', code);
