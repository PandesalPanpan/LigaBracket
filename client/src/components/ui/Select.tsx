import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export default function Select({ label, className = '', children, ...props }: SelectProps) {
  return (
    <label className="flex w-full flex-col gap-1.5">
      {label ? <span className="eyebrow">{label}</span> : null}
      <div className="relative">
        <select
          className={`w-full appearance-none border border-ink bg-paper px-3 py-2.5 pr-10 font-serif text-[15px] text-ink shadow-ink-sm focus:outline-none focus:border-vermilion focus:shadow-vermilion-sm transition-base ${className}`}
          {...props}
        >
          {children}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-ink">
          &#9662;
        </span>
      </div>
    </label>
  );
}
