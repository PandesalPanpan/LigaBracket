import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'accent';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
}

const base =
  'inline-flex items-center justify-center gap-2 font-display uppercase tracking-cap transition-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:cursor-not-allowed disabled:opacity-50 select-none';

const sizes = {
  sm: 'text-[10px] px-3 py-1.5',
  md: 'text-[11px] px-5 py-3',
  lg: 'text-[13px] px-7 py-4',
};

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-paper border border-ink shadow-ink-sm hover:-translate-x-px hover:-translate-y-px hover:shadow-ink active:translate-x-px active:translate-y-px active:shadow-none',
  secondary:
    'bg-vermilion text-paper border border-vermilion shadow-ink-sm hover:-translate-x-px hover:-translate-y-px hover:shadow-ink active:translate-x-px active:translate-y-px active:shadow-none',
  accent:
    'bg-paper text-ink border border-ink shadow-ink-sm hover:-translate-x-px hover:-translate-y-px hover:shadow-ink active:translate-x-px active:translate-y-px active:shadow-none',
  danger:
    'bg-paper text-vermilion border border-vermilion shadow-vermilion-sm hover:bg-vermilion hover:text-paper',
  ghost:
    'bg-transparent text-ink-soft hover:text-vermilion underline-offset-4 hover:underline decoration-2 decoration-vermilion',
};

export default function Button({ variant = 'primary', size = 'md', className = '', ...props }: ButtonProps) {
  return <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props} />;
}
