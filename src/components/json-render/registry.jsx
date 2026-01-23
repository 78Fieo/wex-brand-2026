import React from "react";
import { useDataBinding, useDataValue } from "@json-render/react";

const toneClasses = {
  neutral: "bg-white border-[#E1E8FF]",
  info: "bg-[#F3F7FF] border-[#C9DAFF]",
  warning: "bg-[#FFF7ED] border-[#F4D7B5]",
  danger: "bg-[#FFF5F5] border-[#F2B8B8]",
  success: "bg-[#F1FBF6] border-[#BDE5D0]",
};

const pillClasses = {
  neutral: "bg-[#F5F7FF] text-[#5D688C] border-[#E1E8FF]",
  info: "bg-[#E6EEFF] text-[#1C6EFF] border-[#C9DAFF]",
  warning: "bg-[#FFF3E0] text-[#B45309] border-[#F4D7B5]",
  danger: "bg-[#FFE5E5] text-[#B91C1C] border-[#F2B8B8]",
  success: "bg-[#E7F8EF] text-[#047857] border-[#BDE5D0]",
};

function Card({ element, children }) {
  const { title, subtitle, tone = "neutral", badge } = element.props;
  const toneClass = toneClasses[tone] || toneClasses.neutral;

  return (
    <div className={`rounded-2xl border ${toneClass} p-4 shadow-sm`}>
      <div className="space-y-1">
        {badge && (
          <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#7A87B2]">
            {badge}
          </div>
        )}
        <div className="text-sm font-bold text-[#172DA1]">{title}</div>
        {subtitle && <div className="text-xs text-[#7A87B2]">{subtitle}</div>}
      </div>
      {children && <div className="mt-3 space-y-3">{children}</div>}
    </div>
  );
}

function Section({ element, children }) {
  const { title } = element.props;
  return (
    <div className="space-y-2">
      {title && (
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A87B2]">
          {title}
        </div>
      )}
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Text({ element }) {
  const { text, variant = "body" } = element.props;
  const variantClasses = {
    body: "text-sm text-[#4D5A8C]",
    muted: "text-xs text-[#7A87B2]",
    label: "text-[11px] font-semibold text-[#7A87B2]",
    emphasis: "text-sm font-semibold text-[#172DA1]",
    small: "text-[11px] text-[#9AA3C2]",
  };

  return <p className={variantClasses[variant] || variantClasses.body}>{text}</p>;
}

function StatusPill({ element }) {
  const { label, tone = "info" } = element.props;
  const toneClass = pillClasses[tone] || pillClasses.info;
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${toneClass}`}>
      {label}
    </span>
  );
}

function KeyValue({ element }) {
  const { label, value, valuePath, hint } = element.props;
  const resolvedValue = valuePath ? useDataValue(valuePath) : value;
  const displayValue = resolvedValue ?? "—";

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#7A87B2]">{label}</span>
        <span className="text-xs font-semibold text-[#172DA1]">{displayValue}</span>
      </div>
      {hint && <div className="text-[10px] text-[#9AA3C2]">{hint}</div>}
    </div>
  );
}

function Button({ element, onAction, loading }) {
  const { label, action, variant = "primary" } = element.props;
  const baseClass =
    "inline-flex items-center justify-center rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-200";
  const variantClasses = {
    primary: "bg-gradient-to-br from-[#2E0055] via-[#172DA1] to-[#C8102E] text-white hover:opacity-90",
    secondary: "bg-[#EDF1FF] text-[#172DA1] border border-[#D6E0FF] hover:bg-[#E7ECFF]",
    ghost: "bg-white text-[#172DA1] border border-[#E1E8FF] hover:bg-[#F5F7FF]",
  };

  return (
    <button
      type="button"
      onClick={() => onAction?.(action)}
      disabled={loading || !onAction}
      className={`${baseClass} ${variantClasses[variant] || variantClasses.primary}`}
    >
      {label}
    </button>
  );
}

function Input({ element, loading }) {
  const { label, placeholder, valuePath, type = "text" } = element.props;
  const [value, setValue] = useDataBinding(valuePath);

  return (
    <label className="space-y-1 text-xs text-[#172DA1]">
      <span className="text-[11px] font-semibold text-[#7A87B2]">{label}</span>
      <input
        type={type}
        value={value ?? ""}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        disabled={loading}
        className="w-full rounded-xl border border-[#E1E8FF] bg-white px-3 py-2 text-sm text-[#172DA1] placeholder:text-[#9AA3C2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/30"
      />
    </label>
  );
}

function Select({ element, loading }) {
  const { label, valuePath, options } = element.props;
  const [value, setValue] = useDataBinding(valuePath);

  return (
    <label className="space-y-1 text-xs text-[#172DA1]">
      <span className="text-[11px] font-semibold text-[#7A87B2]">{label}</span>
      <select
        value={value ?? ""}
        onChange={(event) => setValue(event.target.value)}
        disabled={loading}
        className="w-full rounded-xl border border-[#E1E8FF] bg-white px-3 py-2 text-sm text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/30"
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Divider({ element }) {
  const { label } = element.props;

  if (!label) {
    return <div className="h-px w-full bg-[#E1E8FF]" />;
  }

  return (
    <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9AA3C2]">
      <div className="h-px flex-1 bg-[#E1E8FF]" />
      <span>{label}</span>
      <div className="h-px flex-1 bg-[#E1E8FF]" />
    </div>
  );
}

export const jsonRenderRegistry = {
  Card,
  Section,
  Text,
  StatusPill,
  KeyValue,
  Button,
  Input,
  Select,
  Divider,
};
