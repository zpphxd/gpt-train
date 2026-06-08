"use client";

export function ParamSlider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2">
      <label className="w-32 font-mono text-xs text-ink-600">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 accent-accent-500"
      />
      <span className="w-16 text-right font-mono text-sm text-ink-900">
        {value}
        {suffix}
      </span>
    </div>
  );
}
