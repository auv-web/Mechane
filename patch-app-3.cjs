const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  `            className={\`py-6 translate-y-[1px] transition-colors border-b-2 hover:text-white hover:border-white/50 \${currentTab === "store" && view === "dashboard" ? "text-white border-white" : "border-transparent text-white/40"}\`}
          >
            STORE
          </button>`,
  `            className={\`py-6 translate-y-[1px] transition-colors border-b-2 hover:text-white hover:border-white/50 \${currentTab === "store" && view === "dashboard" ? "text-white border-white" : "border-transparent text-white/40"}\`}
          >
            STORE
          </button>
          <button
            onClick={() => {
              setCurrentTab("codebits");
              if (view !== "dashboard") setView("dashboard");
            }}
            className={\`py-6 translate-y-[1px] transition-colors border-b-2 hover:text-white hover:border-white/50 \${currentTab === "codebits" && view === "dashboard" ? "text-white border-white" : "border-transparent text-white/40"}\`}
          >
            CODE BITS
          </button>`
);

code = code.replace(
  `            <ShoppingCart className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Store</span>
          </button>`,
  `            <ShoppingCart className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Store</span>
          </button>

          <button
            onClick={() => {
              setCurrentTab("codebits");
              setView("dashboard");
            }}
            className={\`flex flex-col items-center gap-1 cursor-pointer transition-all p-1.5 \${
              currentTab === "codebits" 
                ? (activeTheme === "light" ? "text-green-600 scale-105 font-bold" : "text-green-400 scale-105 font-bold") 
                : (activeTheme === "light" ? "text-slate-400 hover:text-slate-700" : "text-white/40 hover:text-white")
            }\`}
          >
            <Code2 className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Codes</span>
          </button>`
);

fs.writeFileSync('src/App.tsx', code);
