import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}

export default function Input({ label, hint, className = '', ...props }: InputProps) {
  return (
    <label className="flex w-full flex-col gap-1.5">
      {label ? <span className="eyebrow">{label}</span> : null}
      <input
        className={`w-full border border-ink bg-paper px-3 py-2.5 font-serif text-[15px] text-ink placeholder:text-ink-faint placeholder:italic shadow-ink-sm focus:outline-none focus:border-vermilion focus:shadow-vermilion-sm transition-base ${className}`}
        {...props}
      />
      {hint ? <span className="font-mono text-[10px] text-ink-mute">{hint}</span> : null}
    </label>
  );
}
