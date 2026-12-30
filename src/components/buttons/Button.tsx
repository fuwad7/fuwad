import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark-primary' | 'dark-secondary';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0B0B0B] text-[#FFFFFF] border border-[#0B0B0B] hover:bg-[#292929] hover:border-[#292929]',
  secondary:
    'bg-transparent text-[#0B0B0B] border border-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#FFFFFF]',
  ghost:
    'bg-transparent text-[#0B0B0B] border border-transparent hover:bg-[#EFEFED]',
  'dark-primary':
    'bg-[#FFFFFF] text-[#0B0B0B] border border-[#FFFFFF] hover:bg-[#D4D4D4] hover:border-[#D4D4D4]',
  'dark-secondary':
    'bg-transparent text-[#F5F5F3] border border-[#737373] hover:border-[#FFFFFF] hover:text-[#FFFFFF]',
};

// Principle 08 (Fitts's Law: >= 44px height), Principle 15 (Buttons on One Line: consistent height & whitespace-nowrap)
const baseClasses =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] px-5 py-2.5 text-sm font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-[180ms] ease-out cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed';

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  className = '',
  children,
  ...props
}: BaseProps & LinkProps) {
  return (
    <Link className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </Link>
  );
}

export function ExternalButtonLink({
  variant = 'secondary',
  className = '',
  children,
  ...props
}: BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

