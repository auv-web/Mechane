import React from "react";
import { colors, fonts } from "./tokens";

export function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-3 text-[15px]",
    lg: "px-7 py-4 text-base",
  };

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none";

  const variants: Record<string, React.CSSProperties> = {
    primary: { backgroundColor: colors.coral, color: "#fff" },
    secondary: { backgroundColor: colors.surfaceHover, color: colors.ink },
    ghost: { backgroundColor: "transparent", color: colors.ink, border: `1.5px solid ${colors.border}` },
    danger: { backgroundColor: "transparent", color: colors.error },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ fontFamily: fonts.body, ...variants[variant] }}
      className={`${base} ${sizes[size]} ${variant === "primary" ? "hover:brightness-110" : "hover:bg-white/[0.06]"} ${className}`}
    >
      {children}
    </button>
  );
}

export function Card({
  children,
  className = "",
  onClick,
  hoverable = false,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      style={{ backgroundColor: colors.surface, border: `1.5px solid ${colors.border}` }}
      className={`rounded-2xl transition-colors ${hoverable ? "hover:border-white/20 cursor-pointer" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function Tag({
  children,
  fg,
  bg,
}: {
  children: React.ReactNode;
  fg: string;
  bg: string;
}) {
  return (
    <span
      style={{ color: fg, backgroundColor: bg, fontFamily: fonts.body }}
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold"
    >
      {children}
    </span>
  );
}

export function ProgressRing({
  percent,
  size = 96,
  stroke = 8,
  color = colors.coral,
  trackColor = colors.border,
  label,
  sublabel,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sublabel?: string;
}) {
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - Math.min(1, percent / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke={trackColor} strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      {(label || sublabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {label && (
            <span style={{ color: colors.ink, fontFamily: fonts.body }} className="text-lg font-bold">
              {label}
            </span>
          )}
          {sublabel && (
            <span style={{ color: colors.inkMuted, fontFamily: fonts.body }} className="text-[10px] font-medium">
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
