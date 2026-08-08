import React, { useState } from "react";
import { colors } from "./tokens";
import { useGoogleFonts } from "./useGoogleFonts";
import { RedesignLanding } from "./LandingPage";
import { RedesignDashboard } from "./Dashboard";
import { RedesignLessonView } from "./LessonView";
import { getTrackMeta } from "./trackMeta";

type View = "landing" | "dashboard" | "lesson";

export default function RedesignApp() {
  useGoogleFonts();
  const [view, setView] = useState<View>("landing");
  const [activeNode, setActiveNode] = useState<any>(null);
  const [activeTrackId, setActiveTrackId] = useState<string>("");

  return (
    <div style={{ backgroundColor: colors.page }} className="w-full h-full overflow-y-auto">
      <div className="fixed top-3 right-3 z-50 bg-black/80 text-white text-[10px] font-mono px-2.5 py-1 rounded-full pointer-events-none">
        redesign preview
      </div>

      {view === "landing" && <RedesignLanding onStart={() => setView("dashboard")} />}

      {view === "dashboard" && (
        <RedesignDashboard
          onOpenLesson={(node, trackId) => {
            setActiveNode(node);
            setActiveTrackId(trackId);
            setView("lesson");
          }}
        />
      )}

      {view === "lesson" && (
        <RedesignLessonView
          lesson={activeNode?.lessonData}
          accent={getTrackMeta(activeTrackId).accent}
          onClose={() => setView("dashboard")}
        />
      )}
    </div>
  );
}
