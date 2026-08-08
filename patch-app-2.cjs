const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  `import {
  ArrowRight,
  Check,
  X,
  Lock,
  Target,
  Crown,
  ShoppingCart,
  ExternalLink,`,
  `import { CodeBits } from "./components/CodeBits";
import {
  ArrowRight,
  Check,
  X,
  Lock,
  Target,
  Crown,
  ShoppingCart,
  ExternalLink,
  Code2,`
);

code = code.replace(
  `const [currentTab, setCurrentTab] = useState<"courses" | "practice" | "leaderboard" | "store">("courses");`,
  `const [currentTab, setCurrentTab] = useState<"courses" | "practice" | "leaderboard" | "store" | "codebits">("courses");`
);

code = code.replace(
  `      return (
        <div className="flex-1 flex flex-col items-center justify-start bg-[#0F172A] pt-4 pb-28 md:py-12 overflow-y-auto w-full">`,
  `    if (currentTab === "codebits") {
      return <CodeBits activeTheme={activeTheme} session={session} />;
    }

      return (
        <div className="flex-1 flex flex-col items-center justify-start bg-[#0F172A] pt-4 pb-28 md:py-12 overflow-y-auto w-full">`
);

fs.writeFileSync('src/App.tsx', code);
