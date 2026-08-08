import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { TRACK_DATA } from '../data/courses';
import { fonts, getThemeColors, getTrackAccent } from '../lib/designTokens';
import { MechaneLogoMark } from './MechaneLogoMark';

export function LandingPage({ onSignIn, onSignUp, onStart, activeTheme, session }: { onSignIn: () => void, onSignUp: () => void, onStart: () => void, activeTheme: string, session: any }) {
  const { page, surface, border, ink, inkMuted, inkFaint, brand, isLight } = getThemeColors(activeTheme);
  const tracks = Object.values(TRACK_DATA) as any[];

  return (
    <div
      style={{ backgroundColor: page, color: ink, fontFamily: fonts.body }}
      className="min-h-screen flex flex-col"
    >
      {/* Nav */}
      <header className="flex items-center justify-between px-6 md:px-10 py-6 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <MechaneLogoMark isLight={isLight} />
          <div className="flex flex-col leading-none">
            <span style={{ color: ink }} className="font-bold text-[17px] tracking-tight">Mechane</span>
            <span style={{ color: brand }} className="text-[10px] font-bold uppercase tracking-[0.2em] mt-0.5">Learn</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!session && (
            <>
              <button onClick={onSignIn} style={{ color: inkMuted }} className="text-sm font-semibold hover:opacity-80 transition-opacity">
                Login
              </button>
              <button
                onClick={onSignUp}
                style={{ backgroundColor: brand }}
                className="px-5 py-2.5 rounded-full text-sm font-bold text-white hover:brightness-110 transition-all"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 px-6 md:px-10">
        <section className="max-w-6xl mx-auto pt-10 md:pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span
              style={{ color: brand, backgroundColor: isLight ? 'rgba(59,130,246,0.1)' : 'rgba(59,130,246,0.14)' }}
              className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1" strokeWidth={2.5} />
              Robotics &amp; code, one lesson at a time
            </span>
            <h1
              style={{ fontFamily: fonts.display, color: ink }}
              className="mt-5 text-[2.75rem] md:text-6xl leading-[1.05] font-medium tracking-tight"
            >
              Learn to build things that move.
            </h1>
            <p style={{ color: inkMuted }} className="mt-6 text-lg leading-relaxed max-w-md">
              Bite-sized, hands-on lessons in Python and block coding for SPIKE Prime, EV3, and more —
              written to get you from first line of code to a working robot.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onStart}
                style={{ backgroundColor: brand }}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold text-white hover:brightness-110 active:scale-[0.98] transition-all"
              >
                {session ? 'Go to Dashboard' : 'Start without signing in'} <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </button>
              {!session && (
                <button
                  onClick={onSignUp}
                  style={{ color: ink, border: `1.5px solid ${border}` }}
                  className="px-7 py-4 rounded-full font-bold hover:bg-white/[0.06] active:scale-[0.98] transition-all"
                >
                  Create an account
                </button>
              )}
            </div>
          </div>

          <div style={{ backgroundColor: surface, border: `1.5px solid ${border}` }} className="rounded-2xl p-2">
            <div className="rounded-xl overflow-hidden cursor-pointer group" onClick={onStart}>
              <div style={{ borderColor: border }} className="h-9 border-b flex items-center gap-1.5 px-4">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
              </div>
              <pre
                style={{ fontFamily: fonts.mono, color: ink }}
                className="text-[13px] leading-relaxed p-6 overflow-x-auto group-hover:opacity-70 transition-opacity"
              >
{`import motor_pair
from hub import port

motor_pair.pair(motor_pair.PAIR_1, port.A, port.B)
motor_pair.move_for_degrees(
    motor_pair.PAIR_1, 720, 0, 50
)`}
              </pre>
            </div>
          </div>
        </section>

        {/* Tracks */}
        <section className="max-w-6xl mx-auto pb-24">
          <div className="flex items-baseline justify-between mb-6">
            <h2 style={{ fontFamily: fonts.display, color: ink }} className="text-2xl font-medium">
              Choose your track
            </h2>
            <span style={{ color: inkFaint }} className="text-sm hidden sm:block">{tracks.length} tracks available</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tracks.map((track) => {
              const meta = getTrackAccent(track.id);
              const Icon = meta.icon;
              return (
                <div
                  key={track.id}
                  onClick={onStart}
                  style={{ backgroundColor: surface, border: `1.5px solid ${border}` }}
                  className="rounded-2xl p-5 cursor-pointer transition-colors hover:border-white/20"
                >
                  <div style={{ backgroundColor: meta.bg, color: meta.fg }} className="w-11 h-11 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" strokeWidth={2.25} />
                  </div>
                  <div style={{ color: meta.fg }} className="text-xs font-bold uppercase tracking-wide mb-1">{meta.kind}</div>
                  <h3 style={{ color: ink }} className="font-bold text-[15px] mb-1.5">{meta.label}</h3>
                  <p style={{ color: inkMuted }} className="text-sm leading-snug line-clamp-2">{track.subtitle}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section className="max-w-6xl mx-auto pb-28">
          <h2 style={{ fontFamily: fonts.display, color: ink }} className="text-2xl font-medium mb-8">
            How it works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: '1', title: 'Pick a track', body: "Choose the hardware and language you're learning on." },
              { n: '2', title: 'Learn by doing', body: 'Short concepts, real code, and quick checks — no filler.' },
              { n: '3', title: 'Build streaks', body: 'Practice daily and watch your skills compound.' },
            ].map((step) => (
              <div key={step.n}>
                <div style={{ color: brand, borderColor: border }} className="text-sm font-bold w-9 h-9 rounded-full border-2 flex items-center justify-center mb-4">
                  {step.n}
                </div>
                <h3 style={{ color: ink }} className="font-bold mb-1.5">{step.title}</h3>
                <p style={{ color: inkMuted }} className="text-sm leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
