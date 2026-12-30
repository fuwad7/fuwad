import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}

/**
 * Principle 11: Fewer Alignment Lines
 * Enforces a single disciplined horizontal container across all sections and pages.
 */
export function Container({ children, className = '', narrow = false }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 lg:px-12 ${
        narrow ? 'max-w-[880px]' : 'max-w-[1200px]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

