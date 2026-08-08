const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  `className={\`w-full h-full font-sans flex flex-col overflow-hidden relative \${activeTheme === "glass" ? "theme-glass text-white bg-slate-950" : activeTheme === "night" ? "theme-night text-white bg-black" : activeTheme === "light" ? "theme-light text-slate-900 bg-slate-50" : "bg-[#0B1120] text-[#E0E0E0]"}\`}`,
  `className={\`w-full h-full font-sans flex flex-col overflow-hidden relative \${activeTheme === "glass" ? "theme-glass text-white" : activeTheme === "night" ? "theme-night text-white" : activeTheme === "light" ? "theme-light text-slate-900" : "text-[#E0E0E0]"}\`}`
);

code = code.replace(
  `  React.useEffect(() => {
    try {
      localStorage.setItem("mechane_theme", activeTheme);
    } catch (e) {}
  }, [activeTheme]);`,
  `  React.useEffect(() => {
    try {
      localStorage.setItem("mechane_theme", activeTheme);
      const themeColors = getThemeColors(activeTheme);
      document.documentElement.style.backgroundColor = themeColors.page;
      document.body.style.backgroundColor = themeColors.page;
    } catch (e) {}
  }, [activeTheme]);`
);

fs.writeFileSync('src/App.tsx', code);
