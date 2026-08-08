import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { TRACK_DATA } from "../data/courses";
import { colors, fonts } from "./tokens";
import { Button, Card, Tag } from "./ui";
import { getTrackMeta } from "./trackMeta";

export function RedesignLanding({ onStart }: { onStart: () => void }) {
  const tracks = Object.values(TRACK_DATA) as any[];

  return (
    <div style={{ backgroundColor: colors.page, fontFamily: fonts.body }} className="min-h-full w-full">
      <header className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-6">
        <div className="flex items-center gap-2.5">
          <div
            style={{ backgroundColor: colors.coral }}
            className="w-8 h-8 rounded-lg flex items-center justify-center"
          >
            <span style={{ fontFamily: fonts.display }} className="text-white text-base leading-none pb-0.5">
              M
            </span>
          </div>
          <span style={{ color: colors.ink }} className="font-bold text-[17px] tracking-tight">
            Mechane
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: colors.inkMuted }}>
          <a className="hover:text-white transition-colors" href="#tracks">Tracks</a>
          <a className="hover:text-white transition-colors" href="#how">How it works</a>
        </nav>
        <Button size="sm" onClick={onStart}>
          Get started
        </Button>
      </header>

      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Tag fg={colors.coral} bg={colors.coralBg}>
            <Sparkles className="w-3.5 h-3.5 mr-1" strokeWidth={2.5} />
            Robotics &amp; code, one lesson at a time
          </Tag>
          <h1
            style={{ fontFamily: fonts.display, color: colors.ink }}
            className="mt-5 text-[2.75rem] md:text-6xl leading-[1.05] font-medium tracking-tight"
          >
            Learn to program things that move.
          </h1>
          <p style={{ color: colors.inkMuted }} className="mt-6 text-lg leading-relaxed max-w-md">
            Bite-sized, hands-on lessons in Python and block coding for SPIKE Prime, EV3, and more —
            written to get you from first line of code to a working robot.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={onStart}>
              Start learning <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </Button>
            <Button size="lg" variant="ghost" onClick={onStart}>
              Browse tracks
            </Button>
          </div>
        </div>

        <Card className="p-2">
          <div className="rounded-xl overflow-hidden">
            <div
              style={{ backgroundColor: colors.surfaceMuted, borderColor: colors.border }}
              className="h-9 border-b flex items-center gap-1.5 px-4"
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.coral }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.gold }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.teal }} />
            </div>
            <pre
              style={{ fontFamily: fonts.mono, color: colors.ink }}
              className="text-[13px] leading-relaxed p-6 overflow-x-auto"
            >
{`import motor_pair
from hub import port

motor_pair.pair(motor_pair.PAIR_1, port.A, port.B)
motor_pair.move_for_degrees(
    motor_pair.PAIR_1, 720, 0, 50
)`}
            </pre>
          </div>
        </Card>
      </section>

      <section id="tracks" className="max-w-6xl mx-auto px-6 md:px-10 pb-24">
        <div className="flex items-baseline justify-between mb-6">
          <h2 style={{ fontFamily: fonts.display, color: colors.ink }} className="text-2xl font-medium">
            Choose your track
          </h2>
          <span style={{ color: colors.inkFaint }} className="text-sm hidden sm:block">
            {tracks.length} tracks available
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tracks.map((track, i) => {
            const meta = getTrackMeta(track.id);
            const Icon = meta.icon;
            return (
              <Card key={track.id} hoverable onClick={onStart} className="p-5">
                <div
                  style={{ backgroundColor: meta.accent.bg, color: meta.accent.fg }}
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                >
                  <Icon className="w-5 h-5" strokeWidth={2.25} />
                </div>
                <div style={{ color: meta.accent.fg }} className="text-xs font-bold uppercase tracking-wide mb-1">
                  {meta.kind}
                </div>
                <h3 style={{ color: colors.ink }} className="font-bold text-[15px] mb-1.5">
                  {meta.label}
                </h3>
                <p style={{ color: colors.inkMuted }} className="text-sm leading-snug line-clamp-2">
                  {track.subtitle}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="how" className="max-w-6xl mx-auto px-6 md:px-10 pb-28">
        <h2 style={{ fontFamily: fonts.display, color: colors.ink }} className="text-2xl font-medium mb-8">
          How it works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { n: "1", title: "Pick a track", body: "Choose the hardware and language you're learning on." },
            { n: "2", title: "Learn by doing", body: "Short concepts, real code, and quick checks — no filler." },
            { n: "3", title: "Build streaks", body: "Practice daily and watch your skills compound." },
          ].map((step) => (
            <div key={step.n}>
              <div
                style={{ color: colors.coral, borderColor: colors.border }}
                className="text-sm font-bold w-9 h-9 rounded-full border-2 flex items-center justify-center mb-4"
              >
                {step.n}
              </div>
              <h3 style={{ color: colors.ink }} className="font-bold mb-1.5">{step.title}</h3>
              <p style={{ color: colors.inkMuted }} className="text-sm leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
