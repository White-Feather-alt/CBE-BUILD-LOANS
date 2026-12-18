import React, { useRef } from "react";

interface DigitBoxesProps {
  length: 4 | 6;
  value: string;
  onChange: (val: string) => void;
  masked?: boolean;
  disabled?: boolean;
}

export function DigitBoxes({ length, value, onChange, masked = true, disabled = false }: DigitBoxesProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");

  const updateAt = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "");
    if (cleaned.length > 1) {
      const next = cleaned.slice(0, length);
      onChange(next);
      refs.current[Math.min(next.length, length - 1)]?.focus();
      return;
    }
    const nextDigits = [...digits];
    nextDigits[index] = cleaned;
    onChange(nextDigits.join(""));
    if (cleaned && index < length - 1) refs.current[index + 1]?.focus();
  };

  return (
    <div className="flex justify-center gap-2.5 sm:gap-3">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          type={masked ? "password" : "text"}
          inputMode="numeric"
          maxLength={length}
          disabled={disabled}
          value={d}
          autoFocus={i === 0}
          onChange={(e) => updateAt(i, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !d && i > 0) {
              refs.current[i - 1]?.focus();
            }
          }}
          className="h-14 w-12 rounded-xl border-2 border-border bg-card text-center text-2xl font-bold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30 disabled:opacity-50"
        />
      ))}
    </div>
  );
}