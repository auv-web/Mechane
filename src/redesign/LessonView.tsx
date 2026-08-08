import React, { useState } from "react";
import { X, Check, ExternalLink, Lightbulb } from "lucide-react";
import { colors, fonts } from "./tokens";
import { Button } from "./ui";

export function RedesignLessonView({
  lesson,
  accent,
  onClose,
}: {
  lesson: any;
  accent: { fg: string; fgDark: string; bg: string };
  onClose: () => void;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [blankValue, setBlankValue] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "incorrect">("idle");
  const [showHint, setShowHint] = useState(false);

  const steps = lesson?.steps || [];
  const step = steps[currentStep];
  const progress = steps.length ? (currentStep / steps.length) * 100 : 0;

  if (!step) {
    return (
      <div style={{ backgroundColor: colors.page }} className="min-h-full w-full flex items-center justify-center">
        <div className="text-center">
          <p style={{ color: colors.ink, fontFamily: fonts.display }} className="text-xl mb-4">
            Nothing here yet.
          </p>
          <Button onClick={onClose}>Back</Button>
        </div>
      </div>
    );
  }

  const resetStepState = () => {
    setStatus("idle");
    setSelectedOption(null);
    setBlankValue("");
    setShowHint(false);
  };

  const advance = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((s) => s + 1);
      resetStepState();
    } else {
      onClose();
    }
  };

  const goBack = () => {
    if (currentStep === 0) return;
    setCurrentStep((s) => s - 1);
    resetStepState();
  };

  const handleCheck = () => {
    if (step.type === "concept") {
      advance();
      return;
    }
    let isCorrect = false;
    if (step.type === "mcq") isCorrect = selectedOption === step.correct;
    else if (step.type === "fill-blank")
      isCorrect = blankValue.trim().toLowerCase() === String(step.answer).toLowerCase();

    setStatus(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setShowHint(false);
  };

  const canCheck = () => {
    if (step.type === "concept") return true;
    if (step.type === "mcq") return selectedOption !== null;
    if (step.type === "fill-blank") return blankValue.trim().length > 0;
    return false;
  };

  return (
    <div style={{ backgroundColor: colors.page, fontFamily: fonts.body }} className="min-h-full w-full flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-5 px-6 py-5 max-w-3xl mx-auto w-full">
        <button onClick={onClose} style={{ color: colors.inkFaint }} className="hover:text-white transition-colors shrink-0">
          <X className="w-5 h-5" />
        </button>
        <div style={{ backgroundColor: colors.border }} className="flex-1 h-2 rounded-full overflow-hidden">
          <div
            style={{ width: `${progress}%`, backgroundColor: accent.fg }}
            className="h-full rounded-full transition-all duration-500 ease-out"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto flex justify-center px-6 py-4">
        <div className="max-w-xl w-full">
          <div
            style={{ color: accent.fg, backgroundColor: accent.bg }}
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4"
          >
            {step.type === "concept" ? "Concept" : step.type === "mcq" ? "Quick check" : "Fill in the blank"}
          </div>
          <h1 style={{ fontFamily: fonts.display, color: colors.ink }} className="text-3xl font-medium mb-6 leading-tight">
            {step.title}
          </h1>

          {step.type === "concept" && (
            <div className="space-y-5">
              {step.text && (
                <p style={{ color: colors.inkMuted }} className="text-[17px] leading-relaxed">
                  {step.text}
                </p>
              )}
              {step.code && (
                <pre
                  style={{ backgroundColor: colors.surface, fontFamily: fonts.mono }}
                  className="text-[13px] leading-relaxed text-white/90 rounded-xl p-5 overflow-x-auto"
                >
                  <code>{step.code}</code>
                </pre>
              )}
              {step.source && (
                <a
                  href={step.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: accent.fg, borderColor: accent.fg }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold hover:opacity-80 transition-opacity"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {step.source.label}
                </a>
              )}
            </div>
          )}

          {step.type === "mcq" && (
            <div className="space-y-5">
              <p style={{ color: colors.inkMuted }} className="text-[17px] leading-relaxed">{step.question}</p>
              <div className="space-y-2.5">
                {step.options.map((opt: string, i: number) => {
                  const isSelected = selectedOption === i;
                  const revealCorrect = status !== "idle" && i === step.correct;
                  const revealWrong = status === "incorrect" && isSelected && i !== step.correct;
                  return (
                    <button
                      key={i}
                      disabled={status !== "idle"}
                      onClick={() => setSelectedOption(i)}
                      style={{
                        borderColor: revealCorrect
                          ? colors.teal
                          : revealWrong
                            ? colors.error
                            : isSelected
                              ? accent.fg
                              : colors.border,
                        backgroundColor: revealCorrect
                          ? colors.tealBg
                          : revealWrong
                            ? colors.errorBg
                            : isSelected
                              ? accent.bg
                              : colors.surface,
                        color: colors.ink,
                      }}
                      className="w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm font-medium transition-colors disabled:cursor-default"
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {step.hint && status === "idle" && (
                <button
                  onClick={() => setShowHint((h) => !h)}
                  style={{ color: colors.inkFaint }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-white transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" /> {showHint ? step.hint : "Show a hint"}
                </button>
              )}
            </div>
          )}

          {step.type === "fill-blank" && (
            <div className="space-y-5">
              <p style={{ color: colors.inkMuted }} className="text-[17px] leading-relaxed">{step.question}</p>
              <div
                style={{ backgroundColor: colors.surface, fontFamily: fonts.mono }}
                className="rounded-xl p-5 text-white/90 text-[13px] flex flex-wrap items-center gap-1"
              >
                <span>{step.codePre}</span>
                <input
                  value={blankValue}
                  disabled={status !== "idle"}
                  onChange={(e) => setBlankValue(e.target.value)}
                  style={{ borderColor: accent.fg, color: accent.fg }}
                  className="bg-transparent border-b-2 outline-none px-1 w-32"
                  autoFocus
                />
                <span>{step.codePost}</span>
              </div>
              {step.hint && status === "idle" && (
                <button
                  onClick={() => setShowHint((h) => !h)}
                  style={{ color: colors.inkFaint }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-white transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" /> {showHint ? step.hint : "Show a hint"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderColor: colors.border }} className="border-t px-6 py-5">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-4">
          {currentStep > 0 ? (
            <Button variant="ghost" onClick={goBack}>Previous</Button>
          ) : (
            <div className="w-[100px]" />
          )}

          <div className="flex-1 text-center text-sm font-semibold">
            {status === "correct" && (
              <span style={{ color: colors.teal }} className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4" strokeWidth={3} /> Nice work!
              </span>
            )}
            {status === "incorrect" && (
              <span style={{ color: colors.error }}>
                Not quite — {step.type === "mcq" ? step.options[step.correct] : step.answer}
              </span>
            )}
          </div>

          <Button
            onClick={status === "idle" ? handleCheck : advance}
            disabled={status === "idle" && !canCheck()}
          >
            {status === "idle" ? "Check" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}
