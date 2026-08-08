import React, { useMemo, useState } from "react";
import { Check, Lock, Play, Flame, Trophy } from "lucide-react";
import { TRACK_DATA } from "../data/courses";
import { colors, fonts } from "./tokens";
import { Card, ProgressRing, Tag } from "./ui";
import { getTrackMeta, TRACK_ORDER } from "./trackMeta";

export function RedesignDashboard({ onOpenLesson }: { onOpenLesson: (node: any, trackId: string) => void }) {
  const trackIds = useMemo(() => {
    const ids = Object.keys(TRACK_DATA);
    return ids.sort((a, b) => TRACK_ORDER.indexOf(a) - TRACK_ORDER.indexOf(b));
  }, []);
  const [currentTrackId, setCurrentTrackId] = useState(trackIds[0]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const track = TRACK_DATA[currentTrackId];
  const meta = getTrackMeta(currentTrackId);

  const nodes = track.nodes as any[];

  return (
    <div style={{ backgroundColor: colors.page, fontFamily: fonts.body }} className="min-h-full w-full flex">
      {/* Track switcher */}
      <aside
        style={{ borderColor: colors.border, backgroundColor: colors.surface }}
        className="hidden lg:flex w-64 shrink-0 border-r flex-col p-5 gap-1 overflow-y-auto"
      >
        <p style={{ color: colors.inkFaint }} className="text-xs font-bold uppercase tracking-wide mb-3 px-2">
          Tracks
        </p>
        {trackIds.map((id) => {
          const m = getTrackMeta(id);
          const Icon = m.icon;
          const active = id === currentTrackId;
          return (
            <button
              key={id}
              onClick={() => setCurrentTrackId(id)}
              style={active ? { backgroundColor: m.accent.bg, color: m.accent.fg } : { color: colors.inkMuted }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-semibold transition-colors hover:bg-white/[0.06]"
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={2.25} />
              <span className="truncate">{m.label}</span>
            </button>
          );
        })}
      </aside>

      {/* Path */}
      <main className="flex-1 min-w-0 overflow-y-auto px-6 md:px-12 py-10">
        <div className="max-w-xl mx-auto">
          <div className="mb-10 text-center">
            <Tag fg={meta.accent.fg} bg={meta.accent.bg}>{meta.kind}</Tag>
            <h1 style={{ fontFamily: fonts.display, color: colors.ink }} className="mt-4 text-3xl font-medium">
              {track.subtitle}
            </h1>
            <p style={{ color: colors.inkFaint }} className="mt-2 text-sm">{track.source}</p>
          </div>

          <div className="flex flex-col items-center gap-3">
            {nodes.map((node, idx) => {
              const isCompleted = completedIds.includes(node.id);
              const isActive = !isCompleted && (idx === 0 || completedIds.includes(nodes[idx - 1].id));
              const showModuleHeader = idx === 0 || nodes[idx - 1].module !== node.module;

              return (
                <React.Fragment key={node.id}>
                  {showModuleHeader && (
                    <div
                      style={{ color: colors.inkMuted }}
                      className="w-full text-center text-xs font-bold uppercase tracking-wide mt-6 mb-2"
                    >
                      {node.module || "General"}
                    </div>
                  )}
                  <Card
                    hoverable={isActive || isCompleted}
                    onClick={() => {
                      if (!isActive && !isCompleted) return;
                      if (isActive && !isCompleted) setCompletedIds((c) => [...c, node.id]);
                      onOpenLesson(node, currentTrackId);
                    }}
                    className={`w-full flex items-center gap-4 p-4 ${!isActive && !isCompleted ? "opacity-50" : ""}`}
                  >
                    <div
                      style={{
                        backgroundColor: isCompleted ? colors.tealBg : isActive ? meta.accent.bg : colors.surfaceMuted,
                        color: isCompleted ? colors.teal : isActive ? meta.accent.fg : colors.inkFaint,
                      }}
                      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                    >
                      {isCompleted ? (
                        <Check className="w-5 h-5" strokeWidth={2.5} />
                      ) : isActive ? (
                        <Play className="w-4 h-4 ml-0.5" strokeWidth={2.5} fill="currentColor" />
                      ) : (
                        <Lock className="w-4 h-4" strokeWidth={2.25} />
                      )}
                    </div>
                    <div className="min-w-0 text-left">
                      <p style={{ color: colors.ink }} className="font-bold text-sm truncate">
                        {node.title}
                      </p>
                      <p style={{ color: colors.inkFaint }} className="text-xs mt-0.5">
                        {isCompleted ? "Completed" : isActive ? "Up next" : "Locked"}
                      </p>
                    </div>
                  </Card>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </main>

      {/* Stats */}
      <aside className="hidden xl:flex w-72 shrink-0 flex-col gap-8 p-6">
        <Card className="p-6 flex flex-col items-center">
          <p style={{ color: colors.inkFaint }} className="text-xs font-bold uppercase tracking-wide mb-4 self-start">
            Daily goal
          </p>
          <ProgressRing percent={40} color={colors.coral} trackColor={colors.surfaceMuted} label="40%" sublabel="20 / 50 XP" />
        </Card>

        <Card className="p-6">
          <p style={{ color: colors.inkFaint }} className="text-xs font-bold uppercase tracking-wide mb-4 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5" style={{ color: colors.gold }} strokeWidth={2.5} /> Streak
          </p>
          <p style={{ color: colors.ink, fontFamily: fonts.display }} className="text-3xl font-medium">
            {completedIds.length} day{completedIds.length === 1 ? "" : "s"}
          </p>
          <p style={{ color: colors.inkFaint }} className="text-xs mt-1">Complete a lesson today to keep it going.</p>
        </Card>

        <Card className="p-6">
          <p style={{ color: colors.inkFaint }} className="text-xs font-bold uppercase tracking-wide mb-4 flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5" style={{ color: colors.gold }} strokeWidth={2.5} /> Top builders
          </p>
          <div className="space-y-3">
            {[
              { name: "kyle_builder35", xp: "4,209" },
              { name: "robot_inv_101", xp: "3,882" },
            ].map((u, i) => (
              <div key={u.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span style={{ color: colors.inkFaint }} className="text-xs font-mono w-4">{i + 1}</span>
                  <span style={{ color: colors.ink }} className="font-semibold truncate">{u.name}</span>
                </div>
                <span style={{ color: colors.inkFaint }} className="text-xs font-mono shrink-0">{u.xp}</span>
              </div>
            ))}
          </div>
        </Card>
      </aside>
    </div>
  );
}
